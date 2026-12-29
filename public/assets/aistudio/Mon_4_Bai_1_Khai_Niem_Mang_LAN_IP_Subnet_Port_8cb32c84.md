# Môn 4 — Bài 1: Khái niệm Mạng, LAN, Địa chỉ IP, Subnet & Port Dịch vụ (05 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 05 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 26/02/2027 – 04/03/2027  
> **Tài liệu tham khảo chính:** *Computer Networks (5th Ed.) — Tanenbaum*, *Computer Networks Lecture Notes (MRCET)*, *Week 1 — OSI Model, TCP/IP, Subnetting, DNS (InfoSec Write-ups)*, *Chapter 15. Nmap Reference Guide*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **05 tiết học** của Bài 1, học viên sẽ làm được các công việc cụ thể sau:
1. **Phân biệt rõ** các loại mạng (LAN, WAN, Internet), địa chỉ vật lý (**MAC**) và địa chỉ logic (**IPv4 / IPv6**).
2. **Phân biệt chính xác IP Public và IP Private (RFC 1918)** cùng vai trò của cơ chế **NAT** trong mạng gia đình và doanh nghiệp.
3. **Tính toán được mạng con (Subnetting) và ký hiệu CIDR** (`/24`, `/16`, `/28`, `/8`) để xác định dải IP hợp lệ, địa chỉ mạng (Network ID) và địa chỉ quảng bá (Broadcast).
4. **Hiểu rõ vai trò của Cổng dịch vụ (Port 0–65535)** và thuộc lòng các cổng trọng tâm nhất trong An ninh mạng (`21`, `22`, `23`, `53`, `80`, `443`, `445`, `3306`, `3389`).

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng việc gửi một gói hàng qua bưu điện cho một người bạn đang làm việc tại một tòa nhà văn phòng lớn:

* **Mạng LAN (Local Area Network):** Giống như **hệ thống đường nội bộ trong một khu chung cư hoặc một tòa nhà công ty** — các phòng ban nối trực tiếp với nhau rất nhanh và không tốn cước nhà mạng ngoài.
* **Địa chỉ IP vs Địa chỉ MAC:**
  * **Địa chỉ IP** giống như **số nhà và tên đường trên phong bì thư** (`192.168.1.10`) — có thể thay đổi khi bạn chuyển nhà (sang quán cà phê kết nối Wi-Fi khác là đổi IP ngay).
  * **Địa chỉ MAC** giống như **số Căn cước công dân** khắc cứng trên card mạng lúc xuất xưởng (`AA:BB:CC:11:22:33`) — dùng để nhận diện chính xác từng thiết bị trong phạm vi mạng nội bộ LAN.
* **Subnet & CIDR (`/24`):** Nếu công ty có 1.000 nhân viên mà dồn hết vào một phòng họp lớn thì hễ một người nói là cả 1.000 người đều phải nghe (quá ồn, tắc nghẽn và mất bảo mật!). **Subnetting** là việc **dựng vách ngăn chia thành từng phòng nhỏ** (phòng Kế toán, phòng IT, phòng Khách) để vừa gọn nhẹ vừa cô lập an toàn.
* **Cổng dịch vụ (Port):** Khi gói hàng đến đúng số nhà của tòa nhà (**Địa chỉ IP**), người giao hàng cần biết đưa lên **cửa phòng nào** (**Port**): cửa số `80/443` là quầy Web, cửa số `22` là phòng quản trị SSH, cửa số `3306` là kho dữ liệu MySQL!

---

## 3. Bài giảng chi tiết (05 Tiết × 45 phút)

### Tiết 1: Mạng LAN, WAN, Địa chỉ MAC & Giao thức ARP
* **00–20 phút | Khái niệm Mạng & LAN vs WAN:**
  Mạng máy tính là tập hợp các thiết bị kết nối để trao đổi dữ liệu. **LAN** kết nối các thiết bị trong phạm vi hẹp (nhà ở, văn phòng, tòa nhà) với tốc độ cao; **WAN** nối nhiều LAN ở khoảng cách địa lý xa (liên tỉnh, liên quốc gia) thông qua hạ tầng nhà mạng ISP.
