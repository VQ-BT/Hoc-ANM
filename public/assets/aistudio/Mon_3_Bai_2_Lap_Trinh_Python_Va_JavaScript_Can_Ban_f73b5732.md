# Môn 3 — Bài 2: Lập trình Python Cơ bản & JavaScript Căn bản (06 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 06 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 10/02/2027 – 17/02/2027  
> **Tài liệu tham khảo chính:** *Python.org Beginners Guide*, *Python for Cybersecurity (Server Academy, 2026)*, *Python Networking: Sockets & Requests (VoTechWorks, 2026)*, *Socket Programming in Python (Real Python)*, *Dynamic scripting with JavaScript (MDN)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **06 tiết học** của Bài 2, học viên sẽ làm được các công việc cụ thể sau:
1. **Nắm vững tư duy lập trình cơ bản** (biến, kiểu dữ liệu, cấu trúc rẽ nhánh `if/else`, vòng lặp `for/while`, hàm, danh sách và từ điển) bằng **Python 3**.
2. **Viết được các kịch bản Python ứng dụng An ninh mạng thực tế:** Đọc/phân tích tệp log (tìm IP brute-force), tính mã băm giám sát tệp (`hashlib`), kiểm tra cổng mạng an toàn trong Lab (`socket` với `connect_ex`).
3. **Hiểu bản chất ngôn ngữ JavaScript (JS)** chạy trên trình duyệt, cách JS thao tác **DOM (Document Object Model)** và thực hiện giao tiếp bất đồng bộ (AJAX/Fetch).
4. **Nhận diện lý do tại sao JavaScript là trọng tâm của bảo mật Web phía Client** (hiểu gốc rễ lỗ hổng **XSS — Cross-Site Scripting**).

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Tại sao dân An ninh mạng cần học cả **Python** lẫn **JavaScript** dù không đi làm lập trình viên chuyên nghiệp?

* **Python giống như "Trợ lý tự động hóa 24/7":** Giả sử bạn cần kiểm tra xem trong 10.000 dòng nhật ký có IP nào đang dò mật khẩu không, hoặc kiểm tra 100 cổng trên máy chủ Lab xem cổng nào đang mở. Làm bằng tay mất cả ngày, nhưng viết một đoạn script Python 15 dòng thì máy tính làm hộ trong **1 giây**.
* **JavaScript giống như "Bộ điều khiển nội thất trong nhà khách hàng (Trình duyệt)":** Khi bạn tải một trang web về máy, HTML là khung nhà, CSS là sơn tường, còn **JavaScript** là các công tắc giúp trang web tương tác động (bấm nút hiện menu, gửi bình luận không cần tải lại trang). Vì JavaScript chạy trực tiếp *trong trình duyệt của nạn nhân*, nếu kẻ xấu lén chèn được một đoạn mã JS vào trang web (lỗ hổng XSS), đoạn mã đó có thể tự ý đọc thông tin phiên đăng nhập (Cookie) ngay trên máy của bạn!

---

## 3. Bài giảng chi tiết (06 Tiết × 45 phút)

### Tiết 1: Nền tảng Python — Biến, Kiểu dữ liệu, Rẽ nhánh & Vòng lặp
* **00–20 phút | Tại sao Python thống trị An ninh mạng?**
  Cú pháp gọn, dễ đọc, chạy đa nền tảng và sở hữu thư viện chuẩn cực mạnh (`socket`, `hashlib`, `ipaddress`, `json`, `re`, `pathlib`) cùng thư viện `requests` gọi API SIEM/Threat Intelligence.
* **20–45 phút | Cấu trúc cơ bản (theo *Python.org*):**
  * Biến & Kiểu dữ liệu: `str` (chuỗi), `int` (số nguyên), `float`, `bool` (`True/False`), `list` (danh sách `[22, 80, 443]`), `dict` (từ điển `{"ip": "10.0.0.1", "status": "blocked"}`).
  * Rẽ nhánh `if / elif / else` và Vòng lặp `for` / `while` (lưu ý thụt đầu dòng **4 dấu cách** là bắt buộc trong Python).

### Tiết 2: Xử lý Tệp, Biểu thức chính quy (`re`) & Kịch bản Phân tích Log SOC (Server Academy, 2026)
* **00–20 phút | Đọc/Ghi tệp an toàn (`with open(...)`) & Xử lý ngoại lệ (`try/except`):**
  Trong an ninh mạng, script hay gặp lỗi máy chủ đích tắt hoặc tệp không tồn tại; luôn dùng `try ... except` để script không bị sập giữa chừng.
