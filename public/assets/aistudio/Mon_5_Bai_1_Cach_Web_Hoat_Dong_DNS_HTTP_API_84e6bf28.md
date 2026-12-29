# Môn 5 — Bài 1: Cách Web Hoạt động (DNS, HTTP/HTTPS, GET/POST, Mã 200/404, HTML/CSS/JS, API & Backend) (05 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 05 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 18/03/2027 – 22/03/2027  
> **Tài liệu tham khảo chính:** *MDN: How the web works*, *MDN: Overview of HTTP*, *MDN: What is a web server?*, *Computer Networks (5th Ed.) — Tanenbaum*, *What is TLS? (Cloudflare)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **05 tiết học** của Bài 1, học viên sẽ làm được các công việc cụ thể sau:
1. **Giải thích trọn vẹn hành trình một trang Web** từ lúc người dùng gõ URL vào trình duyệt đến khi trang web hiển thị hoàn chỉnh (DNS → TCP/TLS → HTTP Request → Backend/API → HTTP Response → Render).
2. **Phân biệt cấu trúc một địa chỉ URL** (Protocol, Subdomain, Domain, Port, Path, Query String) và hiểu cơ chế phân giải tên miền **DNS**.
3. **Đọc hiểu cấu trúc thông điệp HTTP** (Request Line, Headers, Body), phân biệt các phương thức **GET, POST, PUT, DELETE** và các nhóm mã trạng thái (**2xx, 3xx, 4xx, 5xx**).
4. **Phân biệt giao diện Frontend (HTML/CSS/JS), API (JSON) và Backend/Database**, đồng thời hiểu lý do HTTP là giao thức **Stateless** cần đến **Cookies / Session / Token**.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Khi bạn gõ một địa chỉ web (ví dụ `https://shop.example.com/search?q=laptop`) vào trình duyệt, phía sau hậu trường diễn ra một chuỗi việc giống hệt như **gọi điện đặt hàng**:

* **DNS (Danh bạ điện thoại):** Bạn nhớ tên quán `shop.example.com`, nhưng máy tính cần số điện thoại (**Địa chỉ IP**). Trình duyệt gọi hỏi tổng đài **DNS** để lấy đúng số IP của quán.
* **HTTP vs HTTPS:** **HTTP** là ngôn ngữ nói chuyện qua điện thoại, nhưng nói to giữa chốn đông người nên ai ngồi cạnh cũng nghe lén được. **HTTPS** là nói chuyện qua **đường dây mã hóa bí mật (TLS)** — kẻ nghe lén chỉ nghe thấy tiếng rì rào vô nghĩa!
* **GET vs POST:**
  * **GET:** Bạn hỏi xin xem thực đơn (*"Cho tôi xem trang tìm kiếm `q=laptop`"*) — thông tin hỏi nằm ngay trên thanh địa chỉ URL, ai nhìn lén màn hình hay lịch sử trình duyệt cũng thấy.
  * **POST:** Bạn điền phiếu kín gửi mật khẩu đăng nhập hoặc số thẻ ngân hàng vào **Phần thân (Body)** của phong bì — không bị phơi lên thanh địa chỉ URL.
* **Cookies / Session (Thẻ khách hàng thân thiết):** Giao thức HTTP vốn **"hay quên" (Stateless)** — cứ mỗi lần bạn bấm sang trang mới là Server lại quên mất bạn vừa đăng nhập ở trang trước! Vì vậy Server đưa cho trình duyệt một chiếc **Cookie (thẻ phiên)** để mỗi lần gửi yêu cầu mới, trình duyệt tự kẹp chiếc thẻ đó vào cho Server nhận ra bạn.

---

## 3. Bài giảng chi tiết (05 Tiết × 45 phút)

### Tiết 1: Giải phẫu URL & Hệ thống Phân giải Tên miền (DNS)
* **00–20 phút | Các thành phần của một URL (MDN):**
  Ví dụ: `https://api.example.com:443/v1/users?id=42#profile`
  * `https://` — Giao thức (Scheme/Protocol).
  * `api.example.com` — Tên miền (`api` là Subdomain, `example.com` là Domain).
  * `:443` — Cổng dịch vụ (Port, mặc định 80 cho HTTP, 443 cho HTTPS).
  * `/v1/users` — Đường dẫn tài nguyên (Path).
  * `?id=42` — Tham số truy vấn (Query String — nơi hay phát sinh lỗi SQLi/XSS!).
