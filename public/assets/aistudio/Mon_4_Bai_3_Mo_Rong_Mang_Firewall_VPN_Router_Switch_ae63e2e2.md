# Môn 4 — Bài 3: Mở rộng Mạng & Thiết bị Mạng (Port Forwarding, Firewall, VPN, Router, Switch) (04 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 04 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 11/03/2027 – 14/03/2027  
> **Tài liệu tham khảo chính:** *Computer Networks (5th Ed.) — Tanenbaum*, *Build network security policies — Layer 4 Firewall (Cloudflare Docs)*, *Lộ Trình Học An Ninh Mạng*, *CyberSkills: Case Studies (2026)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **04 tiết học** của Bài 3, học viên sẽ làm được các công việc cụ thể sau:
1. **Phân biệt chính xác nguyên lý hoạt động** của các thiết bị mạng: **Switch (Tầng 2)**, **Router (Tầng 3)** và **Firewall (Tầng 3–4 & Tầng 7)**.
2. **Hiểu rõ cơ chế Port Forwarding (NAT chuyển tiếp cổng)** — cách đưa một dịch vụ nội bộ ra Internet và các rủi ro đi kèm.
3. **Thiết kế được tập luật Tường lửa Tầng 4 cơ bản (Network Security Policies)** theo nguyên tắc từ chối mặc định (Default Deny) trên Linux (`ufw`).
4. **Giải thích bản chất VPN (Mạng riêng ảo)** trong việc tạo đường hầm mã hóa nối nhân viên từ xa hoặc các chi nhánh công ty về mạng nội bộ an toàn.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy hình dung hạ tầng mạng của một công ty giống như **một khu đô thị có cổng bảo vệ và đường hầm riêng**:

* **Switch (Bộ chuyển mạch — Tầng 2):** Giống như **nhân viên chia thư nội bộ trong cùng một tầng văn phòng**. Khi máy A gửi dữ liệu cho máy B cùng phòng, Switch nhìn đúng số ghế (**Địa chỉ MAC**) rồi đưa thẳng cho B, không làm phiền người khác.
* **Router (Bộ định tuyến — Tầng 3):** Giống như **trạm giao thông tại ngã tư liên tỉnh**. Khi gói tin muốn đi từ mạng công ty ra Internet (khác mạng LAN), Router nhìn **Địa chỉ nhà (IP Đích)** và tra bản đồ (Bảng định tuyến) để chỉ đường cho gói tin đi tiếp.
* **Port Forwarding (Mở cổng):** Bình thường Router đứng chặn ngoài cổng nên người trên Internet không thấy các máy bên trong. **Port Forwarding** giống như việc bạn dặn bảo vệ cổng: *"Hễ ai từ ngoài gọi vào cửa số 80, hãy dẫn thẳng vào máy chủ Web `192.168.1.50` ở phòng trong!"*.
* **Firewall (Tường lửa):** Giống như **bảo vệ cầm danh sách nội quy** ở cổng: kiểm tra xem người đến từ IP nào, muốn vào cổng (Port) nào, có nằm trong danh sách cho phép hay không — không hợp lệ là chặn đứng ngay cửa!
* **VPN (Virtual Private Network):** Giống như **đoàn xe bọc thép đi trong đường hầm bí mật xuyên qua thành phố công cộng**. Dù đi trên đường Internet đầy người nhòm ngó, bên ngoài chỉ thấy một khối mã hóa kín mít, không ai biết bên trong chở gì và nhân viên làm việc ở nhà có cảm giác như đang ngồi ngay trong văn phòng công ty.

---

## 3. Bài giảng chi tiết (04 Tiết × 45 phút)

### Tiết 1: Thiết bị Mạng Cốt lõi — Switch (Tầng 2) vs Router (Tầng 3)
* **00–25 phút | Switch (Tầng 2 — Data Link):**
  Switch kết nối các thiết bị trong cùng một mạng LAN. Nó duy trì một **Bảng địa chỉ MAC (MAC Address Table)** ghi nhớ cổng vật lý nào nối với thiết bị có địa chỉ MAC nào. Khác với thiết bị cũ (Hub) phát tán dữ liệu ra mọi cổng gây mất bảo mật, Switch chuyển khung tin (**Frame**) thẳng đến đúng cổng đích. *(Lưu ý bảo mật: Switch Tầng 2 hỗ trợ chia **VLAN** để tách biệt phòng ban ngay trên cùng một thiết bị vật lý).*
