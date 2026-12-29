# Môn 4 — Bài 2: Mô hình OSI 7 tầng, TCP/IP, Đóng gói Packet & Frame (05 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 05 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 05/03/2027 – 10/03/2027  
> **Tài liệu tham khảo chính:** *Computer Networks (5th Ed.) — Tanenbaum*, *Computer Networks Lecture Notes (MRCET)*, *Week 1 — OSI Model & TCP/IP (InfoSec Write-ups)*, *Wireshark User's Guide*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **05 tiết học** của Bài 2, học viên sẽ làm được các công việc cụ thể sau:
1. **Thuộc lòng và giải thích chức năng 7 tầng mô hình OSI** (từ Physical lên Application) và ánh xạ sang **4 tầng mô hình TCP/IP** thực tế.
2. **Mô tả chính xác quá trình Đóng gói (Encapsulation) và Mở gói (Decapsulation)** dữ liệu qua từng tầng: Data → Segment → Packet → Frame → Bits.
3. **Phân biệt rõ giao thức TCP và UDP**, hiểu trọn vẹn cơ chế **Bắt tay 3 bước (TCP Three-way Handshake)** và các cờ TCP (`SYN`, `ACK`, `FIN`, `RST`).
4. **Đọc hiểu cấu trúc các lớp gói tin** khi mở bằng công cụ **Wireshark** (Ethernet Frame, IP Packet, TCP Segment, HTTP Data).

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng bạn muốn **gửi một lá thư bí mật** từ văn phòng ở Hà Nội cho bạn ở TP.HCM — đó chính là cách **Mô hình OSI 7 tầng & Đóng gói dữ liệu** hoạt động:

* **Tầng 7, 6, 5 (Application – Presentation – Session):** Bạn viết nội dung lá thư (HTTP), bỏ vào phong bì có khóa mã hóa (TLS/Presentation), và ghi chú giữ liên lạc theo phiên (Session).
* **Tầng 4 (Transport — `Segment`):** Bạn chia lá thư dài thành từng tờ đánh số `1/3, 2/3, 3/3` và ghi thêm **số phòng người nhận (Port)**. Nếu dùng **TCP**, bên nhận phải ký xác nhận đã nhận đủ từng tờ (tin cậy tuyệt đối); nếu dùng **UDP**, bạn gửi nhanh qua đường chuyển phát hỏa tốc không cần ký nhận (nhanh cho gọi video/game, mất 1 tờ cũng bỏ qua).
* **Tầng 3 (Network — `Packet`):** Bưu cục dán thêm nhãn **Địa chỉ nhà (IP Nguồn & IP Đích)** để các bưu cục trung gian (Router) biết đường chuyển từ Hà Nội vào TP.HCM.
* **Tầng 2 (Data Link — `Frame`):** Khi lên xe tải chạy từng chặng ngắn (từ nhà ra bưu cục quận), nhân viên dán thêm nhãn **biển số xe chặng đó (Địa chỉ MAC)** và mã kiểm tra lỗi (CRC).
* **Tầng 1 (Physical — `Bits`):** Hàng hóa được bốc lên xe chạy trên mặt đường (tín hiệu điện trên cáp đồng, ánh sáng trên cáp quang, hoặc sóng Wi-Fi).

---

## 3. Bài giảng chi tiết (05 Tiết × 45 phút)

### Tiết 1: Mô hình Tham chiếu OSI 7 Tầng (Tanenbaum & InfoSec Write-ups)
* **00–15 phút | Tại sao phải chia tầng (Layering)?**
  Chia nhỏ hệ thống mạng phức tạp thành các tầng độc lập giúp thiết bị của mọi hãng khác nhau (Apple, Cisco, Windows, Linux) đều giao tiếp được với nhau qua các giao thức chuẩn hóa. Mỗi tầng chỉ cung cấp dịch vụ cho tầng ngay phía trên nó.