* **20–45 phút | Cơ chế Hoạt động của DNS (Tanenbaum & MDN):**
  Trình duyệt kiểm tra bộ nhớ đệm (Cache) máy cục bộ → hỏi Recursive Resolver (của nhà mạng hoặc `8.8.8.8` / `1.1.1.1`) → đi qua hệ thống phân cấp **Root DNS (`.`) → TLD DNS (`.com`) → Authoritative DNS** của tên miền để lấy bản ghi **A** (IPv4) hoặc **AAAA** (IPv6).
  * *Rủi ro bảo mật:* Tấn công **DNS Spoofing / Cache Poisoning** — kẻ xấu đầu độc bảng nhớ tạm DNS để trả về IP giả mạo, điều hướng người dùng tới trang web lừa đảo dù họ gõ đúng tên miền! (Giải pháp: **DNSSEC**, **DNS over HTTPS — DoH**).

### Tiết 2: Giao thức HTTP & HTTPS (TLS)
* **00–25 phút | HTTP — Giao thức Hướng thông điệp & Không trạng thái (Stateless):**
  HTTP hoạt động theo cặp **Request – Response** trên nền TCP (MDN). Vì HTTP là **Stateless** (mỗi cặp Request/Response độc lập, không tự nhớ lịch sử), ứng dụng web phải dùng **Cookies** (Header `Set-Cookie` từ Server và `Cookie` từ Client) hoặc **JWT Token** (`Authorization: Bearer ...`) để duy trì trạng thái đăng nhập.
* **25–45 phút | HTTPS (HTTP over TLS — Cloudflare):**
  TLS (tiền thân là SSL) đứng giữa tầng Ứng dụng và TCP, cung cấp **3 trụ cột bảo mật**:
  1. **Mã hóa (Encryption):** Che giấu dữ liệu trên đường truyền chống nghe lén.
  2. **Xác thực (Authentication):** Dùng **Chứng chỉ số (Digital Certificate)** do Tổ chức chứng thực (**CA**) ký để chứng minh đúng là máy chủ thật (chống giả mạo).
  3. **Toàn vẹn (Integrity):** Dùng mã xác thực thông điệp đảm bảo gói tin không bị sửa đổi giữa đường.

### Tiết 3: Giải phẫu HTTP Request, Response, Phương thức & Mã Trạng thái
* **00–20 phút | Các Phương thức (Methods) Phổ biến:**
  * `GET`: Lấy dữ liệu (tham số truyền qua URL Query String).
  * `POST`: Gửi dữ liệu mới lên Server (đăng nhập, tạo bài viết — dữ liệu nằm trong Request Body).
  * `PUT` / `PATCH`: Cập nhật dữ liệu. `DELETE`: Xóa dữ liệu. `OPTIONS`: Hỏi Server hỗ trợ phương thức nào.
* **20–45 phút | Cấu trúc Headers & 5 Nhóm Mã Trạng thái (Status Codes):**
  * **Headers quan trọng:** `Host`, `User-Agent`, `Cookie`, `Authorization`, `Content-Type` (ví dụ `application/json`).
  * **5 Nhóm Mã Trạng thái (Tanenbaum & MDN):**
    * `1xx` (Thông tin).
    * `2xx` (Thành công): `200 OK`, `201 Created`, `204 No Content`.
    * `3xx` (Chuyển hướng): `301 Moved Permanently`, `302 Found`.
    * `4xx` (Lỗi phía Client): `400 Bad Request`, `401 Unauthorized` (chưa đăng nhập), `403 Forbidden` (đã đăng nhập nhưng không có quyền!), `404 Not Found`.
    * `5xx` (Lỗi phía Server): `500 Internal Server Error` (thường báo hiệu code Backend bị lỗi/crash — dấu hiệu vàng khi kiểm thử lỗ hổng!), `503 Service Unavailable`.

### Tiết 4: Kiến trúc Website Hiện đại — Frontend, API & Backend
* **00–25 phút | Frontend vs API vs Backend:**
  * **Frontend (Chạy trên trình duyệt):** **HTML** (bộ khung nội dung), **CSS** (trang trí giao diện), **JavaScript** (xử lý tương tác động).
  * **API (Application Programming Interface):** "Người phiên dịch / Cổng giao tiếp" (thường theo chuẩn **RESTful API** trao đổi dữ liệu dạng **JSON**) giúp cả Web Frontend lẫn App điện thoại nói chuyện với cùng một Backend.
  * **Backend (Chạy trên Server):** Xử lý nghiệp vụ, kiểm tra xác thực/phân quyền và đọc/ghi **Database**.
