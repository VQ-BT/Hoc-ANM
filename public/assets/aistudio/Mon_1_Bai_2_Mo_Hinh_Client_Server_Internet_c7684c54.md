# Môn 1 — Bài 2: Mô hình Client–Server trong Vận hành Internet (03 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 03 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 07/01/2027 – 10/01/2027  
> **Tài liệu tham khảo chính:** *MDN: How the web works*, *MDN: What is a web server?*, *Computer Networks (5th Ed.) — Tanenbaum*, *Real Python: Socket Programming*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **03 tiết học** của Bài 2, học viên sẽ làm được các công việc cụ thể sau:
1. **Phân biệt rạch ròi vai trò** giữa **Client (Máy khách)** và **Server (Máy chủ)** trong mọi giao dịch trên mạng nội bộ và Internet.
2. **Mô tả trọn vẹn vòng đời một yêu cầu (Request – Response)** từ lúc người dùng gõ tên miền đến khi nhận được kết quả trả về.
3. **Phân biệt được Static Web Server (Máy chủ tĩnh)** và **Dynamic Web Server (Máy chủ động kèm Application Server & Database)**.
4. **Nhận diện các nguyên tắc bảo mật cốt lõi** của mô hình Client–Server (nguyên tắc *"Never trust the client"*, bảo vệ tính sẵn sàng của Server, che giấu thông tin phiên bản phần mềm).
5. **Thực hành tự kiểm tra** kết nối Client–Server thực tế bằng công cụ dòng lệnh (`curl`, `ss`) và hiểu cách một tiến trình lắng nghe trên một Port.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng mô hình **Client–Server** giống như việc bạn **đi ăn tại một nhà hàng**:

* **Client (Máy khách)** chính là **bạn (thực khách)** ngồi ở bàn, cầm thực đơn (trình duyệt Chrome, ứng dụng điện thoại). Bạn không tự đi vào bếp nấu; bạn chỉ có nhiệm vụ **gửi yêu cầu (Request)** cho phục vụ: *"Cho tôi 1 phần cơm trưa"*.
* **Server (Máy chủ)** chính là **nhà hàng (bếp + quầy thu ngân)**: một máy tính cấu hình mạnh bật 24/7, luôn mở sẵn cửa chờ khách tới gọi món. Khi nhận được yêu cầu, Server xử lý (nấu món) rồi trả lại cho bạn kết quả (**Response**).
* **Sự khác biệt giữa Máy bán nước tự động (Static Server) và Bếp nấu theo yêu cầu (Dynamic Server):**
  * **Static Server (Máy chủ tĩnh):** Giống như máy bán nước tự động — có sẵn chai nước nào trong tủ thì đưa nguyên chai đó ra, ai bấm cũng nhận giống hệt nhau.
  * **Dynamic Server (Máy chủ động):** Giống như bếp nhà hàng có đầu bếp và kho nguyên liệu (**Database**). Khi bạn đăng nhập tài khoản hay xem số dư ngân hàng, bếp phải chạy vào kho lấy đúng dữ liệu của riêng bạn, tổng hợp thành trang web mới rồi mới đưa ra.

---

## 3. Bài giảng chi tiết (03 Tiết × 45 phút)

### Tiết 1: Kiến trúc Client–Server & Nguyên tắc Giao tiếp
* **00–15 phút | Định nghĩa chuẩn mực:**
  Theo tài liệu *MDN* và giáo trình *Computer Networks*, mạng Internet kết nối hàng tỷ thiết bị chia làm 2 vai trò chính:
  * **Client:** Thiết bị hoặc phần mềm phía người dùng cuối (trình duyệt Web, app di động, công cụ dòng lệnh) **chủ động khởi tạo kết nối** để xin dữ liệu hoặc dịch vụ.
  * **Server:** Chương trình hoặc máy chủ chuyên dụng **luôn ở trạng thái lắng nghe (Listening)** trên một địa chỉ IP và cổng (Port) xác định, chờ nhận yêu cầu từ nhiều Client cùng lúc và gửi phản hồi lại.
