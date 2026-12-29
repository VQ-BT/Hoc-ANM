# Môn 5 — Bài 3: Phân biệt Authentication & Authorization; Hai góc nhìn Tấn công và Phòng thủ (03 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 03 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 27/03/2027 – 29/03/2027  
> **Tài liệu tham khảo chính:** *Authentication và Authorization trong bảo mật Web*, *OWASP Top 10:2025 Explained (YUPL)*, *Lộ Trình Học An Ninh Mạng*, *CyberSkills: Case Studies (2026)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **03 tiết học** của Bài 3, học viên sẽ làm được các công việc cụ thể sau:
1. **Phân biệt chính xác hai khái niệm hay bị nhầm lẫn nhất trong bảo mật:** **Authentication (Xác thực — AuthN)** và **Authorization (Phân quyền — AuthZ)**.
2. **Hiểu các phương pháp Xác thực hiện đại** (Mật khẩu, MFA, Session Cookie, JWT) và cách thiết kế **Phân quyền theo Vai trò (RBAC)** kết hợp nguyên tắc Tối thiểu Đặc quyền.
3. **Nhận diện được hai nhóm lỗ hổng kinh điển** liên quan trực tiếp đến AuthN/AuthZ (đặc biệt là **Broken Access Control — A01:2025** và **IDOR**).
4. **Hình thành tư duy song hành Hai góc nhìn:** **Tấn công (Red Team / Pentester)** và **Phòng thủ (Blue Team / SOC)** để sẵn sàng bước vào Phần 2 Thực chiến.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng bạn đi **lên máy bay tại sân bay**:

* **Authentication (Xác thực — "Bạn là ai?"):** Tại quầy an ninh, nhân viên kiểm tra **Căn cước công dân / Hộ chiếu** và quét khuôn mặt của bạn. Bước này chỉ trả lời đúng một câu hỏi: *Bạn có đúng là ông Nguyễn Văn A không?* (Nếu sai → HTTP `401 Unauthorized`).
* **Authorization (Phân quyền — "Bạn được phép làm gì?"):** Sau khi đã xác thực đúng bạn là Nguyễn Văn A rồi, bạn cầm **Vé lên máy bay (Boarding Pass)** đi tới các cửa:
  * Vé của bạn ghi ghế `24B` (hạng Phổ thông): Bạn **được phép** vào khoang Phổ thông, nhưng **bị cấm** bước vào khoang Thương gia hay buồng lái phi công!
  * Nếu nhân viên cửa buồng lái quên kiểm tra vé mà chỉ nhìn thấy bạn đã qua cửa an ninh (đã *Authentication*) nên cho bạn vào lái máy bay luôn — đó chính là lỗi **Broken Access Control / Thiếu Authorization** (HTTP `403 Forbidden` bị bỏ quên)!
* **Hai góc nhìn Tấn công vs Phòng thủ:**
  * **Góc nhìn Tấn công (Red Team):** Người kiểm thử nhìn vào cánh cửa và tự hỏi: *"Nếu tôi giữ nguyên vé hạng Phổ thông của mình, nhưng sửa số ghế trên Request từ `24B` thành `1A`, nhân viên có phát hiện ra không?"* (Đây chính là lỗi **IDOR**!).
  * **Góc nhìn Phòng thủ (Blue Team):** Người bảo vệ tự hỏi: *"Mọi cửa phòng đều phải kiểm tra đối chiếu mã vé với danh sách chủ sở hữu trong hệ thống gốc trên Server, và hễ ai thử mở cửa buồng lái trái phép 3 lần là chuông báo động SOC phải reo ngay!"*

---

## 3. Bài giảng chi tiết (03 Tiết × 45 phút)

### Tiết 1: Phân biệt Xác thực (Authentication) & Phân quyền (Authorization)
* **00–25 phút | Authentication (AuthN — Xác minh danh tính):**
  Quá trình hệ thống kiểm tra bằng chứng chứng minh người dùng đúng là đối tượng họ khai báo, dựa trên **3 yếu tố xác thực**:
  1. *Thứ bạn biết (Something you know):* Mật khẩu, mã PIN.
  2. *Thứ bạn có (Something you have):* Điện thoại nhận OTP/Authenticator App, khóa vật lý FIDO2/YubiKey.
  3. *Thứ thuộc về bạn (Something you are):* Vân tay, khuôn mặt (sinh trắc học).
  *Kết hợp từ 2 nhóm yếu tố khác nhau trở lên gọi là **MFA (Xác thực đa yếu tố)** — tuyến phòng thủ hiệu quả nhất chống đánh cắp mật khẩu.*
