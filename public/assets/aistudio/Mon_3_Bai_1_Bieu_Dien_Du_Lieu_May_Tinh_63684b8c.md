# Môn 3 — Bài 1: Biểu diễn Dữ liệu Máy tính (Bit, Byte, Nhị phân, ASCII & Unicode) (02 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 02 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 06/02/2027 – 09/02/2027  
> **Tài liệu tham khảo chính:** *Lộ Trình Học An Ninh Mạng Cho Người Mới*, *Deepstrike: What Is a Homoglyph Attack? Unicode Spoofing (2026)*, *Computer Networks (5th Ed.)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **02 tiết học** của Bài 1, học viên sẽ làm được các công việc cụ thể sau:
1. **Hiểu rõ bản chất biểu diễn dữ liệu** trong máy tính: mọi con số, văn bản, hình ảnh đều được quy về **Bit (`0`/`1`)** và **Byte (`8 bit`)**.
2. **Quy đổi thành thạo** giữa các hệ cơ số dùng hằng ngày trong An ninh mạng: **Nhị phân (Binary)**, **Thập phân (Decimal)** và **Thập lục phân (Hexadecimal)**.
3. **Phân biệt chuẩn xác bảng mã ASCII và Unicode (UTF-8 / Punycode)** trong lưu trữ và truyền tải văn bản.
4. **Nhận diện được các rủi ro bảo mật liên quan đến mã hóa ký tự**, đặc biệt là tấn công giả mạo tên miền/tệp tin bằng ký tự đồng hình (**Homoglyph / IDN Spoofing**).

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Máy tính thực chất không biết chữ "A", không biết số "255" và cũng không hiểu tiếng Việt. Bên trong con chip chỉ có hàng tỷ công tắc điện siêu nhỏ chỉ có **2 trạng thái: Tắt (`0`) và Bật (`1`)**:

* **Bit & Byte:** Hãy coi mỗi **Bit** như **1 bóng đèn** (Tắt = 0, Bật = 1). Một bóng đèn chỉ báo được 2 trạng thái, nên người ta gom **8 bóng đèn thành 1 dãy gọi là 1 Byte** (`8 bit`). Với 8 bóng đèn bật/tắt khác nhau, bạn tạo ra được `256` tổ hợp (`0` đến `255`) — đủ để đại diện cho các chữ cái và con số!
* **Hệ Thập lục phân (Hex):** Viết một chuỗi dài `01000001` rất dễ hoa mắt, nên dân IT gộp mỗi **4 bit** thành 1 ký tự từ `0–9` và `A–F` (ví dụ `0100 0001` viết gọn thành `41` trong hệ Hex, thường ký hiệu là `0x41`).
* **ASCII vs Unicode:**
  * **ASCII** giống như **cuốn từ điển tiếng Anh bỏ túi** (chỉ có 128 ký tự: chữ cái tiếng Anh, số, dấu câu) — nhẹ nhưng không viết được tiếng Việt, tiếng Nhật hay biểu tượng cảm xúc.
  * **Unicode (UTF-8)** giống như **bộ đại từ điển toàn cầu** (hơn 160.000 ký tự của mọi ngôn ngữ). Nhưng rắc rối nảy sinh khi hai ngôn ngữ khác nhau có chữ cái **nhìn giống hệt nhau bằng mắt thường** — đó là kẽ hở cho những chiêu lừa đảo tinh vi!

---

## 3. Bài giảng chi tiết (02 Tiết × 45 phút)

### Tiết 1: Bit, Byte & Hệ Nhị phân – Thập phân – Thập lục phân (Hex)
* **00–20 phút | Đơn vị Bit, Byte và Bội số:**
  * `1 Bit` = `0` hoặc `1`. `1 Byte` = `8 Bits` (biểu diễn giá trị nguyên không dấu từ `0` đến `255`).
  * Quy đổi dung lượng: `1 KiB = 1024 Bytes`, `1 MiB = 1024 KiB`, `1 GiB = 1024 MiB`.
  * *Lưu ý mạng máy tính:* Tốc độ mạng thường đo bằng **bit/giây (`Mbps`)**, còn dung lượng file đo bằng **Byte (`MB`)** → mạng `100 Mbps` tải tối đa khoảng `12.5 MB/s` (`100 / 8`).