* **15–35 phút | Mô hình Đa kết nối & Socket:**
  Một Server không chỉ phục vụ 1 Client. Trên thực tế, một Web Server hay Database Server có thể phục vụ hàng nghìn Client đồng thời nhờ cơ chế **Socket** (điểm cuối giao tiếp gồm cặp `IP : Port`) và xử lý bất đồng bộ (non-blocking I/O). Một máy tính hoàn toàn có thể vừa làm Client (khi bạn mở Chrome lướt web) vừa làm Server (khi bạn bật dịch vụ SSH hoặc Web Server nội bộ cho máy khác truy cập).
* **35–45 phút | Quy trình 4 bước khi Client gọi Server:**
  1. Client tra cứu địa chỉ IP của Server thông qua **DNS** (như tra danh bạ điện thoại).
  2. Client mở kết nối mạng tới đúng IP và Port của Server (qua bộ giao thức **TCP/IP**).
  3. Client gửi thông điệp **Request** (yêu cầu).
  4. Server xử lý và gửi lại thông điệp **Response** (phản hồi, ví dụ mã `200 OK` kèm nội dung).

### Tiết 2: Giải phẫu Phía Server (Static vs Dynamic, Reverse Proxy & Database)
* **00–20 phút | Web Server Tĩnh vs Web Server Động (MDN):**
  * **Static Web Server:** Gồm phần cứng máy tính kết hợp phần mềm HTTP Server (như Nginx, Apache). Nó chỉ đơn giản lấy các tệp có sẵn trên ổ đĩa (HTML, CSS, ảnh, PDF) gửi nguyên trạng về cho Client.
  * **Dynamic Web Server:** Ngoài HTTP Server còn có thêm **Application Server** (xử lý logic Python, Node.js, PHP, Java...) và **Database (Cơ sở dữ liệu)** (PostgreSQL, MySQL...). Khi nhận Request (ví dụ `/profile?id=10`), HTTP Server chuyển cho Application Server chạy logic, truy vấn Database lấy thông tin người dùng số 10, dựng thành trang HTML/JSON động rồi trả về Client.
* **20–35 phút | Kiến trúc Doanh nghiệp (Reverse Proxy & Load Balancer):**
  Ngoài đời thực, các hệ thống lớn không để người dùng nối thẳng vào máy chủ chứa dữ liệu gốc. Họ đặt một **Reverse Proxy / Load Balancer (Bộ cân bằng tải)** đứng ở mặt tiền làm "lễ tân": nhận toàn bộ Request từ Internet, lọc bớt lưu lượng bất thường, rồi chia đều việc xuống cụm nhiều Backend Server phía sau.
* **35–45 phút | Điểm yếu kiến trúc:**
  Vì mọi Request đều tập trung về Server, nếu Server bị quá tải hoặc ngưng hoạt động, toàn bộ Client đều mất kết nối. Ngược lại, nếu Server tin tưởng mù quáng dữ liệu do Client gửi lên, dữ liệu trong Database phía sau có thể gặp rủi ro.

### Tiết 3: Tư duy An ninh mạng trên Mô hình Client–Server
* **00–20 phút | Nguyên tắc vàng *"Never Trust the Client"* (Không bao giờ tin Client):**
  Đây là quy tắc số 1 của bảo mật ứng dụng. Mọi thứ chạy trên máy Client (trình duyệt, JavaScript, app điện thoại) đều nằm trong **quyền kiểm soát của người dùng cuối**. Người dùng có thể dùng công cụ gỡ lỗi để thay đổi tham số gửi lên trước khi gói tin rời khỏi máy Client. Vì vậy, mọi kiểm tra bảo mật (xác thực, phân quyền, tính toán đơn giá) **bắt buộc phải thực hiện lại trên Server**.
* **20–35 phút | Bề mặt rủi ro của hai phía:**
  * **Phía Server:** Lỗi cấu hình mở thừa Port dịch vụ, phần mềm Server lỗi thời chưa cập nhật bản vá, lộ thông tin phiên bản qua Response Header, lỗi logic ở Application Server hoặc lỗi truy vấn Database.
  * **Phía Client:** Người dùng truy cập nhầm trang giả mạo (Phishing) hoặc trình duyệt chưa được cập nhật bản vá bảo mật.