* **25–45 phút | Authorization (AuthZ — Kiểm soát quyền hạn):**
  Luôn diễn ra **SAU** Authentication. Hệ thống đối chiếu danh tính đã xác thực với chính sách quyền hạn (**RBAC — Role-Based Access Control** như `Student`, `Teacher`, `Admin`) và quyền sở hữu dữ liệu (*Ownership Check*) trước khi cho phép đọc/sửa/xóa tài nguyên.
  * *Mã lỗi tương ứng:* Thất bại AuthN → **`401 Unauthorized`**; Thất bại AuthZ → **`403 Forbidden`**.

### Tiết 2: Các Lỗi Phổ biến về AuthN & AuthZ (Chuẩn OWASP Top 10:2025)
* **00–25 phút | Nhóm A01:2025 — Broken Access Control (Đứng Top 1 Nguy hiểm Nhất):**
  Xảy ra khi ứng dụng cho phép người dùng thao tác vượt ra ngoài quyền hạn được cấp:
  * **Leo thang đặc quyền Dọc (Vertical):** Tài khoản thường (`user`) gọi được API quản trị (`/api/admin/deleteUser`) chỉ vì giao diện ẩn nút bấm nhưng Server không kiểm tra quyền.
  * **Leo thang đặc quyền Ngang (Horizontal / IDOR — Insecure Direct Object Reference):** Người dùng A đăng nhập hợp lệ, đổi tham số `?order_id=1001` thành `?order_id=1002` trên URL/API và xem được hóa đơn của người dùng B vì Backend quên kiểm tra xem `order_id=1002` có thuộc về A không!
* **25–45 phút | Nhóm A07:2025 — Authentication Failures:**
  Cho phép dò mật khẩu vô hạn (thiếu Rate Limiting / khóa tài khoản), mật khẩu yếu, thiếu MFA cho tài khoản quản trị, hoặc không hủy phiên đăng nhập (Session) sau khi người dùng bấm Đăng xuất.

### Tiết 3: Hai Góc nhìn Đối lập — Tấn công (Red) & Phòng thủ (Blue) + Tổng kết Phần 1
* **00–25 phút | Tư duy Song hành Red Team vs Blue Team:**
  Một kỹ sư An ninh mạng giỏi phải nhìn được cả hai mặt của đồng xu:
  * **Tư duy Tấn công (Offensive / Red):** Tìm đường đi ít được bảo vệ nhất (chỗ kiểm tra đầu vào bị bỏ sót, cổng mở thừa, cấu hình mặc định, giả định sai của lập trình viên).
  * **Tư duy Phòng thủ (Defensive / Blue):** Xây dựng **Phòng thủ theo chiều sâu (Defense in Depth)** — nhiều lớp bảo vệ xếp chồng lên nhau (Mạng/Firewall → Hệ điều hành/Hardening → Ứng dụng/AuthZ → Mã hóa/Tam giác CIA → Giám sát Log/SOC). Nếu 1 lớp bị xuyên thủng, lớp sau vẫn chặn lại được.
* **25–45 phút | Tổng kết 5 Môn Phần 1 (Kiến thức Nền tảng):**
  Hệ thống hóa chuỗi kết nối xuyên suốt: *Phần cứng & VM (Môn 1) → HĐH Windows/Linux (Môn 2) → Code Python/JS & SQL (Môn 3) → Mạng IP/OSI/Firewall (Môn 4) → Web HTTP/CIA/AuthN-AuthZ (Môn 5)* — sẵn sàng bước vào **Phần 2 Thực chiến** (Active Directory, Nmap, Burp Suite, OWASP Top 10:2025, Wazuh SOC & DFIR)!

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **"Danh tính là Chu vi Bảo mật Mới (Identity is the New Perimeter)" (CyberSkills, 2026):**
   Trước đây doanh nghiệp chỉ dựng tường lửa bao quanh văn phòng. Ngày nay nhân viên dùng Cloud và làm việc từ xa khắp nơi, nên **tài khoản và hệ thống xác thực/phân quyền (AuthN/AuthZ)** mới là chiến tuyến số 1. Hàng loạt vụ tấn công lớn (như Colonial Pipeline, Target, hay các chiến dịch đánh cắp phiên đăng nhập năm 2025) đều bắt đầu từ **thông tin đăng nhập hợp lệ bị đánh cắp thiếu MFA**, chứ không phải phá tường lửa vật lý.