* **25–45 phút | Bức tranh Tổng hợp Toàn bộ Luồng Web:** Ghép nối từ *gõ URL → DNS → Bắt tay TCP/TLS → HTTP Request → Reverse Proxy → API/Backend → Database → HTTP Response → Trình duyệt vẽ DOM*.

### Tiết 5: Thực hành Quan sát Toàn bộ Luồng HTTP bằng Trình duyệt & `curl`
* **00–45 phút | Thực hành mở Chrome DevTools (Tab Network) và dùng `curl`** để đọc tận mắt DNS, Headers, Status Code `200/404` và phản hồi JSON từ API.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Nhìn Status Code `403` vs `404` vs `500` đoán ngay "bệnh" của Server:**
   Khi đi kiểm thử bảo mật Web (Pentest), chuyên gia rất nhạy với mã trạng thái trả về:
   * Thấy `403 Forbidden` tại đường dẫn `/admin`: nghĩa là trang quản trị **có tồn tại** và đang bị chặn quyền — mục tiêu đáng để kiểm tra lỗi vượt quyền!
   * Thấy `500 Internal Server Error` khi chèn một dấu nháy đơn `'` vào tham số `?id=1'`: dấu hiệu rất mạnh cho thấy dữ liệu đầu vào đã làm sập câu lệnh ở Backend (nghi ngờ **SQL Injection**!).