* **20–45 phút | Địa chỉ MAC (48-bit) & Giao thức ARP (Address Resolution Protocol):**
  * Trong cùng một mạng LAN, các máy tính thực chất giao tiếp với nhau bằng **địa chỉ MAC** (gồm 6 cặp số Hex, ví dụ `00:0c:29:4f:8e:35`).
  * **Giao thức ARP:** Khi máy A biết IP của máy B (`192.168.1.5`) nhưng chưa biết MAC của B, A sẽ hét to lên toàn mạng LAN (*Broadcast*): *"Ai có IP 192.168.1.5 thì gửi địa chỉ MAC cho tôi!"*. Máy B trả lời lại MAC của mình và A lưu vào bảng **ARP Cache**. *(Ghi nhớ: Vì ARP không có cơ chế xác thực, kẻ xấu trong cùng Wi-Fi có thể giả mạo trả lời ARP — gọi là ARP Spoofing!).*

### Tiết 2: Địa chỉ IPv4, IPv6, IP Public vs IP Private
* **00–25 phút | Cấu trúc IPv4 (32-bit) & IPv6 (128-bit):**
  * **IPv4** dài `32 bit`, chia làm 4 nhóm 8 bit (octet) viết thập phân từ `0` đến `255` (ví dụ `192.168.1.10`). Tổng cộng có khoảng `4.3 tỷ` địa chỉ — đã cạn kiệt nên thế giới đang chuyển dần sang **IPv6** dài `128 bit` (viết dạng Hex, ví dụ `2001:0db8::1`).
  * Địa chỉ đặc biệt **`127.0.0.1` (Loopback / localhost)**: Luôn trỏ về chính máy tính đang ngồi.
* **25–45 phút | IP Public vs IP Private (RFC 1918) & NAT:**
  * **IP Private** chỉ dùng miễn phí trong mạng nội bộ LAN, **không định tuyến được trên Internet**, gồm 3 dải chuẩn:
    * Lớp A: `10.0.0.0 – 10.255.255.255` (`10.0.0.0/8`)
    * Lớp B: `172.16.0.0 – 172.31.255.255` (`172.16.0.0/12`)
    * Lớp C: `192.168.0.0 – 192.168.255.255` (`192.168.0.0/16`)
  * **NAT (Network Address Translation):** Router nhà bạn giữ `1` IP Public do nhà mạng cấp, và dịch cho hàng chục máy điện thoại/laptop dùng IP Private `192.168.1.x` đi ra Internet chung qua IP Public đó.

### Tiết 3: Subnet Mask & Chia mạng con (Subnetting / CIDR)
* **00–25 phút | Bản chất Phần Mạng (Network) & Phần Máy (Host) — Tanenbaum & MRCET:**
  Một địa chỉ IPv4 `32 bit` luôn chia làm 2 phần: **Prefix (Phần Mạng)** và **Host (Phần Máy)**. **Subnet Mask** dùng các bit `1` liên tiếp để đánh dấu phần Mạng và các bit `0` để đánh dấu phần Máy.
  * Ký hiệu **CIDR** (Classless Inter-Domain Routing) viết gọn số bit `1` sau dấu `/`: ví dụ `192.168.1.10/24` có nghĩa `24 bit` đầu là phần Mạng (`255.255.255.0`), còn lại `8 bit` (`32 - 24 = 8`) cho phần Máy.
* **25–45 phút | Công thức tính nhanh số lượng IP dùng được:**
  Số địa chỉ IP khả dụng cho thiết bị = `2^(32 - /CIDR) - 2` (trừ đi `2` địa chỉ đặc biệt: địa chỉ đầu tiên là **Network ID** và địa chỉ cuối cùng là **Broadcast**).
  * Ví dụ `/24`: `2^8 - 2 = 254` máy (dải `192.168.1.1` đến `.254`, Broadcast `.255`).
  * Ví dụ `/26`: `2^6 - 2 = 62` máy (Subnet Mask `255.255.255.192`).
  * Ví dụ `/30`: `2^2 - 2 = 2` máy (thường dùng nối điểm–điểm giữa 2 Router).

### Tiết 4: Cổng Dịch vụ (Ports) & Các Giao thức Cốt lõi
* **00–25 phút | Phân loại 65.535 Cổng (Ports):**
  Mỗi IP có `65.535` cổng (`0–65535`) để phân biệt hàng chục dịch vụ chạy song song trên cùng một máy chủ:
  * **Well-known Ports (`0–1023`):** Dành cho dịch vụ hệ thống chuẩn (trên Linux cần quyền `root` mới mở được).
  * **Registered Ports (`1024–49151`):** Dành cho ứng dụng đăng ký (Database, Web phụ).
  * **Dynamic / Ephemeral Ports (`49152–65535`):** Cổng tạm thời hệ điều hành tự cấp cho Client khi mở kết nối ra ngoài.