* **15–45 phút | Chi tiết 7 Tầng OSI (Mẹo nhớ từ trên xuống: *All People Seem To Need Data Processing*):**
  * **Tầng 7 — Application:** Giao diện ứng dụng mạng (HTTP/HTTPS, DNS, SMTP, SSH).
  * **Tầng 6 — Presentation:** Biên dịch định dạng (ASCII/UTF-8), nén dữ liệu (gzip) và **mã hóa/giải mã** (SSL/TLS).
  * **Tầng 5 — Session:** Thiết lập, duy trì và ngắt phiên làm việc giữa hai thiết bị.
  * **Tầng 4 — Transport:** Truyền dữ liệu đầu cuối tới đúng tiến trình (Port), đảm bảo độ tin cậy và kiểm soát luồng (**TCP, UDP**). Đơn vị: **Segment / TPDU**.
  * **Tầng 3 — Network:** Định địa chỉ logic (**IP**) và chọn đường đi tốt nhất qua nhiều mạng (**Routing**), kèm giao thức báo lỗi **ICMP (`ping`)**. Đơn vị: **Packet**.
  * **Tầng 2 — Data Link:** Truyền dữ liệu giữa hai thiết bị nối trực tiếp (hop-to-hop) bằng địa chỉ **MAC**, phát hiện lỗi (CRC) — Ethernet, Wi-Fi 802.11. Đơn vị: **Frame**.
  * **Tầng 1 — Physical:** Truyền từng bit (`0`/`1`) dưới dạng tín hiệu điện, ánh sáng hoặc sóng vô tuyến qua cáp đồng, cáp quang, không khí.

### Tiết 2: Mô hình Thực tế TCP/IP & Quá trình Đóng gói (Encapsulation)
* **00–20 phút | Đối chiếu OSI (7 tầng) và TCP/IP (4 tầng):**
  Trong thực tế Internet chạy theo bộ giao thức **TCP/IP (4 tầng)**:
  * **Application** (gộp 3 tầng 5, 6, 7 của OSI: HTTP, DNS, SMTP).
  * **Transport** (tương ứng tầng 4 OSI: TCP, UDP).
  * **Internet** (tương ứng tầng 3 OSI: IP, ICMP).
  * **Network Access / Link** (gộp tầng 1 & 2 OSI: Ethernet, Wi-Fi).
* **20–45 phút | Hành trình Đóng gói (Encapsulation) & Mở gói (Decapsulation):**
  Khi gửi dữ liệu từ trên xuống: mỗi tầng sẽ gắn thêm một phần **Header** (tiêu đề chứa thông tin điều khiển của tầng đó) vào trước dữ liệu tầng trên (riêng Tầng 2 gắn thêm cả **Trailer/Checksum** ở cuối). Khi đi qua **Router** trên đường truyền, Router chỉ mở đến **Tầng 3** để đọc IP Đích rồi đóng lại Frame mới gửi tiếp; chỉ máy đích mới mở hết lên tới **Tầng 7**.

### Tiết 3: Giao thức TCP, UDP & Cơ chế Bắt tay 3 bước (Three-way Handshake)
* **00–20 phút | So sánh TCP vs UDP:**
  * **TCP (Transmission Control Protocol):** Hướng kết nối (*connection-oriented*), tin cậy, đảm bảo gói tin đến đủ và đúng thứ tự, tự gửi lại nếu mất gói — dùng cho Web (HTTPS), Email, SSH, truyền file.
  * **UDP (User Datagram Protocol):** Không kết nối (*connectionless*), gửi thẳng không cần bắt tay hay xác nhận, độ trễ cực thấp — dùng cho DNS, gọi thoại/video (VoIP), game online, phát trực tiếp.
* **20–45 phút | Bắt tay 3 bước TCP (Three-way Handshake) & Đóng kết nối:**
  Trước khi truyền dữ liệu HTTP hay SSH, Client và Server bắt buộc thực hiện 3 bước:
  1. **SYN:** Client gửi gói có cờ `SYN=1` (*"Xin chào, tôi muốn kết nối!"*).
  2. **SYN-ACK:** Server trả lời bằng cờ `SYN=1, ACK=1` (*"Ok, tôi sẵn sàng!"*).
  3. **ACK:** Client xác nhận `ACK=1` (*"Đã nhận, bắt đầu truyền dữ liệu!"*).
  *(Nếu cổng đích đang đóng, Server sẽ trả về cờ `RST` — Reset).*

### Tiết 4: Mạng trong An ninh mạng — Tấn công & Phòng thủ theo từng Tầng OSI
* **00–45 phút | Bản đồ Rủi ro theo từng Tầng OSI:**
  * **Tầng 1–2 (Physical/Data Link):** Nghe lén cáp mạng, giả mạo MAC/ARP trong mạng LAN.
  * **Tầng 3 (Network):** Giả mạo IP, quét mạng bằng ICMP (`ping`), quá tải gói tin IP.
  * **Tầng 4 (Transport):** Quét cổng bằng **Nmap** (lợi dụng chính bắt tay `SYN`), làm cạn kiệt bảng kết nối Server.
  * **Tầng 7 (Application):** Lỗi bảo mật Web (SQL Injection, XSS), giả mạo DNS.