* **20–45 phút | 2 Kịch bản Python phòng thủ kinh điển:**
  1. **Phân tích Log SSH Brute-Force:** Dùng `re` (Regular Expressions) trích xuất địa chỉ IP từ các dòng `"Failed password"`, dùng `collections.Counter` đếm số lần thất bại của từng IP và cảnh báo IP vượt ngưỡng.
  2. **Giám sát Toàn vẹn Tệp (File Integrity Monitoring):** Dùng `hashlib.sha256()` tính dấu vân tay số của các tệp cấu hình quan trọng (như `/etc/passwd`) và đối chiếu với bản gốc để phát hiện thay đổi trái phép.

### Tiết 3: Lập trình Mạng Python với `socket` & `requests` (VoTechWorks & Real Python)
* **00–25 phút | Socket là gì & Mô hình TCP Echo Client–Server:**
  **Socket** là điểm cuối phần mềm cho phép hai tiến trình trao đổi dữ liệu qua mạng (`socket.AF_INET` cho IPv4, `socket.SOCK_STREAM` cho TCP). Phía Server gọi `socket() → bind() → listen() → accept()`, phía Client gọi `connect()`.
* **25–45 phút | Kiểm tra Dịch vụ & Quét cổng an toàn trong Lab:**
  Dùng phương thức `s.connect_ex((ip, port))` kèm `s.settimeout(0.5)`. Phương thức này trả về `0` nếu bắt tay TCP 3 bước thành công (cổng mở) và trả mã lỗi khác `0` nếu đóng mà không văng ngoại lệ. Kết hợp `threading.Thread` (và `threading.Lock`) giúp kiểm tra dải cổng 1–1024 trong vài giây thay vì vài phút. *(Nhấn mạnh: chỉ chạy trên máy ảo Lab thuộc sở hữu của mình!).*

### Tiết 4: Làm quen JavaScript (JS) Căn bản trên Trình duyệt (MDN)
* **00–20 phút | Phân biệt mã chạy Phía Server (Python/PHP) vs Phía Client (JavaScript):**
  Code Python/PHP chạy trên máy chủ và chỉ trả kết quả HTML về; ngược lại, mã JavaScript được tải xuống và **chạy trực tiếp trên trình duyệt của người dùng**.
* **20–45 phút | Cú pháp JS cơ bản (MDN):**
  Khai báo biến (`let`, `const`), hàm (`function`), xử lý sự kiện (`addEventListener`) và hiểu cấu trúc **DOM (Document Object Model)** — cây đối tượng đại diện cho toàn bộ thẻ HTML trên trang web mà JS có thể đọc hoặc sửa đổi tức thời.

### Tiết 5: JavaScript, Cookies & Góc nhìn Bảo mật Web (XSS)
* **00–25 phút | Giao tiếp Bất đồng bộ (`fetch` / AJAX) & Đọc DOM:**
  JavaScript dùng `fetch()` gửi yêu cầu ngầm tới Backend API (lấy dữ liệu JSON) để cập nhật một phần trang web mà không phải tải lại toàn trang.
* **25–45 phút | Hiểu gốc rễ lỗ hổng XSS (Cross-Site Scripting):**
  Nếu một website cho phép người dùng nhập bình luận (ví dụ `<script>alert(1)</script>`) và hiển thị nguyên văn ra HTML mà không lọc/mã hóa ký tự đặc biệt (`<`, `>`), trình duyệt của người xem sẽ hiểu nhầm đó là mã JavaScript hợp lệ của trang web và **tự động thực thi nó**! Đó chính là nguyên nhân JS là ngôn ngữ bắt buộc phải biết khi học Web Pentesting ở Phần 2.

### Tiết 6: Thực hành Kết hợp Python + API & Tổng hợp Tư duy Code
* **00–45 phút | Gọi API bằng Python `requests` & Chuẩn bị Kiểm tra:**
  Viết script Python đọc danh sách IP khả nghi, gửi truy vấn tới API kiểm tra uy tín IP (lưu API key trong biến môi trường chứ không viết cứng vào code!) và xuất kết quả ra tệp `.csv` / `.json`.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Lỗi chết người: "Hardcode API Key / Mật khẩu vào file Python rồi đẩy lên GitHub":**
   Hàng nghìn công ty đã bị lộ hệ thống chỉ vì kỹ sư viết cứng khóa bí mật (`API_KEY = "sk-12345..."`) ngay trong file `.py` hoặc `.js` rồi đẩy lên kho mã nguồn GitHub công khai. Các bot quét tự động của tin tặc quét GitHub liên tục theo từng giây để thu thập các khóa này! Kinh nghiệm bắt buộc: luôn lưu bí mật vào biến môi trường (`os.environ.get("API_KEY")`) hoặc file `.env` nằm trong `.gitignore`.