* **25–45 phút | Bảng Cổng Dịch vụ Kinh điển Dân An ninh mạng Phải Thuộc:**
  `21` (FTP — truyền file không mã hóa), `22` (SSH — quản trị từ xa có mã hóa), `23` (Telnet — điều khiển từ xa chữ rõ, cực nguy hiểm), `25` (SMTP — gửi mail), `53` (DNS), `80` (HTTP), `443` (HTTPS), `445` (SMB — chia sẻ file Windows), `3306` (MySQL), `3389` (RDP — Remote Desktop Windows).

### Tiết 5: Tổng hợp & Bài tập Chia Subnet + Đọc Bảng Port
* **00–45 phút | Thực hành giải nhanh 3 bài toán Subnetting trên giấy** (`/24`, `/25`, `/28`) và đối chiếu với dải mạng Home Lab `192.168.56.0/24`.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Rủi ro "Mở nhầm cổng quản trị `22 / 3389 / 445` ra Internet Public":**
   Trong các cuộc kiểm toán bảo mật doanh nghiệp, lỗi phổ biến hàng đầu là quản trị viên cấu hình NAT/Port Forwarding mở thẳng cổng **RDP (`3389`)** hoặc **SMB (`445`)** ra ngoài Internet để làm việc từ xa cho tiện. Chỉ trong vòng **vài phút** sau khi mở, các bot tự động toàn cầu (được lập chỉ mục trên công cụ tìm kiếm thiết bị **Shodan**) sẽ phát hiện ra và tiến hành dò mật khẩu hoặc khai thác lỗ hổng (như đại dịch WannaCry khai thác SMB cổng `445` năm 2017). Kinh nghiệm: chỉ mở cổng dịch vụ công cộng (`80/443`), mọi cổng quản trị phải đi qua **VPN**.
2. **Tại sao chia Subnet (Network Segmentation) cứu cả công ty khỏi Ransomware?**
   Nếu cả công ty 500 máy dùng chung một dải mạng phẳng `/22`, khi 1 máy nhân viên bị nhiễm mã độc, nó có thể quét và lây lan ngang sang toàn bộ máy chủ kế toán. Chia Subnet tách riêng mạng Nhân viên, mạng Khách Wi-Fi và mạng Máy chủ là tuyến phòng thủ sống còn để chặn di chuyển ngang (Lateral Movement).
3. **Cảnh giác với địa chỉ `0.0.0.0` vs `127.0.0.1`:**
   Khi thấy một dịch vụ Database (`3306`) lắng nghe trên `127.0.0.1:3306`, nó chỉ nhận kết nối từ bên trong chính máy đó (an toàn). Nhưng nếu cấu hình nhầm thành `0.0.0.0:3306`, nó đang mở cửa cho **tất cả các card mạng** kết nối vào!

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng Tra cứu Nhanh Cổng Dịch vụ Trọng yếu
| Port | Giao thức | Dịch vụ | Tình trạng Bảo mật |
| :---: | :---: | :--- | :--- |
| **21 / 23** | TCP | FTP / Telnet | Truyền dữ liệu & mật khẩu dạng chữ rõ (Plaintext) → **Nên thay bằng SFTP/SSH** |
| **22** | TCP | SSH | Quản trị từ xa Linux có mã hóa → **Không mở đại trà ra Internet** |
| **53** | UDP/TCP | DNS | Phân giải tên miền ↔ IP |
| **80 / 443** | TCP | HTTP / HTTPS | Dịch vụ Web (443 có mã hóa TLS) |
| **445** | TCP | SMB | Chia sẻ tệp Windows/Active Directory → **Mục tiêu số 1 của Ransomware & Relay** |
| **3306** | TCP | MySQL | Cơ sở dữ liệu → **Chỉ nên mở nội bộ (`127.0.0.1` hoặc Subnet riêng)** |
| **3389** | TCP | RDP | Điều khiển màn hình Windows từ xa → **Bắt buộc đi qua VPN + MFA** |