* **20–45 phút | Quy đổi Hệ Nhị phân, Thập phân và Hex trong thực tế:**
  * **Nhị phân (Base 2):** Dùng trong địa chỉ IP và Subnet Mask (Môn 4). Ví dụ: `11000000` = `128 + 64` = `192`.
  * **Thập lục phân (Hex — Base 16):** Dùng các ký tự `0–9` và `A(10)–F(15)`. 1 Byte (`8 bit`) luôn biểu diễn gọn bằng đúng **2 ký tự Hex** (`00` đến `FF`). Ví dụ: Địa chỉ MAC card mạng (`AA:BB:CC:11:22:33`), mã màu (`#2F5496`), và đặc biệt là **Magic Bytes (File Signature)** nhận diện định dạng file thật (ví dụ file PDF luôn bắt đầu bằng `25 50 44 46` tức `%PDF`, file thực thi Windows `.exe` bắt đầu bằng `4D 5A` tức `MZ`).

### Tiết 2: Bảng mã ASCII, Unicode (UTF-8) & Mã hóa Dữ liệu trong Bảo mật
* **00–20 phút | Bảng mã ASCII (7-bit):**
  Gồm `128` mã từ `0` đến `127` (`0x00` – `0x7F`):
  * Ký tự điều khiển (`0x00–0x1F`, `0x7F`): ví dụ `0x00` (`NUL` — kết thúc chuỗi trong ngôn ngữ C), `0x0A` (`LF` — xuống dòng), `0x0D` (`CR` — về đầu dòng).
  * Ký tự in được (`0x20–0x7E`): Khoảng trắng (`0x20`), chữ số `'0'–'9'` (`0x30–0x39`), chữ hoa `'A'–'Z'` (`0x41–0x5A`), chữ thường `'a'–'z'` (`0x61–0x7A`).
  * *Điểm cần nhớ:* Chữ số `'1'` (ký tự ASCII `0x31`) hoàn toàn khác với giá trị số `1` (`0x01`)!
* **20–35 phút | Unicode & UTF-8:**
  Unicode gán cho mỗi ký tự trên thế giới một mã định danh duy nhất (**Code Point**, ví dụ `U+0041` cho chữ `'A'`, `U+1F603` cho emoji 😃). **UTF-8** là cách mã hóa phổ biến nhất trên Web vì nó tương thích ngược 100% với ASCII (ký tự ASCII chỉ tốn `1 byte`, tiếng Việt/emoji tốn `2–4 bytes`).
* **35–45 phút | Mã hóa biểu diễn (Encoding) vs Mã hóa bảo mật (Encryption):**
  **Base64**, **Hex**, **URL Encoding (`%20`)** chỉ là **cách chuyển đổi định dạng (Encoding)** để truyền dữ liệu an toàn qua mạng, **ai cũng giải mã ngược lại được ngay**, hoàn toàn **không phải mật mã bảo mật**.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Tấn công Giả mạo Đồng hình (Homoglyph / IDN Spoofing — Deepstrike, 2026):**
   Unicode chứa khoảng `160.000` ký tự thuộc hơn `170` hệ chữ. Kẻ tấn công lợi dụng sự giống nhau giữa chữ `'o'` Latin (`U+006F`) và chữ `'о'` Cyrillic (`U+043E`), hoặc chữ `'a'` Latin và `'а'` Cyrillic để đăng ký tên miền y hệt thương hiệu lớn (ví dụ giả mạo `apple.com` bằng ký tự Cyrillic, phía sau hệ thống DNS chuyển thành chuỗi Punycode `xn--80ak6aa92e.com`). Bằng mắt thường (và thậm chí cả bộ lọc chỉ đối chiếu chuỗi hiển thị), nạn nhân hoàn toàn không nhận ra đó là trang lừa đảo dù trang đó có cả ổ khóa HTTPS! Chuyên gia xử lý bằng cách kiểm tra chuỗi Punycode (`xn--`), phát hiện trộn hệ chữ (mixed-script) và chuẩn hóa Unicode (Normalization) trước khi kiểm tra bảo mật.