* **25–45 phút | Router (Tầng 3 — Network):**
  Router nối các mạng khác nhau (ví dụ nối LAN nội bộ với WAN/Internet). Khi nhận Frame, Router bóc bỏ lớp Frame, đọc **địa chỉ IP đích** trong **Packet**, tra **Bảng định tuyến (Routing Table)** để quyết định đẩy ra cổng nào tới Router kế tiếp (*Store-and-forward*). Router đồng thời thực hiện **NAT** để các máy dùng IP Private truy cập được Internet.

### Tiết 2: Port Forwarding & Tường lửa Tầng 4 (Cloudflare Docs)
* **00–20 phút | Cơ chế Port Forwarding (DNAT):**
  Cho phép ánh xạ một cổng trên IP Public của Router về một cặp `IP Private : Port` của máy chủ bên trong LAN (ví dụ: `IP_Public:443` → `192.168.1.50:443`).
  * *Rủi ro:* Nếu mở Port Forwarding bừa bãi cho các dịch vụ quản trị hoặc máy tính chưa vá lỗi, toàn bộ Internet sẽ tiếp cận trực tiếp được vào máy đó.
* **20–45 phút | Tường lửa Tầng 4 (Layer 4 Firewall — Cloudflare):**
  Tường lửa Tầng 3–4 kiểm soát lưu lượng dựa trên 5 thông số (*5-tuple*): **IP Nguồn, IP Đích, Port Nguồn, Port Đích, Giao thức (TCP/UDP/ICMP)**.
  * **Stateful Firewall (Tường lửa có trạng thái):** Ghi nhớ các kết nối hợp lệ do máy bên trong chủ động mở ra ngoài để tự động cho phép gói tin phản hồi quay về, đồng thời chặn mọi kết nối lạ tự ý chọc từ ngoài vào.
  * **Nguyên tắc vàng:** **Default Deny (Từ chối tất cả theo mặc định)** — chỉ mở đúng những cổng thực sự cần thiết (*Allowlist*).

### Tiết 3: Mạng Riêng Ảo (VPN) & Phân vùng Mạng An toàn (DMZ)
* **00–25 phút | Cơ chế VPN (Tanenbaum):**
  VPN tạo ra một **mạng phủ (overlay network)** bảo mật chạy bên trên hạ tầng mạng công cộng (Internet) thông qua kỹ thuật **Đóng gói đường hầm (Tunneling)** kết hợp **Mã hóa** (ví dụ giao thức **IPsec** hoặc **WireGuard / OpenVPN**):
  * **Site-to-Site VPN:** Nối an toàn mạng LAN giữa trụ sở chính và các chi nhánh qua Internet.
  * **Remote Access VPN:** Cho phép nhân viên làm việc từ xa kết nối an toàn vào tài nguyên nội bộ công ty.
* **25–45 phút | Kiến trúc DMZ (Demilitarized Zone — Vùng phi quân sự):**
  Doanh nghiệp không đặt Web Server công cộng chung mạng với máy chủ Kế toán/Database. Họ đặt Web Server ở vùng đệm **DMZ** (giữa Tường lửa ngoài và Tường lửa trong). Dù Web Server ở DMZ bị xâm nhập, Tường lửa lớp trong vẫn chặn không cho kẻ xấu chui thẳng vào mạng nội bộ (Internal LAN).

### Tiết 4: Tổng kết & Thực hành Ôn tập Môn 4
* **00–45 phút | Vẽ sơ đồ luồng dữ liệu toàn diện từ Client ngoài Internet → Router/Firewall → DMZ → Internal LAN** và luyện tập cấu hình tường lửa `ufw` trên Linux.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Bài học Colonial Pipeline (2021) & Vụ rò rỉ Legal Aid Agency (05/2025): "Một tài khoản VPN cũ không có MFA có thể đánh sập cả tập đoàn":**
   Trong sự cố **Colonial Pipeline**, kẻ tấn công không hề dùng siêu vũ khí zero-day nào — chúng chỉ dùng **một mật khẩu tài khoản VPN cũ không còn dùng nhưng chưa bị xóa, và không bật Xác thực đa yếu tố (MFA)** để đăng nhập thẳng vào mạng nội bộ công ty, làm tê liệt hệ thống đường ống dẫn nhiên liệu! Tương tự, vụ rò rỉ dữ liệu lớn tại **UK Legal Aid Agency (05/2025)** cũng bắt nguồn từ việc kẻ xấu dùng thông tin đăng nhập cũ để đi qua cổng VPN vào mạng trong. *Bài học chuyên gia:* VPN là cửa ngõ trực tiếp vào mạng nội bộ nên **bắt buộc phải gắn MFA** và rà soát thu hồi ngay tài khoản nhân viên nghỉ việc.
