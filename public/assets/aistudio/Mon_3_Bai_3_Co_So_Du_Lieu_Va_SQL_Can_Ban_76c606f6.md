# Môn 3 — Bài 3: Cơ sở Dữ liệu & SQL Căn bản (04 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 04 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 18/02/2027 – 22/02/2027  
> **Tài liệu tham khảo chính:** *SQLBolt: Học SQL căn bản*, *OWASP Top 10:2025 Explained (YUPL)*, *MDN: What is a web server?*, *Sơ đồ lộ trình học An Ninh Mạng*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **04 tiết học** của Bài 3, học viên sẽ làm được các công việc cụ thể sau:
1. **Hiểu rõ cấu trúc Cơ sở dữ liệu Quan hệ (Relational Database):** Bảng (Table), Hàng (Row/Record), Cột (Column/Field), Khóa chính (Primary Key) và Khóa ngoại (Foreign Key).
2. **Viết thành thạo các câu truy vấn SQL cốt lõi** (`SELECT`, `FROM`, `WHERE`, `ORDER BY`, `LIMIT`, `JOIN`, `INSERT`, `UPDATE`, `DELETE`) trên nền tảng **SQLBolt**.
3. **Giải thích được bản chất lỗ hổng SQL Injection (SQLi)** — hiểu vì sao việc nối chuỗi đầu vào người dùng trực tiếp vào câu SQL lại cho phép kẻ tấn công đọc hoặc sửa toàn bộ cơ sở dữ liệu.
4. **Áp dụng đúng phương pháp phòng chống SQL Injection chuẩn công nghiệp** bằng **Parameterized Queries / Prepared Statements** và nguyên tắc tối thiểu đặc quyền cho tài khoản Database.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng **Cơ sở dữ liệu (Database)** giống như **tủ hồ sơ khổng lồ của một trường đại học**, còn **SQL** là **ngôn ngữ bạn dùng để nói chuyện với cô thủ thư** phụ trách tủ hồ sơ đó:

* **Bảng (Table), Cột (Column) & Hàng (Row):** Trong tủ có ngăn kéo tên `SinhVien` (Table). Mỗi tờ hồ sơ là 1 **Hàng** (thông tin của riêng bạn An), trên tờ giấy có các ô **Cột** cố định như `MaSV`, `HoTen`, `DiemTB`.
* **Câu lệnh SQL:** Bạn nói với cô thủ thư: *"Lấy cho em (`SELECT`) cột Họ Tên (`HoTen`) từ ngăn kéo `SinhVien` (`FROM`) với điều kiện Điểm TB trên 8 (`WHERE DiemTB > 8`)"*. Cô thủ thư hiểu ngay và trả về danh sách.
* **Vậy lỗi SQL Injection (SQLi) xảy ra thế nào?**
  Hãy tưởng tượng cô thủ thư hơi "ngây thơ": cô ấy có một tờ giấy ghi sẵn câu lệnh:
  `Tìm sinh viên có tên là: [Ô TRỐNG ĐỂ BẠN ĐIỀN]`.
  Bình thường bạn điền chữ `An`. Nhưng một người tinh quái lại điền vào ô trống câu: `An' HOẶC 1=1 --` (kèm ký hiệu bình luận xóa phần đuôi). Cô thủ thư đọc ghép thành một câu hoàn chỉnh mới: *"Tìm sinh viên tên An, HOẶC bất kỳ ai miễn là 1=1 (luôn đúng!)"*. Thế là cô thủ thư bê **toàn bộ hồ sơ của cả trường** đưa ra ngoài! Đó chính là lý do phải học SQL trước khi học bảo mật Web.

---

## 3. Bài giảng chi tiết (04 Tiết × 45 phút)

### Tiết 1: Cơ sở Dữ liệu Quan hệ & Câu lệnh Truy vấn `SELECT – FROM – WHERE`
* **00–20 phút | Tại sao phải lưu bằng Database thay vì file Excel/Text?**
  Khi hệ thống có hàng triệu người dùng truy cập cùng lúc, Database (MySQL, PostgreSQL, SQLite, Microsoft SQL Server) đảm bảo tốc độ tìm kiếm tính bằng mili-giây, toàn vẹn dữ liệu, hỗ trợ giao dịch đồng thời và phân quyền truy cập chặt chẽ.