* **35–45 phút | Tổng kết liên kết sang Bài 3:** Để thử nghiệm an toàn các mô hình Client–Server mà không ảnh hưởng máy thật, chúng ta cần dựng máy ảo và hiểu về Đám mây — đó là nội dung Bài 3.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Sai lầm phổ biến nhất của lập trình viên mới: "Kiểm tra dữ liệu ở Frontend là đủ"**
   Rất nhiều hệ thống thương mại điện tử gặp lỗi nghiệp vụ chỉ vì lập trình viên viết code JavaScript trên trình duyệt (Client) để kiểm tra số lượng hoặc giá tiền, nhưng lại quên kiểm tra lại trên Server. Khi gửi thẳng gói tin HTTP Request tới Server bằng dòng lệnh, mọi bước kiểm tra ở trình duyệt đều bị bỏ qua.
2. **Thiệt hại dây chuyền từ một Server thiếu bản vá (Bài học thực tế):**
   Trong mô hình Client–Server, Server là nơi lưu trữ tập trung. Các sự cố gián đoạn dịch vụ lớn (như sự cố của Internet Archive cuối 2024 hay các lỗ hổng trên máy chủ nội bộ năm 2025) cho thấy tầm quan trọng của việc vá lỗi định kỳ, phân tách mạng và đặt lớp bảo vệ Reverse Proxy / WAF phía trước máy chủ ứng dụng.
3. **Ẩn danh tính Server & Thu nhỏ bề mặt tiếp xúc:**
   Kinh nghiệm của các kỹ sư hệ thống (Blue Team) là tắt hiển thị phiên bản phần mềm trong HTTP Header (`server_tokens off;` trên Nginx), không để lộ cổng quản trị (SSH/RDP/Database) ra Internet công cộng mà buộc đi qua VPN.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Sơ đồ luồng Giao tiếp Client – Dynamic Server
```text
[Client (Trình duyệt / App)]
   │  1. Hỏi IP qua DNS -> Lấy IP của Server
   │  2. Gửi Request (VD: GET /home, gửi kèm Cookie/Token)
   ▼
[Reverse Proxy / Web Server (Nginx/Apache - Cổng 80/443)]
   │  3. Chuyển yêu cầu động vào trong
   ▼
[Application Server (Python / Node.js / PHP)] ◄──► [Database (SQL/NoSQL)]
   │  4. Kiểm tra quyền (Never trust client!) & tạo trang HTML/JSON
   ▼
[Response (Mã 200 OK + Nội dung)] ──► Trả về hiển thị cho Client
```

### Bảng phân biệt Static Server vs Dynamic Server
| Tiêu chí | Static Web Server | Dynamic Web Server |
| :--- | :--- | :--- |
| **Thành phần** | Phần cứng + HTTP Server (Nginx, Apache) | HTTP Server + Application Server + Database |
| **Nội dung trả về** | File tĩnh có sẵn (HTML, CSS, ảnh), mọi người nhận giống nhau | Nội dung tạo tự động theo từng người dùng/yêu cầu |
| **Trọng tâm bảo vệ** | Bảo vệ file cấu hình, chống quá tải dịch vụ | Kiểm tra đầu vào Database, phân quyền chặt chẽ trên Server |

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong mô hình Client–Server, phát biểu nào sau đây là **ĐÚNG**?
* A. Server luôn là bên chủ động gọi kết nối tới Client trước.
* B. Client chủ động gửi Request tới địa chỉ IP và Port mà Server đang lắng nghe, và Server trả lại Response.
* C. Một máy tính không bao giờ có thể vừa đóng vai trò Client vừa đóng vai trò Server.
* D. Mọi xử lý kiểm tra quyền hạn chỉ cần làm ở Client là đủ an toàn.

**Câu 2:** Thành phần nào bắt buộc phải có thêm ở một **Dynamic Web Server** so với **Static Web Server** để hiển thị được số dư tài khoản riêng của từng người dùng?
* A. Chỉ cần Card mạng tốc độ cao hơn.
* B. Application Server (xử lý logic) và Database (lưu trữ dữ liệu).
* C. Chỉ cần trình duyệt Chrome của người dùng.
* D. Bắt buộc phải tắt Firewall.