2. **Đừng tin tưởng vào JS Validation, nhưng cũng đừng xem nhẹ JS khi đi Pentest:**
   Khi kiểm thử ứng dụng Web hiện đại (Single Page Application viết bằng React/Vue/Angular), chuyên gia Web Pentester luôn đọc kỹ các tệp `.js` mà trình duyệt tải về — bởi vì lập trình viên rất hay để lộ danh sách các API ẩn (`/api/admin/export`), logic phân quyền, hoặc thậm chí khóa bí mật ngay trong mã nguồn JavaScript phía Client!
3. **Dùng `threading.Lock` khi viết công cụ quét đa luồng:**
   Khi học viên mới viết công cụ quét cổng Python bằng `threading`, nhiều bạn cho nhiều luồng cùng ghi vào một danh sách `open_ports` dẫn đến xung đột dữ liệu (race condition). Luôn khóa luồng bằng `threading.Lock` hoặc dùng `concurrent.futures.ThreadPoolExecutor`.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng so sánh Python vs JavaScript trong An ninh mạng
| Tiêu chí | Python 3 | JavaScript (JS) |
| :--- | :--- | :--- |
| **Môi trường chạy chính** | Hệ điều hành (Terminal, Server, Tooling) | Trình duyệt Web (Client-side) & Node.js |
| **Vai trò chính trong ANM** | Tự động hóa, phân tích log, viết script mạng (`socket`, `requests`) | Hiểu ứng dụng Web, đọc API ẩn, hiểu bản chất lỗ hổng XSS |
| **Thư viện cốt lõi cần nhớ** | `socket`, `hashlib`, `re`, `json`, `ipaddress`, `requests` | `document` (DOM), `fetch()`, `localStorage` |