2. **Nhận diện tệp tin giả mạo bằng Magic Bytes (Hex) chứ không tin đuôi file:**
   Nếu kẻ xấu đổi tên một file chương trình `.exe` thành `Bao_cao.pdf`, Windows có thể giấu đuôi thật, nhưng khi điều tra viên mở bằng trình xem Hex (hoặc lệnh `file` trên Linux), 2 byte đầu tiên vẫn là `4D 5A` (`MZ` — đặc trưng của file thực thi Windows) chứ không phải `25 50 44 46` (`%PDF`).
3. **Cảnh giác với "Giải mã Base64" trong Log bảo mật:**
   Nhiều quản trị viên thấy chuỗi lệnh PowerShell dài ngoằng dạng `powershell -EncodedCommand SQBFAFgA...` liền tưởng là đã bị mã hóa bí mật. Thực chất đó chỉ là **Base64 (UTF-16LE)** dùng để né các bộ lọc từ khóa đơn giản — chuyên viên SOC chỉ cần giải mã Base64 là đọc được nguyên văn lệnh bên trong.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng so sánh ASCII vs Unicode (UTF-8) & Hex/Base64
| Khái niệm | Phạm vi / Độ dài | Mục đích chính | Lưu ý An ninh mạng |
| :--- | :--- | :--- | :--- |
| **Bit / Byte** | 1 Byte = 8 Bit (`0–255`) | Đơn vị lưu trữ & xử lý cơ bản | Phân biệt tốc độ mạng (`Mbps`) vs dung lượng (`MB`) |
| **Hệ Hex** | `0–9`, `A–F` (1 Byte = 2 ký tự) | Viết gọn chuỗi nhị phân, đọc địa chỉ MAC, Magic Bytes | Dùng kiểm tra định dạng tệp thật (`%PDF` = `25 50 44 46`) |
| **ASCII** | 128 ký tự (`0x00–0x7F`, 1 Byte) | Chuẩn văn bản tiếng Anh & ký tự điều khiển (`NUL`, `LF`) | Ký tự `'1'` (`0x31`) khác số `1` (`0x01`) |
| **Unicode (UTF-8)** | >160.000 ký tự (`1–4 Bytes`) | Hiển thị đa ngôn ngữ toàn cầu | Nguy cơ **Homoglyph Attack** (trộn ký tự Cyrillic/Latin giống nhau) |
| **Base64** | Chuyển nhị phân thành chữ ASCII | Truyền dữ liệu nhị phân qua kênh văn bản (Email, HTTP) | **KHÔNG phải mã hóa bảo mật**; thường dùng che giấu lệnh |

---

## 6. Bài tập Kiểm tra

**Câu 1:** Nếu nhà mạng cung cấp đường truyền Internet tốc độ **`80 Mbps`** (Megabit/giây), tốc độ tải tệp thực tế tối đa theo lý thuyết tính bằng **Megabyte/giây (`MB/s`)** là bao nhiêu?
* A. `80 MB/s`
* B. `10 MB/s`
* C. `640 MB/s`
* D. `8 MB/s`

**Câu 2:** Giá trị thập phân **`65`** (ký tự chữ `'A'` hoa trong bảng mã ASCII) được viết dưới dạng **Thập lục phân (Hex)** là bao nhiêu?
* A. `0x65`
* B. `0x41`
* C. `0x31`
* D. `0xFF`

**Câu 3:** Phát biểu nào sau đây **ĐÚNG** khi nói về **Base64**?
* A. Base64 là thuật toán mã hóa bảo mật không thể giải mã nếu không có khóa bí mật.
* B. Base64 chỉ là một chuẩn chuyển đổi biểu diễn dữ liệu (Encoding), bất kỳ ai cũng có thể giải mã ngược lại ngay lập tức.
* C. Base64 chỉ chạy được trên hệ điều hành Windows.
* D. Base64 dùng để tăng dung lượng RAM vật lý.