**Câu 3:** Nguyên tắc bảo mật ***"Never trust the client"*** (Không bao giờ tin máy khách) có ý nghĩa thực tế là gì?
* A. Không cho phép người dùng sử dụng trình duyệt web.
* B. Mọi dữ liệu gửi từ Client lên đều có thể bị chỉnh sửa trước khi gửi đi, nên Server phải kiểm tra lại toàn bộ tính hợp lệ và quyền hạn.
* C. Server không nên gửi bất kỳ dữ liệu nào về cho Client.
* D. Cài đặt phần mềm diệt virus lên tất cả Server là đủ.

**Câu 4:** Một trang web bán hàng chỉ kiểm tra số lượng sản phẩm hợp lệ bằng JavaScript trên trình duyệt của người mua mà không kiểm tra lại ở Backend. Vấn đề cốt lõi là gì?
* A. Lỗi phần cứng RAM bị hỏng.
* B. Vi phạm nguyên tắc tin tưởng dữ liệu từ Client mà không xác thực lại trên Server.
* C. Lỗi cáp mạng bị đứt.
* D. Lỗi DNS không phân giải được tên miền.

**Câu 5:** Tại sao quản trị viên hệ thống nên ẩn tên và số phiên bản phần mềm Web Server trong HTTP Response Header?
* A. Để máy chủ không tự động tắt nguồn.
* B. Để hạn chế việc người ngoài biết chính xác phiên bản phần mềm đang dùng nhằm tìm kiếm lỗ hổng tương ứng.
* C. Để trình duyệt hiển thị ảnh đẹp hơn.
* D. Để tiết kiệm dung lượng ổ cứng.

### Đáp án & Giải thích
1. **B** — Client là bên khởi tạo yêu cầu (Request), Server luôn lắng nghe trên IP:Port để xử lý và trả phản hồi (Response).
2. **B** — Dynamic Web Server cần Application Server chạy logic và Database truy xuất dữ liệu cá nhân hóa.
3. **B** — Người dùng kiểm soát hoàn toàn máy Client nên có thể sửa mọi tham số gửi đi; Server là tuyến phòng thủ bắt buộc.
4. **B** — Tin vào giá trị từ Client gửi lên mà không đối chiếu lại trên Server dẫn đến sai lệch nghiệp vụ nghiêm trọng.
5. **B** — Che giấu phiên bản phần mềm (giảm Information Disclosure) giúp hạn chế lộ thông tin cấu hình hệ thống.

---

## 7. Hướng dẫn Thực hành / Lab (Đóng vai Client & Quan sát Server lắng nghe)

### Bước 1: Tự dựng một Server tĩnh mini bằng Python trên máy Lab
Mở Terminal (Linux/macOS hoặc PowerShell trên Windows), tạo một thư mục thử nghiệm và bật Web Server lắng nghe tại cổng `8000`:
```bash
mkdir ~/lab_server && cd ~/lab_server
echo "<h1>Xin chao! Day la Server Lab cua toi</h1>" > index.html
python3 -m http.server 8000
```

### Bước 2: Mở một cửa sổ Terminal thứ hai đóng vai Client để gọi Server
Gõ lệnh `curl -I` để xem phần phản hồi Header từ Server nội bộ (`localhost` cổng `8000`):
```bash
curl -I http://localhost:8000/index.html
```
Kiểm tra xem cổng `8000` đang ở trạng thái lắng nghe (`LISTEN`) bằng lệnh:
```bash
ss -tuln | grep 8000
```

### Bước 3: Kết quả mong đợi
* Cửa sổ Client in ra dòng `HTTP/1.0 200 OK`, thấy header `Server: SimpleHTTP/... Python/...` (ví dụ thực tế về thông tin phiên bản Server).
* Cửa sổ Server ghi nhận dòng log: `127.0.0.1 - - "HEAD /index.html HTTP/1.1" 200 -`.
* Lệnh `ss` hiển thị cổng `8000` đang ở trạng thái `LISTEN`.

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Đóng nhầm cửa sổ Terminal đang chạy `python3 -m http.server 8000` hoặc gõ `curl` vào ngay cửa sổ đang chạy Server, khiến Server dừng hoặc không gõ được lệnh, báo lỗi `Connection refused`.
* **Cách khắc phục:** Luôn mở **2 cửa sổ Terminal riêng biệt** (1 cửa sổ giữ Server chạy liên tục, 1 cửa sổ đóng vai Client gửi lệnh). Khi kết thúc bài Lab, nhấn `Ctrl + C` ở cửa sổ Server để tắt dịch vụ.