* **20–45 phút | Cấu trúc Bảng & Bộ ba `SELECT`, `FROM`, `WHERE`:**
  * `SELECT * FROM users;` (Lấy toàn bộ cột của bảng `users`).
  * `SELECT username, email FROM users WHERE role = 'student';` (Lọc đúng cột và đúng điều kiện).
  * Kết hợp điều kiện: `AND`, `OR`, `IN`, `LIKE '%admin%'`, sắp xếp `ORDER BY`, giới hạn dòng `LIMIT 10`.

### Tiết 2: Liên kết nhiều Bảng (`JOIN`), Thống kê & Thao tác Dữ liệu (`INSERT / UPDATE / DELETE`)
* **00–25 phút | Khóa chính (Primary Key), Khóa ngoại (Foreign Key) & `JOIN`:**
  Để tránh lặp dữ liệu, thông tin được tách ra nhiều bảng (ví dụ bảng `users` và bảng `orders`) nối với nhau qua `user_id`. Dùng `INNER JOIN` hoặc `LEFT JOIN` để ghép dữ liệu hai bảng khi truy vấn.
* **25–45 phút | Thao tác thêm, sửa, xóa dữ liệu (CRUD):**
  * `INSERT INTO users (username, role) VALUES ('nam', 'student');`
  * `UPDATE users SET role = 'admin' WHERE id = 5;` *(Cảnh báo: quên mệnh đề `WHERE` sẽ sửa toàn bộ bảng!)*
  * `DELETE FROM logs WHERE created_at < '2026-01-01';`

### Tiết 3: Hiểu Bản chất Lỗ hổng SQL Injection (OWASP A05:2025)
* **00–20 phút | Nguyên nhân gốc rễ (Mixing Code and Data):**
  Theo chuẩn **OWASP Top 10:2025 (nhóm A05:2025 — Injection)**, lỗi xảy ra khi lập trình viên **nối chuỗi (string concatenation)** dữ liệu chưa kiểm chứng của người dùng trực tiếp vào câu lệnh SQL:
  ```python
  # CODE NGUY HIỂM (Dễ bị SQL Injection):
  query = "SELECT * FROM users WHERE username = '" + user_input + "' AND password = '" + pwd + "'"
  ```
  Trình thông dịch SQL không thể phân biệt đâu là *lệnh SQL gốc của lập trình viên* và đâu là *dữ liệu do người dùng nhập*, nên nó thực thi luôn các từ khóa SQL (`OR`, `UNION`, `--`) nằm trong `user_input`.
* **20–45 phút | Hậu quả thực tế & Mở rộng sang NoSQL Injection:**
  * Hậu quả: Vượt qua màn hình đăng nhập không cần mật khẩu, trích xuất toàn bộ bảng dữ liệu mật (nhờ `UNION SELECT`), sửa/xóa dữ liệu, thậm chí chạy lệnh hệ điều hành trên một số cấu hình Database cũ.
  * Tương tự với cơ sở dữ liệu phi quan hệ (**NoSQL** như MongoDB): nếu không kiểm tra kiểu dữ liệu đầu vào (ví dụ cho phép truyền object JSON `{ "$ne": "" }`), ứng dụng cũng bị vượt xác thực tương tự.

### Tiết 4: Cách Phòng chống SQL Injection Chuẩn Công nghiệp & Luyện tập SQLBolt
* **00–25 phút | Giải pháp Triệt để: Parameterized Queries (Prepared Statements):**
  Thay vì nối chuỗi, lập trình viên gửi **khung câu lệnh SQL có dấu giữ chỗ (`?` hoặc `%s`)** trước để Database biên dịch cấu trúc lệnh, sau đó mới truyền dữ liệu người dùng vào riêng biệt như một tham số thuần túy:
  ```python
  # CODE AN TOÀN (Parameterized Query trong Python SQLite/MySQL):
  cursor.execute("SELECT * FROM users WHERE username = ? AND password = ?", (user_input, pwd))
  ```
  Với cách này, dù người dùng nhập ký tự đặc biệt nào, Database cũng chỉ coi đó là **văn bản thuần túy**, tuyệt đối không bao giờ thực thi như lệnh SQL!