### Sơ đồ Cấu trúc IPv4 & CIDR (`/24`)
```text
Địa chỉ IP:    192  .  168  .   56   .   101
Subnet Mask:   255  .  255  .  255   .    0    (/24 = 24 bit đầu là Mạng)
               ├──────── Network ID ────────┤├──Host──┤
Dải sử dụng:   192.168.56.1  ──►  192.168.56.254  (254 máy)
Đặc biệt:      .0 = Network ID  |  .255 = Broadcast
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Địa chỉ nào sau đây thuộc dải **IP Private (RFC 1918)** dùng trong mạng nội bộ và không thể định tuyến trực tiếp trên Internet?
* A. `8.8.8.8`
* B. `172.20.10.5`
* C. `1.1.1.1`
* D. `172.35.10.5`

**Câu 2:** Một mạng con được khai báo là `10.0.5.0/26`. Có tối đa bao nhiêu địa chỉ IP khả dụng để gắn cho các máy tính trong mạng con này?
* A. `254` máy
* B. `62` máy (`2^6 - 2`)
* C. `64` máy
* D. `14` máy

**Câu 3:** Giao thức nào chịu trách nhiệm tìm ra **địa chỉ MAC** tương ứng khi máy tính đã biết **địa chỉ IP** của một thiết bị khác nằm trong cùng mạng LAN?
* A. DNS
* B. HTTP
* C. ARP
* D. SSH

**Câu 4:** Khi kiểm tra máy chủ bằng lệnh `ss -tuln`, bạn thấy dịch vụ MySQL đang lắng nghe trên `0.0.0.0:3306` thay vì `127.0.0.1:3306`. Điều này có ý nghĩa gì?
* A. MySQL đã bị tắt hoàn toàn.
* B. MySQL đang lắng nghe trên tất cả các giao diện mạng của máy chủ (kể cả mạng ngoài nếu không có tường lửa chặn), tiềm ẩn rủi ro lộ Database.
* C. MySQL chỉ cho phép chính máy chủ đó kết nối vào.
* D. MySQL đang chạy trên giao thức HTTP.

**Câu 5:** Tại sao các chuyên gia an ninh mạng khuyến cáo **ngừng sử dụng Telnet (Port 23)** để quản trị thiết bị mạng mà phải chuyển sang **SSH (Port 22)**?
* A. Vì Telnet chạy nhanh quá gây nghẽn mạng.
* B. Vì Telnet truyền toàn bộ lệnh và mật khẩu dưới dạng văn bản rõ (Plaintext), ai nghe lén trên mạng cũng đọc được; còn SSH mã hóa toàn bộ phiên làm việc.
* C. Vì Telnet không chạy được trên mạng LAN.
* D. Vì Port 23 bị trình duyệt Chrome chặn.

### Đáp án & Giải thích
1. **B** — Dải Private lớp B là `172.16.0.0 – 172.31.255.255`. `172.35.x.x` là IP Public!
2. **B** — `/26` còn lại `32 - 26 = 6` bit Host → `2^6 - 2 = 62` địa chỉ khả dụng.
3. **C** — ARP (Address Resolution Protocol) phân giải IP → MAC trong cùng miền quảng bá LAN.
4. **B** — `0.0.0.0` nghĩa là lắng nghe trên mọi card mạng; chỉ nên bind `127.0.0.1` nếu ứng dụng Web chạy cùng máy.
5. **B** — Telnet và FTP truyền mật khẩu không mã hóa, dễ dàng bị đọc trộm qua Wireshark.

---

## 7. Hướng dẫn Thực hành / Lab (Kiểm tra IP, Bảng ARP & Định tuyến trên Máy Lab)

### Bước 1: Xem IP, Subnet Mask, MAC và Cổng mặc định (Default Gateway)
* **Trên Linux:**
  ```bash
  ip addr show
  ip route show
  arp -n
  ```
* **Trên Windows (PowerShell/CMD):**
  ```powershell
  ipconfig /all
  route print
  arp -a
  ```

### Bước 2: Thử kiểm tra bảng Port đang lắng nghe trên máy
```bash
ss -tuln
```

### Bước 3: Kết quả mong đợi
* Quan sát thấy địa chỉ IP Private của máy (ví dụ `192.168.56.x/24`), địa chỉ MAC 6 cặp số Hex (`xx:xx:xx:xx:xx:xx`) và dòng `default via ...` chỉ ra IP của Router/Gateway.
* Lệnh `arp -n` hiển thị ánh xạ IP ↔ MAC của các máy đã từng giao tiếp trong cùng mạng LAN.

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Thấy IP máy ảo là `10.0.2.15` (của card NAT VirtualBox) và cố gắng lấy IP đó đưa cho máy khác hoặc máy thật `ping` vào, dẫn đến `Request timed out`.
* **Cách khắc phục:** IP `10.0.2.15` là IP nội bộ riêng của từng máy ảo khi dùng chế độ NAT. Để các máy giao tiếp với nhau, hãy kiểm tra IP của card **Host-Only** (thường là `192.168.56.x`) bằng lệnh `ip a`.