2. **Đừng nhầm lẫn: "Có ổ khóa HTTPS nghĩa là trang web an toàn tuyệt đối":**
   Nhiều người dùng vẫn nghĩ thấy biểu tượng ổ khóa HTTPS là trang web uy tín. Thực tế, kẻ lừa đảo có thể xin chứng chỉ TLS miễn phí (như Let's Encrypt) cho tên miền giả mạo chỉ trong 2 phút! **HTTPS chỉ đảm bảo đường truyền giữa bạn và máy chủ đó được mã hóa**, chứ không đảm bảo chủ nhân máy chủ đó là người tốt.
3. **Lỗ hổng bảo mật ở Cookie Phiên đăng nhập:**
   Nếu Server cấp `Cookie` phiên đăng nhập mà quên gắn 2 cờ bảo vệ quan trọng là **`HttpOnly`** (cấm JavaScript đọc Cookie → giảm thiệt hại XSS) và **`Secure`** (chỉ gửi Cookie qua kênh HTTPS mã hóa), phiên đăng nhập của người dùng rất dễ bị đánh cắp.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Sơ đồ Toàn cảnh 6 Bước Tải một Trang Web
```text
1. [Người dùng] gõ https://example.com/login
       │
2. [Trình duyệt] ──(UDP Port 53)──► [DNS Server] ──► Trả về IP thật của Server
       │
3. [Trình duyệt] ◄═(TCP 3-way Handshake + TLS Encryption trên Port 443)═► [Web Server]
       │
4. [Trình duyệt] gửi HTTP Request (GET /login + Headers + Cookies)
       │
5. [Backend / API] kiểm tra quyền & truy vấn [Database] ──► Tạo HTML / JSON
       │
6. [Web Server] trả HTTP Response (200 OK + Nội dung) ──► Trình duyệt hiển thị
```

### Bảng Mã Trạng thái HTTP Cốt lõi
| Mã | Nhóm | Ý nghĩa | Ý nghĩa với Người học ANM |
| :---: | :--- | :--- | :--- |
| **200** | 2xx (Success) | Yêu cầu thành công | Trang/API trả dữ liệu bình thường |
| **301 / 302** | 3xx (Redirect) | Chuyển hướng sang URL mới | Kiểm tra xem có chuyển hướng tới trang login hay lỗi Open Redirect |
| **401** | 4xx (Client Error) | Chưa xác thực (Chưa đăng nhập) | Cần gửi kèm Token/Cookie hợp lệ |
| **403** | 4xx (Client Error) | Bị cấm truy cập (Không đủ quyền) | Tài nguyên có tồn tại nhưng bị khóa quyền |
| **404** | 4xx (Client Error) | Không tìm thấy tài nguyên | Đường dẫn sai hoặc không tồn tại |
| **500** | 5xx (Server Error) | Lỗi nội bộ phía Server | Cảnh báo dữ liệu gửi lên đã gây lỗi xử lý ở Backend |

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong quá trình tải một trang web, vai trò chính xác của hệ thống **DNS** là gì?
* A. Mã hóa toàn bộ nội dung trang web.
* B. Phân giải tên miền dễ nhớ (ví dụ `example.com`) thành địa chỉ IP để máy tính tìm thấy nhau trên mạng.
* C. Lưu trữ mật khẩu người dùng.
* D. Chặn quảng cáo trên trình duyệt.

**Câu 2:** Tại sao ứng dụng Web phải sử dụng **Cookies** hoặc **Token** để duy trì trạng thái đăng nhập của người dùng qua nhiều trang?
* A. Vì giao thức HTTP là giao thức **Stateless** (không tự lưu trạng thái giữa các lần Request/Response).
* B. Vì trình duyệt không hỗ trợ phương thức GET.
* C. Vì địa chỉ IP luôn thay đổi mỗi giây.
* D. Vì HTML không hiển thị được chữ tiếng Việt.

**Câu 3:** Ba trụ cột bảo mật mà giao thức **TLS (trong HTTPS)** mang lại cho kết nối Web là gì?
* A. Nén ảnh, tăng tốc CPU và chặn spam.
* B. Mã hóa (Encryption), Xác thực máy chủ (Authentication) và Toàn vẹn dữ liệu (Integrity).
* C. Tự động sửa lỗi code JavaScript.
* D. Ẩn hoàn toàn địa chỉ IP của người dùng.

**Câu 4:** Khi gửi yêu cầu tới một API và nhận lại mã trạng thái **`403 Forbidden`**, điều đó cho biết gì?
* A. Đường dẫn API không tồn tại trên máy chủ.
* B. Máy chủ hiểu yêu cầu nhưng từ chối cấp quyền truy cập vào tài nguyên đó.
* C. Máy chủ bị sập do lỗi code Backend.
* D. Yêu cầu đã thành công mỹ mãn.

**Câu 5:** Khi truyền dữ liệu nhạy cảm như mật khẩu đăng nhập lên Web Server, phương thức HTTP nào phải được sử dụng (kết hợp HTTPS) để không phơi bày dữ liệu trên thanh địa chỉ URL?
* A. `GET`
* B. `POST` (dữ liệu nằm trong Request Body)
* C. `HEAD`
* D. `TRACE`

### Đáp án & Giải thích
1. **B** — DNS hoạt động như danh bạ của Internet, ánh xạ Tên miền ↔ Địa chỉ IP.
2. **A** — Bản chất HTTP không nhớ kết nối trước đó, nên cần Cookie/Token gửi kèm trong mỗi Request.
3. **B** — TLS đảm bảo dữ liệu không bị nghe lén (Encryption), đúng máy chủ (Certificate Authentication) và không bị sửa đổi giữa đường (Integrity).
4. **B** — `403 Forbidden` nghĩa là bị từ chối phân quyền (khác với `404` là không tìm thấy và `500` là lỗi Server).
5. **B** — `POST` đưa dữ liệu vào Body thay vì gắn lên URL như `GET` (vốn bị lưu vào lịch sử trình duyệt và log proxy).

---

## 7. Hướng dẫn Thực hành / Lab (Soi Luồng HTTP với DevTools & `curl`)

### Bước 1: Dùng `curl` kiểm tra DNS và HTTP Headers thực tế
Mở Terminal (trên máy ảo có Internet hoặc máy thật), chạy lệnh:
```bash
# 1. Tra cứu địa chỉ IP của một tên miền bằng DNS
nslookup example.com

# 2. Gửi HTTP HEAD/GET Request để xem Status Code và Headers trả về
curl -I https://example.com
```

### Bước 2: Quan sát toàn bộ Request/Response trên Trình duyệt
1. Mở trình duyệt Chrome/Firefox → nhấn **`F12`** để mở **Developer Tools** → chọn tab **Network**.
2. Truy cập trang `https://example.com`.
3. Bấm vào dòng đầu tiên (`example.com`) trong tab Network → xem mục **Headers** (thấy `Request Method: GET`, `Status Code: 200 OK`, `Remote Address: ...:443`) và mục **Response**.

### Bước 3: Kết quả mong đợi
* `nslookup example.com` trả về địa chỉ IPv4/IPv6 tương ứng.
* `curl -I https://example.com` in ra `HTTP/2 200` kèm các header phản hồi từ Server.
* Trong Chrome DevTools, cột **Status** hiển thị `200`, cột **Protocol** hiển thị `h2` hoặc `http/1.1`.

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Mở tab **Network** trong DevTools *sau khi* trang web đã tải xong nên thấy danh sách trống trơn.
* **Cách khắc phục:** Luôn mở tab Network trước rồi nhấn **`F5` (Tải lại trang)** để trình duyệt ghi lại toàn bộ các gói tin từ đầu.