* **25–45 phút | Phòng thủ theo chiều sâu cho Database:**
  1. Áp dụng nguyên tắc tối thiểu đặc quyền: Tài khoản kết nối DB của ứng dụng web chỉ được cấp quyền trên đúng Database của ứng dụng đó (tuyệt đối không chạy bằng tài khoản `root`/`sa`).
  2. Không lưu mật khẩu dạng chữ rõ trong DB — phải băm bằng thuật toán chuyên dụng (**Argon2** hoặc **bcrypt**).
  3. Hoàn thành các bài tập tương tác từ Bài 1 đến Bài 12 trên `sqlbolt.com`.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Tại sao lỗi SQL Injection vẫn sống dai dẳng suốt hơn 20 năm qua?**
   Dù cách sửa bằng *Prepared Statements* đã quá rõ ràng, OWASP Top 10:2025 vẫn xếp Injection vào nhóm rủi ro phổ biến. Lý do thực tế các chuyên gia hay gặp là: (1) dùng thư viện ORM (như Hibernate, Django ORM) nhưng ở các tính năng báo cáo/tìm kiếm phức tạp lại viết câu "Raw SQL" nối chuỗi cho nhanh; (2) những vị trí ORM không tự tham số hóa được như tên cột trong `ORDER BY` hoặc tên bảng động.
2. **Đừng bao giờ tự viết hàm "lọc từ khóa" kiểu danh sách đen (Blacklist) để chống SQLi:**
   Rất nhiều lập trình viên mới tự viết code kiểu `input.replace("SELECT", "")` để chống SQL Injection. Kinh nghiệm của Red Team là cách này gần như luôn bị vượt mặt dễ dàng (ví dụ viết `SeLeCt`, `SELSELECTECT`, hoặc dùng mã hóa Hex/comment `/**/`). Chỉ có **Parameterized Queries** mới giải quyết tận gốc vấn đề.
3. **Thảm họa chạy ứng dụng Web bằng tài khoản `sa` / `root` của Database:**
   Nếu một trang web bị lỗi SQLi mà kết nối DB dùng tài khoản quản trị tối cao (`sa` trên MSSQL hoặc `root` trên MySQL), kẻ tấn công không chỉ đọc trộm dữ liệu của trang web đó mà còn có thể đọc các Database khác trên cùng máy chủ, hoặc gọi hàm hệ thống ghi shell ra ổ cứng.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Sơ đồ So sánh Nối chuỗi (Nguy hiểm) vs Parameterized Query (An toàn)
```text
[Cách NGUY HIỂM: Nối chuỗi]
"SELECT ... WHERE user = '" + user_input + "'"
   ──► Trình thông dịch SQL trộn lẫn LỆNH + DỮ LIỆU ──► Thực thi mã độc SQLi!

[Cách AN TOÀN: Parameterized Query]
Bước 1: Gửi khung lệnh trước: "SELECT ... WHERE user = ?"  (Biên dịch cố định cấu trúc)
Bước 2: Truyền giá trị riêng: (user_input,)               (Chỉ coi là dữ liệu thuần túy)
   ──► Vô hiệu hóa 100% SQL Injection tại vị trí tham số!
```

### Bảng các Câu lệnh SQL Cốt lõi
| Lệnh SQL | Chức năng | Lưu ý Bảo mật |
| :--- | :--- | :--- |
| `SELECT ... FROM ... WHERE` | Truy vấn, lọc dữ liệu | Luôn dùng Parameterized Query cho giá trị trong `WHERE` |
| `INSERT INTO ... VALUES` | Thêm bản ghi mới | Kiểm tra kiểu dữ liệu & độ dài trước khi lưu |
| `UPDATE ... SET ... WHERE` | Cập nhật dữ liệu | Bắt buộc có `WHERE`, kiểm tra quyền sở hữu (chống IDOR) |
| `DELETE FROM ... WHERE` | Xóa dữ liệu | Cần phân quyền chặt, ghi nhật ký kiểm toán (Audit log) |

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong Cơ sở dữ liệu Quan hệ, vai trò của **Khóa chính (Primary Key)** là gì?
* A. Lưu mật khẩu quản trị viên.
* B. Định danh duy nhất cho mỗi hàng (bản ghi) trong một bảng, không được trùng lặp hoặc để trống.
* C. Dùng để mã hóa toàn bộ bảng.
* D. Tự động xóa dữ liệu cũ mỗi ngày.

**Câu 2:** Nguyên nhân kỹ thuật gốc rễ gây ra lỗ hổng **SQL Injection** là gì?
* A. Do ổ cứng máy chủ bị đầy.
* B. Do ứng dụng nối trực tiếp dữ liệu đầu vào chưa tin cậy của người dùng vào chuỗi câu lệnh SQL, khiến trình thông dịch hiểu nhầm dữ liệu là mã lệnh thực thi.
* C. Do người dùng sử dụng trình duyệt cũ.
* D. Do tốc độ mạng quá chậm.