2. **Thảm họa "Rule Drift" & Luật `Any-Any-Allow` trên Tường lửa:**
   Trong thực tế vận hành, để xử lý gấp một lỗi kết nối cho dự án, kỹ sư mạng hay mở tạm một luật Tường lửa `Allow Any -> Any` để test rồi... quên đóng lại. Theo thời gian, bảng luật Tường lửa phình to hàng nghìn dòng chồng chéo (Rule Drift) và tạo ra lỗ hổng chết người. Chuyên gia luôn kiểm toán định kỳ các luật Tường lửa mỗi quý.
3. **Cảnh giác với Tấn công Zeroday vào Thiết bị Biên (VPN / Router):**
   Giai đoạn 2025–2026 ghi nhận hàng loạt lỗ hổng nghiêm trọng nhắm vào thiết bị VPN/Router đặt ở rìa mạng (như Ivanti, SonicWall, Juniper). Vì vậy, thiết bị biên mạng phải được giám sát log chặt chẽ và cập nhật firmware khẩn cấp ngay khi hãng phát hành bản vá.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng So sánh Các Thiết bị & Công nghệ Mạng
| Thiết bị / Công nghệ | Tầng OSI | Căn cứ xử lý chính | Vai trò An ninh mạng |
| :--- | :---: | :--- | :--- |
| **Switch** | Tầng 2 | Địa chỉ **MAC** | Chuyển mạch nội bộ LAN, chia **VLAN** cô lập phòng ban |
| **Router** | Tầng 3 | Địa chỉ **IP** | Định tuyến liên mạng, thực hiện **NAT** & **Port Forwarding** |
| **Layer 4 Firewall** | Tầng 3–4 | IP, Port, Giao thức | Chặn/cho phép kết nối theo nguyên tắc **Default Deny** |
| **VPN** | Tầng 3–7 | Đường hầm mã hóa | Bảo vệ dữ liệu từ xa, bắt buộc đi kèm **MFA** |