### Sơ đồ Luồng Hoạt động của Python Socket Port Checker
```text
[Vòng lặp Port 20..1024] ──► Tạo Socket TCP (AF_INET, SOCK_STREAM)
                                   │  s.settimeout(0.5)
                                   ▼
                         s.connect_ex((IP, Port))
                             ┌─────┴─────┐
                    (Trả về 0)           (Khác 0)
                        ▼                   ▼
                 [Cổng ĐANG MỞ]       [Đóng / Bị lọc]
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong thư viện `socket` của Python, tại sao khi viết công cụ kiểm tra cổng mở trong phòng Lab người ta ưu tiên dùng `s.connect_ex()` thay vì `s.connect()`?
* A. Vì `connect_ex()` tự động phá tường lửa của máy chủ.
* B. Vì `connect_ex()` trả về `0` khi thành công và trả về mã lỗi khi cổng đóng mà không làm chương trình bị dừng đột ngột do ngoại lệ (exception).
* C. Vì `connect_ex()` không cần dùng địa chỉ IP.
* D. Vì `connect_ex()` chỉ chạy trên giao thức UDP.

**Câu 2:** Một chuyên viên SOC muốn kiểm tra xem tệp cấu hình `/etc/passwd` có bị chỉnh sửa trái phép so với bản chuẩn hôm qua hay không. Module chuẩn nào của Python phù hợp nhất để tạo mã vân tay kiểm tra toàn vẹn tệp?
* A. `random`
* B. `hashlib` (ví dụ `hashlib.sha256()`)
* C. `turtle`
* D. `math`

**Câu 3:** Trong phát triển phần mềm an toàn, đâu là cách đúng nhất để lưu trữ **API Key** cho một script Python thay vì viết thẳng vào trong file `.py`?
* A. Viết vào phần ghi chú (comment) ở đầu file `.py`.
* B. Lưu trong biến môi trường hệ thống (`os.environ.get()`) hoặc tệp `.env` được loại trừ khỏi Git.
* C. Đặt tên biến là `secret_key_do_not_read` trong file `.py`.
* D. Lưu trong tệp JavaScript gửi xuống trình duyệt người dùng.

**Câu 4:** Tại sao kiến thức về **JavaScript** và **DOM** lại quan trọng trực tiếp đối với người học Bảo mật Web?
* A. Vì JavaScript giúp thay thế hoàn toàn hệ điều hành Linux.
* B. Vì JS chạy trực tiếp trong trình duyệt của người dùng; hiểu DOM giúp nắm bản chất cách lỗ hổng XSS thực thi mã độc trên trình duyệt và cách đọc các API ẩn từ Frontend.
* C. Vì JS chỉ dùng để cấu hình địa chỉ IP cho Router.
* D. Vì JS có thể truy cập trực tiếp vào Ring 0 của CPU.

**Câu 5:** Trong kịch bản Python phân tích log đăng nhập SSH thất bại, module chuẩn nào giúp trích xuất chính xác địa chỉ IP từ chuỗi văn bản tự do và đếm số lần xuất hiện?
* A. `re` (Regular Expressions) và `collections.Counter`
* B. `socket` và `threading`
* C. `tkinter` và `csv`
* D. `time` và `sys`

### Đáp án & Giải thích
1. **B** — `connect_ex()` trả về integer error indicator thay vì ném ngoại lệ `OSError`, giúp vòng lặp quét cổng chạy mượt mà.
2. **B** — `hashlib` cung cấp các hàm băm một chiều như SHA-256; chỉ cần 1 bit của file thay đổi, mã băm sẽ thay đổi hoàn toàn.
3. **B** — Tuyệt đối không hardcode khóa bí mật trong mã nguồn để tránh lộ khi đồng bộ lên Git.
4. **B** — Hiểu JS và DOM là nền tảng để phân tích ứng dụng Web hiện đại và phòng chống/kiểm thử XSS.
5. **A** — `re` dùng để bắt mẫu IPv4 trong dòng log và `Counter` dùng để thống kê tần suất xuất hiện.

---

## 7. Hướng dẫn Thực hành / Lab (Viết Script Python Kiểm tra Log & Cổng Nội bộ)

### Bước 1: Viết script Python phân tích Log SSH Brute-Force
Tạo tệp `analyze_log.py` trong máy ảo Linux (dùng lại tệp `fake_auth.log` ở Môn 2 hoặc tự tạo) và chạy thử:
```python
import re
from collections import Counter

log_lines = [
    "Failed password for root from 192.168.56.50 port 4412",
    "Failed password for root from 192.168.56.50 port 4415",
    "Accepted password for student from 192.168.56.10 port 5120",
    "Failed password for admin from 192.168.56.50 port 4420",
]

ip_pattern = re.compile(r"from (\d+\.\d+\.\d+\.\d+)")
failed_ips = []

for line in log_lines:
    if "Failed password" in line:
        match = ip_pattern.search(line)
        if match:
            failed_ips.append(match.group(1))

for ip, count in Counter(failed_ips).items():
    print(f"Cảnh báo: IP {ip} đăng nhập thất bại {count} lần")
```
Chạy lệnh: `python3 analyze_log.py`.

### Bước 2: Viết script Python kiểm tra cổng đang mở trên chính máy localhost (`127.0.0.1`)
```python
import socket

target = "127.0.0.1"
for port in [22, 80, 443, 8000]:
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(0.5)
    if s.connect_ex((target, port)) == 0:
        print(f"[+] Port {port} đang MỞ trên {target}")
    else:
        print(f"[-] Port {port} đang ĐÓNG")
    s.close()
```

### Bước 3: Kết quả mong đợi
* Script 1 in ra: `Cảnh báo: IP 192.168.56.50 đăng nhập thất bại 3 lần`.
* Script 2 báo `[+] Port 8000 đang MỞ` (nếu bạn đang bật `http.server` ở bài trước) hoặc báo ĐÓNG nếu đã tắt.

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Quên gọi `s.close()` trong vòng lặp quét nhiều cổng hoặc quên `s.settimeout(0.5)`.
* **Hậu quả & Cách sửa:** Quên `settimeout` khiến mỗi cổng bị lọc phải chờ tới hàng chục giây mới chạy tiếp; quên `s.close()` làm cạn kiệt số lượng file descriptor của hệ điều hành khi quét hàng nghìn cổng. Hãy luôn dùng `with socket.socket(...) as s:` hoặc đóng `s.close()` sau mỗi lần kiểm tra.