2. **Tại sao lỗi IDOR là "mỏ vàng" của các Bug Bounty Hunter?**
   Những công cụ quét lỗ hổng tự động rất giỏi tìm lỗi cú pháp, nhưng **rất kém trong việc phát hiện lỗi phân quyền logic như IDOR**. Bởi vì về mặt kỹ thuật, Request `GET /api/invoice?id=1002` hoàn toàn hợp lệ, trả về mã `200 OK` bình thường — máy quét không biết được rằng `1002` là hóa đơn của người khác! Chỉ con người hiểu rõ AuthZ mới phát hiện được lỗ hổng này.
3. **Lưu ý về MFA Fatigue (Tấn công làm phiền MFA):**
   Nhiều người nghĩ bật MFA gửi thông báo "Approve/Deny" về điện thoại là xong. Thực tế các nhóm tin tặc (như Scattered Spider) hay dùng chiêu gửi liên tục hàng chục thông báo MFA lúc nửa đêm để nạn nhân bực mình bấm nhầm "Approve". Chuyên gia khuyến cáo dùng **Number Matching** (nhập đúng con số hiện trên màn hình) hoặc **Passkey / FIDO2**.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng So sánh Authentication vs Authorization
| Tiêu chí | Authentication (AuthN — Xác thực) | Authorization (AuthZ — Phân quyền) |
| :--- | :--- | :--- |
| **Câu hỏi cốt lõi** | **Bạn là ai?** | **Bạn được phép làm gì?** |
| **Thứ tự thực hiện** | Bước 1 (Trước) | Bước 2 (Sau khi đã xác thực) |
| **Cơ chế điển hình** | Mật khẩu, MFA/OTP, Passkey, Biometrics | RBAC, ACL, Kiểm tra quyền sở hữu (Ownership) |
| **Mã HTTP khi thất bại** | `401 Unauthorized` | `403 Forbidden` |
| **Lỗ hổng đặc trưng** | Brute-force mật khẩu, thiếu MFA | Broken Access Control (**OWASP A01:2025**), **IDOR** |

### Sơ đồ Luồng Kiểm tra AuthN → AuthZ trên Server
```text
[Client gửi Request kèm Cookie/Token]
        │
        ▼
[1. Authentication] (Bạn là ai? Token có hợp lệ không?)
   ├──(Sai/Thiếu)──► Trả về HTTP 401 Unauthorized
   └──(Đúng: User A)
        │
        ▼
[2. Authorization] (User A có quyền Admin hoặc có sở hữu dữ liệu #1002 không?)
   ├──(Không đủ quyền)──► Trả về HTTP 403 Forbidden (+ Ghi Log cảnh báo SOC!)
   └──(Hợp lệ)──────────► Trả về HTTP 200 OK + Dữ liệu
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Sự khác biệt cốt lõi giữa **Authentication** và **Authorization** là gì?
* A. Authentication kiểm tra bạn được phép làm gì, còn Authorization kiểm tra bạn là ai.
* B. Authentication xác minh danh tính (*bạn là ai*), còn Authorization kiểm tra quyền hạn (*bạn được phép làm gì*) sau khi đã xác minh danh tính.
* C. Cả hai thuật ngữ hoàn toàn giống nhau.
* D. Authentication chỉ dùng cho máy chủ Linux, còn Authorization chỉ dùng cho Windows.

**Câu 2:** Một sinh viên đăng nhập hợp lệ vào cổng thông tin đào tạo bằng tài khoản của mình. Khi xem bảng điểm, URL hiển thị `/grades?student_id=105`. Sinh viên này thử sửa số `105` thành `106` và xem được toàn bộ bảng điểm của bạn khác. Đây là lỗ hổng gì?
* A. Tấn công DDoS.
* B. Lỗi thiếu kiểm tra phân quyền sở hữu dữ liệu (**IDOR / Broken Access Control — OWASP A01:2025**).
* C. Lỗi thiếu cáp mạng.
* D. Lỗi mã hóa AES-256.

**Câu 3:** Trong xác thực đa yếu tố (**MFA**), việc kết hợp **Mật khẩu** và **Mã 6 số từ ứng dụng Authenticator trên điện thoại** là kết hợp của hai nhóm yếu tố nào?
* A. Thứ bạn biết (Knowledge) + Thứ bạn có (Possession)
* B. Thứ bạn có (Possession) + Sinh trắc học (Inherence)
* C. Hai thứ bạn đều biết (Knowledge + Knowledge)
* D. Hai thứ thuộc về phần cứng Server

**Câu 4:** Vì sao nhóm tin tặc vẫn có thể vượt qua được lớp bảo mật MFA dạng bấm nút xác nhận đơn giản (Push Notification) và chuyên gia khuyến cáo chuyển sang **Passkey / FIDO2** hoặc **Number Matching**?
* A. Vì Push Notification dễ bị khai thác qua chiêu gửi thông báo liên tục khiến người dùng mệt mỏi bấm nhầm chấp thuận (**MFA Fatigue**).
* B. Vì Push Notification không chạy trên Internet.
* C. Vì Passkey không cần mật mã học.
* D. Vì MFA làm hỏng bộ nhớ RAM.

**Câu 5:** Trong tư duy **Phòng thủ theo chiều sâu (Defense in Depth)**, việc kết hợp cả hai góc nhìn **Tấn công** và **Phòng thủ** giúp ích gì cho người học An ninh mạng?
* A. Chỉ cần học tấn công để đi phá hoại hệ thống khác.
* B. Hiểu cách kẻ xấu tìm điểm yếu để thiết kế nhiều lớp bảo vệ chồng lên nhau, bịt lỗ hổng trước khi bị khai thác và biết cách phát hiện dấu vết trong Log.
* C. Không cần học mạng máy tính và hệ điều hành nữa.
* D. Tự động miễn nhiễm với mọi loại virus.

### Đáp án & Giải thích
1. **B** — AuthN (Xác thực danh tính) luôn đi trước AuthZ (Kiểm tra quyền hạn thực hiện hành động).
2. **B** — Server kiểm tra người dùng đã đăng nhập (AuthN) nhưng quên kiểm tra xem tài khoản đang đăng nhập có đúng là chủ sở hữu của `student_id=106` hay không (AuthZ / IDOR).
3. **A** — Mật khẩu là *thứ bạn biết*, điện thoại cài app tạo mã là *thứ bạn có*.
4. **A** — Chiêu MFA Fatigue (MFA Bombing) đánh vào tâm lý mệt mỏi của người dùng; Number Matching và FIDO2 chống lại hiệu quả kỹ thuật này.
5. **B** — Hiểu cả hai phía Red & Blue giúp xây dựng hệ thống phòng thủ thực chất thay vì đối phó hình thức.

---

## 7. Hướng dẫn Thực hành / Lab (Kiểm tra Code Phân quyền AuthN vs AuthZ bằng Python)

### Bước 1: Chạy kịch bản mô phỏng lỗi IDOR và cách vá chuẩn xác trên Backend
Tạo tệp `lab_authz.py` và chạy thử bằng `python3 lab_authz.py`:
```python
# Giả lập Database đơn hàng trên Server
orders_db = {
    101: {"owner": "sv_an", "item": "Sach An Ninh Mang"},
    102: {"owner": "sv_binh", "item": "USB Security Key"},
}