**Câu 4:** Kẻ tấn công đăng ký một tên miền trông giống hệt `apple.com` nhưng thay chữ `a` Latin bằng chữ `а` Cyrillic (Punycode `xn--80ak6aa92e.com`) để gửi link lừa đảo. Kỹ thuật này gọi là gì?
* A. SQL Injection
* B. Homoglyph / IDN Homograph Attack
* C. Buffer Overflow
* D. ARP Spoofing

**Câu 5:** Khi nghi ngờ một tệp `hoadon.pdf` thực chất là chương trình thực thi bị đổi tên, chuyên viên điều tra mở tệp dưới dạng **Hex** và thấy 2 byte đầu là `4D 5A` (`MZ`). Điều này chứng tỏ gì?
* A. Đây đúng là tệp PDF hợp lệ.
* B. Đây là tệp thực thi của Windows (`.exe`/`.dll`) bị giả mạo phần mở rộng tên tệp.
* C. Đây là tệp ảnh PNG.
* D. Tệp bị trống hoàn toàn.

### Đáp án & Giải thích
1. **B** — `1 Byte = 8 bit`, nên `80 Mbps / 8 = 10 MB/s`.
2. **B** — `65 = 4 × 16 + 1`, viết trong hệ Hex là `0x41`.
3. **B** — Encoding (như Base64, Hex) không sử dụng khóa bí mật và không mang lại tính bảo mật (Confidentiality).
4. **B** — Homoglyph khai thác các ký tự Unicode khác bảng chữ cái nhưng giống hệt nhau về mặt hiển thị.
5. **B** — Magic Bytes của PDF là `25 50 44 46` (`%PDF`), còn `4D 5A` (`MZ`) là header của tệp thực thi PE trên Windows.

---

## 7. Hướng dẫn Thực hành / Lab (Đọc Hex, Magic Bytes & Giải mã Base64)

### Bước 1: Dùng Python hoặc Linux CLI chuyển đổi Nhị phân – Hex – Base64
Mở Terminal trên Linux (hoặc chạy `python3` trên Windows/macOS):
```bash
# 1. Xem mã Hex thật của một chuỗi văn bản
echo -n "HELLO" | xxd

# 2. Mã hóa và giải mã Base64 (kỹ năng SOC đọc lệnh nghi ngờ)
echo -n "whoami" | base64
echo "d2hvYW1p" | base64 -d

# 3. Kiểm tra Magic Bytes của một file PDF và một file thực thi hệ thống
xxd -l 16 /bin/ls
file /bin/ls
```

### Bước 2: Thử kiểm tra ký tự Homoglyph bằng Python
Chạy lệnh một dòng sau trong Terminal để thấy hai chữ `'a'` nhìn giống nhau nhưng có mã Unicode hoàn toàn khác nhau:
```bash
python3 -c 'a_latin="a"; a_cyrillic="а"; print(hex(ord(a_latin)), hex(ord(a_cyrillic)))'
```

### Bước 3: Kết quả mong đợi
* `echo -n "HELLO" | xxd` trả về `48 45 4c 4c 4f`.
* `echo "d2hvYW1p" | base64 -d` giải mã ra chữ `whoami`.
* Python in ra `0x61` (Latin) và `0x430` (Cyrillic) — chứng minh hai ký tự tuy giống nhau trên màn hình nhưng khác hoàn toàn ở tầng dữ liệu.

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Quên tham số `-n` khi dùng `echo "chuoi" | base64`, khiến lệnh `echo` tự động chèn thêm ký tự xuống dòng (`\n` = `0x0A`) vào cuối chuỗi, làm kết quả Base64/Hex bị sai lệch so với chuỗi gốc.
* **Cách khắc phục:** Luôn dùng `echo -n` (no newline) hoặc `printf "%s"` khi kiểm tra mã hóa chuỗi văn bản.