### Tiết 5: Làm quen Phân tích Gói tin Trực quan với Wireshark
* **00–45 phút | Cấu trúc giao diện Wireshark (Wireshark User's Guide):**
  Cách đọc 3 khung màn hình kinh điển của Wireshark: (1) Danh sách gói tin (*Packet List*), (2) Chi tiết từng tầng đóng gói từ Frame → Ethernet → IP → TCP → HTTP (*Packet Details*), (3) Dữ liệu thô dạng Hex & ASCII (*Packet Bytes*). Lọc nhanh theo `tcp.port == 80`, `icmp`, `http`, `dns`.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Hiểu "TCP Three-way Handshake" là chìa khóa hiểu cách hoạt động của Nmap & Tường lửa:**
   Tại sao lệnh quét mặc định của Nmap (`nmap -sS`, gọi là *SYN Scan* hay *Half-open Scan*) lại nhanh và kín đáo? Bởi vì Nmap chỉ gửi bước 1 (`SYN`). Nếu nhận lại `SYN-ACK` (cổng đang mở), Nmap lập tức gửi cờ `RST` ngắt luôn mà không hoàn tất bước 3 — nhờ đó nhiều ứng dụng tầng 7 cũ thậm chí không ghi log kết nối! Ngược lại, một Tường lửa (Firewall) cấu hình chế độ `DROP` sẽ im lặng vứt gói tin đi (không trả `RST`), buộc công cụ quét phải chờ hết giờ (timeout).
2. **Sự thật về "Tường lửa Tầng 4 không chặn được lỗi SQL Injection":**
   Nhiều doanh nghiệp bỏ tiền mua Firewall Tầng 3–4 (chặn theo IP và Port) nhưng vẫn bị mất sạch dữ liệu Web. Lý do đơn giản theo mô hình OSI: Firewall Tầng 4 thấy gói tin đi vào đúng cổng `443` (hợp lệ!) nên cho qua; nó **không đọc** nội dung mã lệnh SQL Injection nằm tận **Tầng 7 (Application)**. Muốn chặn phải dùng Tường lửa Ứng dụng Web (**WAF**).
3. **Kinh nghiệm phân tích sự cố mạng bằng Wireshark:**
   Khi nghi ngờ máy tính bị nhiễm phần mềm độc hại gọi về máy chủ điều khiển (C2), chuyên viên DFIR mở file `.pcap` trong Wireshark, bấm chuột phải vào gói tin nghi ngờ → chọn **Follow → TCP Stream** (hoặc **HTTP Stream**) để ghép toàn bộ cuộc hội thoại rời rạc thành một đoạn văn bản liền mạch cực dễ đọc.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng Tổng hợp Mô hình OSI (7 Tầng) & Đóng gói Dữ liệu
| Số tầng | Tên tầng OSI | Tầng TCP/IP tương ứng | Đơn vị dữ liệu (PDU) | Giao thức / Địa chỉ tiêu biểu |
| :---: | :--- | :--- | :--- | :--- |
| **7** | Application | Application | Data (APDU) | HTTP, HTTPS, DNS, SSH, SMTP |
| **6** | Presentation | Application | Data | SSL/TLS (Mã hóa), JPEG, UTF-8 |
| **5** | Session | Application | Data | Quản lý phiên kết nối |
| **4** | Transport | Transport | **Segment** | **TCP, UDP** / **Port** nguồn & đích |
| **3** | Network | Internet | **Packet** | **IP, ICMP** / **Địa chỉ IP** |
| **2** | Data Link | Link | **Frame** | Ethernet, Wi-Fi / **Địa chỉ MAC** |
| **1** | Physical | Link | **Bit** (`0`/`1`) | Cáp đồng, Cáp quang, Sóng vô tuyến |

### Sơ đồ Bắt tay 3 bước TCP (Three-way Handshake)
```text
[Client]                                   [Server (Đang LISTEN)]
   │ ────────── 1. SYN (Xin kết nối) ───────────► │
   │ ◄───── 2. SYN-ACK (Đồng ý + Xác nhận) ────── │
   │ ────────── 3. ACK (Xác nhận lại) ──────────► │
   │ ═══════ Kết nối thiết lập: Truyền Data ═══════ │
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong mô hình OSI 7 tầng, quá trình **Đóng gói (Encapsulation)** biến đổi đơn vị dữ liệu theo thứ tự nào từ Tầng 4 xuống Tầng 1?
* A. Frame → Packet → Segment → Bit
* B. Segment → Packet → Frame → Bit
* C. Packet → Segment → Bit → Frame
* D. Bit → Frame → Packet → Segment

**Câu 2:** Giao thức **IP** và công cụ kiểm tra kết nối `ping` (**ICMP**) hoạt động ở tầng nào của mô hình OSI?
* A. Tầng 2 (Data Link)
* B. Tầng 3 (Network)
* C. Tầng 4 (Transport)
* D. Tầng 7 (Application)

**Câu 3:** Một Router trung gian trên Internet khi nhận được một khung dữ liệu từ mạng LAN để định tuyến sang mạng khác sẽ bóc tách tối đa đến tầng nào của mô hình OSI để đọc địa chỉ đích?
* A. Tầng 7 (Application)
* B. Tầng 4 (Transport)
* C. Tầng 3 (Network — đọc địa chỉ IP đích)
* D. Chỉ đọc đến Tầng 1 (Physical)

**Câu 4:** Thứ tự 3 gói tin trao đổi chuẩn xác trong cơ chế **Bắt tay 3 bước (Three-way Handshake)** của giao thức TCP là gì?
* A. `ACK → SYN → SYN-ACK`
* B. `SYN → SYN-ACK → ACK`
* C. `SYN → ACK → FIN`
* D. `GET → 200 OK → ACK`

**Câu 5:** Tại sao một Tường lửa chỉ kiểm soát ở Tầng 4 (IP và Port) không thể phát hiện và chặn được một cuộc tấn công **SQL Injection** đi qua cổng `443`?
* A. Vì Tường lửa Tầng 4 không kiểm tra địa chỉ IP.
* B. Vì ở Tầng 4 kết nối tới cổng `443` là hợp lệ, còn nội dung mã lệnh SQL Injection nằm trong dữ liệu ở Tầng 7 (Application).
* C. Vì SQL Injection chạy ở Tầng 1 (Physical).
* D. Vì giao thức UDP không có cổng `443`.

### Đáp án & Giải thích
1. **B** — Tầng 4 tạo **Segment**, Tầng 3 đóng gói thành **Packet**, Tầng 2 đóng thành **Frame** và Tầng 1 truyền đi thành **Bit**.
2. **B** — IP và ICMP là hai giao thức cốt lõi của Tầng 3 (Network / Internet Layer).
3. **C** — Router là thiết bị Tầng 3; nó mở Frame để lấy Packet, đọc IP đích trong Packet rồi đóng gói Frame mới gửi đi chặng tiếp theo.
4. **B** — Client gửi `SYN` → Server đáp `SYN-ACK` → Client chốt `ACK`.
5. **B** — Kiểm tra nội dung dữ liệu ứng dụng (HTTP/SQL) đòi hỏi thiết bị hiểu Tầng 7 như WAF (Web Application Firewall).

---

## 7. Hướng dẫn Thực hành / Lab (Bắt & Đọc Gói tin Thực tế với `tcpdump` / Wireshark)

### Bước 1: Dùng `tcpdump` (trên Linux) hoặc Wireshark bắt gói tin khi gửi `ping` và truy cập Web Lab
Mở Terminal thứ nhất để bắt 10 gói tin ICMP hoặc TCP trên giao diện mạng nội bộ (`lo` nếu test loopback, hoặc card `Host-Only` khi test giữa 2 máy ảo):
```bash
sudo tcpdump -i lo -nn -c 10 icmp
```
Mở Terminal thứ hai, gửi 3 gói `ping` để quan sát:
```bash
ping -c 3 localhost
```
*(Nếu dùng giao diện đồ họa Wireshark: mở Wireshark → chọn card mạng `Loopback: lo` → gõ vào ô filter `icmp || tcp.port == 8000` → nhấn Enter).*

### Bước 2: Kết quả mong đợi
* Với `ping`, bạn thấy rõ từng cặp gói tin `ICMP echo request` và `ICMP echo reply` (Tầng 3).
* Nếu mở Wireshark bắt lưu lượng HTTP Lab, bạn thấy rõ 3 gói tin đầu tiên có cờ `[SYN]`, `[SYN, ACK]`, `[ACK]` trước khi thấy gói tin `HTTP GET`.

### Bước 3: Lỗi người mới hay gặp
* **Lỗi:** Mở Wireshark hoặc chạy `tcpdump` chọn nhầm card mạng (ví dụ chọn `eth0` trong khi đang test loopback, hoặc chọn card Wi-Fi khi đang test 2 máy ảo qua `Host-Only`), dẫn đến màn hình trống trơn không bắt được gói nào.
* **Cách khắc phục:** Luôn kiểm tra trước địa chỉ IP đích đi qua card nào bằng lệnh `ip route get <IP_đích>` rồi chọn đúng tên card đó trong Wireshark/`tcpdump`.