def get_order_insecure(current_user, order_id):
    # LỖI IDOR: Chỉ kiểm tra đã đăng nhập (AuthN), quên kiểm tra chủ sở hữu (AuthZ)!
    return (200, orders_db.get(order_id))

def get_order_secure(current_user, order_id):
    order = orders_db.get(order_id)
    if not order:
        return (404, "Not Found")
    # SỬA LỖI CHUẨN: Kiểm tra quyền sở hữu (Authorization)
    if order["owner"] != current_user:
        return (403, "Forbidden: Ban khong co quyen xem don hang nay!")
    return (200, order)

print("1. Code LỖI (sv_an xem don 102):", get_order_insecure("sv_an", 102))
print("2. Code AN TOÀN (sv_an xem don 102):", get_order_secure("sv_an", 102))
print("3. Code AN TOÀN (sv_an xem don 101):", get_order_secure("sv_an", 101))
```

### Bước 2: Kết quả mong đợi
* Dòng 1 trả về mã `200` kèm dữ liệu đơn hàng của `sv_binh` (lộ dữ liệu do lỗi IDOR!).
* Dòng 2 trả về mã `403` (`Forbidden`) — chặn đứng hành vi xem trộm đơn hàng người khác.
* Dòng 3 trả về mã `200` — cho phép `sv_an` xem đúng đơn hàng của mình.

### Bước 3: Lỗi người mới hay gặp
* **Lỗi:** Cho rằng chỉ cần ẩn đường dẫn `/admin` trên giao diện HTML/JavaScript hoặc đổi `order_id` thành một số khó đoán chút là an toàn.
* **Cách khắc phục:** Luôn nhớ nguyên tắc *"Never trust the client"* — mọi API ở Backend **bắt buộc** phải kiểm tra lại `Authorization` (quyền vai trò & quyền sở hữu dữ liệu) từ thông tin phiên đã xác thực trên Server trước khi trả dữ liệu!