**Câu 3:** Giải pháp nào sau đây là **triệt để và chuẩn xác nhất** để phòng chống SQL Injection trong mã nguồn ứng dụng?
* A. Ẩn thông báo lỗi SQL trên giao diện nhưng vẫn nối chuỗi bình thường.
* B. Tự viết hàm xóa các chữ `SELECT`, `UNION` khỏi chuỗi nhập vào.
* C. Sử dụng **Parameterized Queries (Prepared Statements)** để tách biệt hoàn toàn cấu trúc lệnh SQL và dữ liệu tham số.
* D. Đổi tên bảng `users` thành `nguoidung`.

**Câu 4:** Thuật toán nào được **OWASP Top 10:2025** khuyến nghị dùng để băm mật khẩu người dùng trước khi lưu vào bảng Database?
* A. Base64
* B. MD5 hoặc SHA-1
* C. Argon2 hoặc bcrypt
* D. Lưu thẳng mật khẩu dạng chữ rõ để dễ hỗ trợ khi quên mật khẩu

**Câu 5:** Tại sao không nên cấp quyền quản trị tối cao (`root` / `sa`) cho tài khoản Database mà ứng dụng Web sử dụng hằng ngày?
* A. Vì tài khoản `root` chạy chậm hơn tài khoản thường.
* B. Vì nếu ứng dụng Web có lỗ hổng SQLi, kẻ tấn công sẽ thừa hưởng toàn quyền đọc/xóa mọi cơ sở dữ liệu khác trên máy chủ.
* C. Vì tài khoản `root` không chạy được câu lệnh `SELECT`.
* D. Vì Database không cho phép ứng dụng Web dùng quyền `root`.

### Đáp án & Giải thích
1. **B** — Khóa chính (ví dụ `id`) đảm bảo mỗi bản ghi phân biệt rạch ròi với các bản ghi khác.
2. **B** — Bản chất mọi lỗ hổng Injection là trộn lẫn giữa mã lệnh điều khiển và dữ liệu người dùng.
3. **C** — Prepared Statements khóa cứng cấu trúc câu lệnh SQL trước khi nhận tham số, loại bỏ khả năng chèn thêm từ khóa SQL.
4. **C** — Argon2 và bcrypt là hàm băm mật khẩu chuyên dụng có cơ chế salt và làm chậm quá trình dò mật khẩu ngoại tuyến.
5. **B** — Nguyên tắc tối thiểu đặc quyền giúp khoanh vùng thiệt hại ngay cả khi lớp ứng dụng bị khai thác.

---

## 7. Hướng dẫn Thực hành / Lab (Thực hành SQL & Thử nghiệm SQLi vs Prepared Statement bằng Python)

### Bước 1: Luyện tập trực tuyến trên SQLBolt
Truy cập `https://sqlbolt.com/` và hoàn thành từ **Lesson 1 đến Lesson 6** (`SELECT`, `WHERE`, `JOIN`) trực tiếp trên trình duyệt.

### Bước 2: Tự dựng Database mini bằng Python `sqlite3` để thấy tận mắt sự khác biệt giữa Code Lỗi và Code An toàn
Tạo tệp `lab_sql.py` và chạy bằng `python3 lab_sql.py`:
```python
import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, role TEXT)")
cur.execute("INSERT INTO users VALUES (1, 'admin', 'superuser'), (2, 'hocvien', 'user')")

# 1. Thử nghiệm đầu vào bình thường vs đầu vào kiểm thử
user_input = "hocvien"
cur.execute("SELECT username, role FROM users WHERE username = ?", (user_input,))
print("Truy vấn an toàn với 'hocvien':", cur.fetchall())

# 2. Thử nghiệm chuỗi đặc biệt vào Parameterized Query
tricky_input = "' OR '1'='1"
cur.execute("SELECT username, role FROM users WHERE username = ?", (tricky_input,))
print("Truy vấn an toàn với chuỗi đặc biệt:", cur.fetchall())
```

### Bước 3: Kết quả mong đợi
* Dòng 1 in ra: `[('hocvien', 'user')]`.
* Dòng 2 in ra: `[]` (danh sách rỗng — chuỗi `' OR '1'='1` bị coi là tên người dùng bình thường nên không hề trả về toàn bộ bảng!).

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Khi viết `cur.execute("... WHERE username = ?", (user_input))` mà **quên dấu phẩy `,`** ở cuối `(user_input,)` trong Python.
* **Hậu quả & Cách sửa:** Python hiểu `(user_input)` là một chuỗi chứ không phải một Tuple, gây lỗi `ProgrammingError: Incorrect number of bindings supplied`. Luôn nhớ thêm dấu phẩy `(user_input,)` khi chỉ có 1 tham số!