### Sơ đồ Kiến trúc Mạng Doanh nghiệp Chuẩn (DMZ + Internal LAN)
```text
[Internet] ◄══(VPN + MFA)══► [Nhân viên làm việc từ xa]
    │
    ▼
[Router / Firewall Ngoài] ──(Port 443)──► [Vùng DMZ: Web Server / Reverse Proxy]
                                                │
                                      [Firewall Lớp Trong] (Chỉ cho phép kết nối cần thiết)
                                                │
                                                ▼
                               [Mạng Nội bộ (Internal LAN): Database, AD, Nhân viên]
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Thiết bị mạng nào hoạt động chính ở **Tầng 2 (Data Link)** và sử dụng **Bảng địa chỉ MAC** để chuyển khung dữ liệu (Frame) đến đúng cổng của máy nhận trong cùng mạng LAN?
* A. Router
* B. Switch
* C. Modem quay số
* D. Web Application Firewall (WAF)

**Câu 2:** Tính năng **Port Forwarding** trên Router dùng để làm gì?
* A. Tự động mã hóa toàn bộ ổ cứng máy tính.
* B. Chuyển tiếp lưu lượng từ một cổng trên IP Public của Router đi vào một máy chủ cụ thể (IP Private + Port) nằm trong mạng LAN nội bộ.
* C. Ngăn không cho bất kỳ máy nào trong LAN truy cập Internet.
* D. Thay thế hoàn toàn phần mềm diệt virus.

**Câu 3:** Nguyên tắc cấu hình **Tường lửa Tầng 4** an toàn nhất cho máy chủ là gì?
* A. Cho phép mọi cổng mở mặc định (`Default Allow`), chỉ chặn vài IP xấu.
* B. Từ chối tất cả lưu lượng đi vào theo mặc định (`Default Deny`), chỉ mở chính xác những Port và IP thực sự cần thiết.
* C. Mở toàn bộ cổng từ 1 đến 1024.
* D. Tắt tường lửa để mạng chạy nhanh hơn.

**Câu 4:** Bài học thực tế lớn nhất rút ra từ các sự cố xâm nhập qua **VPN** (như Colonial Pipeline) là gì?
* A. Không bao giờ nên dùng VPN.
* B. Tài khoản VPN phải được kích hoạt xác thực đa yếu tố (**MFA**) và thu hồi ngay khi tài khoản cũ không còn sử dụng.
* C. VPN chỉ dùng được trong cùng một phòng.
* D. Chỉ cần đặt mật khẩu VPN dài 6 ký tự là đủ.

**Câu 5:** Mục đích của việc xây dựng vùng mạng đệm **DMZ** trong doanh nghiệp là gì?
* A. Để nhân viên chơi game nhanh hơn.
* B. Để tách biệt các máy chủ phải công khai ra Internet (như Web Server) khỏi mạng nội bộ chứa Database và dữ liệu nhạy cảm, giảm thiểu thiệt hại nếu Web Server bị tấn công.
* C. Để không cần sử dụng địa chỉ IP.
* D. Để thay thế hoàn toàn hệ điều hành Windows.

### Đáp án & Giải thích
1. **B** — Switch Tầng 2 học địa chỉ MAC theo từng cổng vật lý để chuyển tiếp Frame chính xác.
2. **B** — Port Forwarding ánh xạ `IP_Public:Port` vào `IP_Private:Port` bên trong LAN.
3. **B** — Nguyên tắc `Default Deny` (Allowlist) thu nhỏ tối đa bề mặt tấn công của máy chủ.
4. **B** — Cổng VPN nếu thiếu MFA và quên rà soát tài khoản cũ sẽ trở thành lối vào trực tiếp mạng nội bộ.
5. **B** — DMZ tạo lớp đệm cách ly; kẻ tấn công chiếm được Web Server ở DMZ vẫn bị tường lửa lớp trong chặn lại trước khi chạm tới Internal LAN.

---

## 7. Hướng dẫn Thực hành / Lab (Cấu hình Tường lửa `ufw` Theo Nguyên tắc Default Deny trên Linux)

### Bước 1: Kiểm tra trạng thái tường lửa và cấu hình luật chuẩn trên máy ảo Ubuntu/Kali
Mở Terminal và chạy từng lệnh dưới đây (cẩn thận không tự khóa cổng SSH nếu đang điều khiển từ xa!):
```bash
# 1. Xem trạng thái hiện tại
sudo ufw status verbose

# 2. Thiết lập chính sách mặc định: Chặn tất cả kết nối đến, cho phép kết nối đi ra
sudo ufw default deny incoming
sudo ufw default allow outgoing

# 3. Chỉ mở cổng SSH (22) cho đúng dải mạng Lab Host-Only (192.168.56.0/24) và mở cổng Web Lab (8000)
sudo ufw allow from 192.168.56.0/24 to any port 22 proto tcp
sudo ufw allow 8000/tcp

# 4. Bật tường lửa và xem lại bảng luật
sudo ufw enable
sudo ufw status numbered
```

### Bước 2: Kết quả mong đợi
* `sudo ufw status verbose` hiển thị `Status: active`, `Default: deny (incoming), allow (outgoing)`.
* Bảng luật chỉ liệt kê đúng 2 luật cho phép cổng `22` (từ dải `192.168.56.0/24`) và cổng `8000`. Mọi cổng khác (như `3306`, `445`) đều tự động bị chặn từ bên ngoài!

### Bước 3: Lỗi người mới hay gặp
* **Lỗi:** Đang điều khiển máy chủ Linux từ xa qua SSH, gõ `sudo ufw default deny incoming` rồi gõ ngay `sudo ufw enable` mà **quên chưa gõ lệnh `sudo ufw allow 22/tcp` trước đó**.
* **Hậu quả & Cách sửa:** Kết nối SSH bị tường lửa cắt đứt ngay lập tức và không đăng nhập lại từ xa được nữa! Luôn nhớ mở cổng SSH (`allow 22/tcp`) **TRƯỚC** khi bật `ufw enable` (và nhớ chụp Snapshot máy ảo trước khi thử nghiệm).
