# Môn 5 — Bài 2: Tam giác CIA & Khái niệm Mật mã Cơ bản (03 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 03 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 23/03/2027 – 26/03/2027  
> **Tài liệu tham khảo chính:** *The CIA Triad Explained (freeCodeCamp)*, *Cybersecurity, CIA Triad & Cryptography Basics (Scope In Science)*, *Computer Networks (5th Ed.) — Tanenbaum*, *What is SSH? (Cloudflare)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **03 tiết học** của Bài 2, học viên sẽ làm được các công việc cụ thể sau:
1. **Phân tích mọi tình huống an ninh mạng** dựa trên 3 trụ cột cốt lõi của **Tam giác CIA**: Tính Bí mật (*Confidentiality*), Tính Toàn vẹn (*Integrity*) và Tính Sẵn sàng (*Availability*).
2. **Phân biệt rạch ròi 3 khái niệm nền tảng của Mật mã học:** **Mã hóa Đối xứng (Symmetric — AES)**, **Mã hóa Bất đối xứng (Asymmetric — RSA)** và **Hàm băm một chiều (Hashing — SHA-256)**.
3. **Hiểu cách kết hợp cả 3 công nghệ mật mã** trong thực tế: **Chữ ký số (Digital Signature)**, **PKI/Chứng chỉ số**, giao thức **HTTPS (TLS)** và **SSH**.
4. **Áp dụng đúng thuật toán** cho từng bài toán bảo mật (lưu mật khẩu, mã hóa ổ đĩa, trao đổi khóa qua mạng công cộng, kiểm tra toàn vẹn tệp).

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng bạn cần **gửi một hòm vàng và bản hợp đồng** cho đối tác ở xa:

* **Tam giác CIA là 3 điều bạn phải giữ bằng được:**
  * **Confidentiality (Bí mật):** Không để kẻ trộm dọc đường nhìn thấy bên trong hòm có gì.
  * **Integrity (Toàn vẹn):** Đảm bảo số tiền trên hợp đồng (ví dụ `100 triệu`) không bị ai lén sửa thành `1 tỷ` hay mất chữ số nào.
  * **Availability (Sẵn sàng):** Đường giao hàng không bị chặn tắc, đúng giờ đối tác cần là phải nhận được hàng.
* **Mã hóa Đối xứng (AES) giống như "Chiếc két sắt dùng 1 chìa khóa giống hệt nhau":** Bạn khóa lại, đối tác dùng **chính bản sao của chiếc chìa khóa đó** để mở. Khóa và mở cực nhanh, nhưng bài toán khó là: *làm sao gửi chiếc chìa khóa đó cho đối tác mà không bị trộm chép mất dọc đường?*
* **Mã hóa Bất đối xứng (RSA) giống như "Hòm thư có 2 chìa khác nhau":**
  * **Public Key (Khóa công khai):** Giống như **cái ổ khóa đang mở** — bạn phát miễn phí cho cả thế giới. Ai muốn gửi thư mật cho bạn chỉ việc bỏ vào hộp rồi bấm ổ khóa lại.
  * **Private Key (Khóa bí mật):** Giống như **chiếc chìa duy nhất giữ trong túi bạn**. Ngay cả người vừa bấm khóa cũng không mở lại được — chỉ có bạn mới mở được bằng Private Key!
* **Hàm băm (Hashing — SHA-256) giống như "Máy xay sinh tố / Dấu vân tay":** Bạn bỏ quả táo (dữ liệu gốc) vào máy xay ra 1 ly sinh tố cố định (**Hash**). Chỉ cần thay đổi 1 hạt bụi (sửa 1 dấu phẩy trong hợp đồng), ly sinh tố ra màu khác hoàn toàn! Và đặc biệt: **không bao giờ ép ngược ly sinh tố thành quả táo ban đầu được** (một chiều!).

---

## 3. Bài giảng chi tiết (03 Tiết × 45 phút)

### Tiết 1: Tam giác CIA — Kim chỉ nam của Mọi Quyết định Bảo mật
* **00–30 phút | Chi tiết 3 Trụ cột (freeCodeCamp & Scope In Science):**
  1. **Confidentiality (Tính Bí mật):** Chỉ những người được cấp quyền mới được phép xem dữ liệu.
     * *Mối đe dọa:* Nghe lén gói tin, rò rỉ cơ sở dữ liệu, lộ mật khẩu.
     * *Biện pháp bảo vệ:* Mã hóa dữ liệu (AES, TLS), kiểm soát truy cập, xác thực đa yếu tố (MFA).
  2. **Integrity (Tính Toàn vẹn):** Đảm bảo dữ liệu chính xác, nguyên vẹn, không bị sửa đổi trái phép trong quá trình lưu trữ hoặc truyền tải.
     * *Mối đe dọa:* Chỉnh sửa gói tin giữa đường (MITM), thay đổi giao dịch ngân hàng, sửa log hệ thống.
     * *Biện pháp bảo vệ:* Hàm băm kiểm tra toàn vẹn (SHA-256), chữ ký số, HMAC, phân quyền ghi chặt chẽ.
  3. **Availability (Tính Sẵn sàng):** Hệ thống và dữ liệu luôn sẵn sàng hoạt động ổn định khi người dùng hợp lệ cần.
     * *Mối đe dọa:* Tấn công từ chối dịch vụ (DoS/DDoS), mã độc tống tiền (Ransomware khóa cứng dữ liệu), hỏng phần cứng.
     * *Biện pháp bảo vệ:* Sao lưu dữ liệu định kỳ (Backup 3-2-1), hệ thống dự phòng (Redundancy), cân bằng tải, chống DDoS.
* **30–45 phút | Sự đánh đổi (Trade-off) trong thực tế:** Không thể tối đa hóa bảo mật mà bỏ qua tính tiện dụng và chi phí — mọi giải pháp đều phải cân bằng 3 đỉnh CIA.

### Tiết 2: Mã hóa Đối xứng (AES) vs Mã hóa Bất đối xứng (RSA)
* **00–25 phút | Mã hóa Đối xứng (Symmetric Encryption):**
  * Dùng **1 khóa bí mật duy nhất** cho cả quá trình Mã hóa (Encryption: *Plaintext → Ciphertext*) và Giải mã (Decryption).
  * Thuật toán chuẩn công nghiệp hiện nay: **AES** (128-bit hoặc **AES-256**), ChaCha20. *(Các chuẩn cũ như DES đã bị phá vỡ, tuyệt đối không dùng).*
  * *Ưu điểm:* Tốc độ cực nhanh, phù hợp mã hóa dữ liệu lớn (ổ đĩa BitLocker, luồng dữ liệu HTTPS, file sao lưu).
  * *Nhược điểm:* Khó khăn trong việc chia sẻ khóa bí mật ban đầu qua mạng không an toàn (*Key distribution problem*).
* **25–45 phút | Mã hóa Bất đối xứng (Asymmetric / Public-Key Cryptography):**
  * Dùng **1 cặp khóa liên kết toán học**: **Public Key** (công khai) và **Private Key** (giữ kín tuyệt đối). Thuật toán tiêu biểu: **RSA**, **ECC (Elliptic Curve)**.
  * *Hai ứng dụng kỳ diệu:*
    1. **Bảo mật (Mã hóa bằng Public Key của người nhận):** Chỉ người giữ Private Key tương ứng mới giải mã được.
    2. **Xác thực & Chữ ký số (Ký bằng Private Key của người gửi):** Mọi người dùng Public Key để kiểm tra — chứng minh chắc chắn thông điệp do đúng chủ nhân Private Key tạo ra và chưa bị sửa đổi.
  * *Thực tế kết hợp (Hybrid Encryption trong TLS/SSH):* Dùng **Bất đối xứng** để trao đổi an toàn một chiếc **khóa phiên đối xứng (Session Key)** nhỏ gọn lúc bắt đầu, sau đó dùng **AES đối xứng** để mã hóa toàn bộ dữ liệu truyền tải với tốc độ cao!

### Tiết 3: Hàm băm Một chiều (Hashing) & Lưu trữ Mật khẩu An toàn
* **00–25 phút | Bản chất Hàm băm (Hash Function — Scope In Science):**
  * Biến đổi dữ liệu đầu vào có độ dài bất kỳ thành một chuỗi đầu ra có **độ dài cố định** (ví dụ **SHA-256** luôn ra `256 bit = 64 ký tự Hex`).
  * **3 tính chất bắt buộc:** (1) **Một chiều** (không thể giải mã ngược về dữ liệu gốc), (2) **Hiệu ứng tuyết lở** (đổi 1 bit đầu vào làm đổi hoàn toàn đầu ra), (3) **Kháng va chạm** (cực khó tìm 2 dữ liệu khác nhau có cùng mã Hash).
  * *Cảnh báo:* **MD5** và **SHA-1** đã bị bẻ gãy tính kháng va chạm — không dùng để bảo mật nữa (chỉ thỉnh thoảng thấy trong nhận diện file cũ). Chuẩn hiện nay là **SHA-256 / SHA-3**.
* **25–45 phút | Cách Lưu trữ Mật khẩu Đúng chuẩn (Salt + Argon2/bcrypt):**
  Database **không bao giờ** lưu mật khẩu dạng chữ rõ, và cũng **không nên** chỉ dùng SHA-256 thuần vì kẻ xấu có thể tra bảng băm tính sẵn (**Rainbow Table**) hoặc dùng GPU thử hàng tỷ mật khẩu/giây. Giải pháp chuẩn: thêm một chuỗi ngẫu nhiên riêng cho từng user gọi là **Salt** rồi băm bằng thuật toán cố tình làm chậm như **Argon2** hoặc **bcrypt**.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Ransomware là đòn tấn công đánh thẳng vào cả "Availability" lẫn "Confidentiality":**
   Trước đây, Ransomware chỉ mã hóa dữ liệu để tống tiền (đánh vào tính **Sẵn sàng — Availability**). Nhưng từ giai đoạn 2024–2026, xu hướng **Double Extortion (Tống tiền kép)** lên ngôi: tin tặc đánh cắp toàn bộ dữ liệu nhạy cảm ra ngoài trước khi mã hóa máy chủ (đánh cả vào **Bí mật — Confidentiality**), đe dọa tung lên mạng nếu nạn nhân không trả tiền kể cả khi nạn nhân có bản Backup!
2. **Đừng bao giờ "Tự chế thuật toán mã hóa" (Don't roll your own crypto):**
   Theo kinh nghiệm từ giáo trình *Computer Networks* (Tanenbaum), nếu bạn dùng chuẩn công nghiệp **AES-256** và chẳng may nó bị lỗi, cả thế giới cùng chịu và vá chung; nhưng nếu bạn tự sáng chế ra một thuật toán mã hóa "bí mật" riêng của mình, chuyên gia mật mã sẽ phá vỡ nó chỉ trong vài giờ!
3. **Thảm họa lộ Private Key & Sai lầm lưu mật khẩu bằng MD5:**
   Khi kiểm thử các hệ thống cũ, chuyên gia vẫn hay bắt gặp Database lưu mật khẩu bằng MD5 không Salt. Chỉ cần có được chuỗi hash đó, công cụ như `hashcat` chạy trên card đồ họa hiện đại có thể dò ra mật khẩu 8 ký tự thông thường trong vài giây.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng Phân biệt 3 Công nghệ Mật mã Cốt lõi
| Tiêu chí | Mã hóa Đối xứng (Symmetric) | Mã hóa Bất đối xứng (Asymmetric) | Hàm băm (Hashing) |
| :--- | :--- | :--- | :--- |
| **Số lượng khóa** | **1 khóa bí mật** dùng chung | **2 khóa:** Public Key & Private Key | **Không dùng khóa** |
| **Khả năng đảo ngược** | Có (2 chiều: Mã hóa ↔ Giải mã) | Có (2 chiều: Mã hóa ↔ Giải mã) | **Không (1 chiều duy nhất)** |
| **Tốc độ** | Rất nhanh | Chậm hơn nhiều | Nhanh (trừ bcrypt/Argon2 cố tình chậm) |
| **Thuật toán chuẩn** | **AES-256**, ChaCha20 | **RSA**, ECC | **SHA-256**, SHA-3; **Argon2/bcrypt** (mật khẩu) |
| **Ứng dụng chính** | Mã hóa ổ đĩa, file lớn, luồng TLS | Trao đổi khóa TLS, SSH, Chữ ký số | Kiểm tra toàn vẹn file, lưu mật khẩu |

### Sơ đồ Tam giác CIA
```text
             [Confidentiality (Bí mật)]
             (Mã hóa AES/TLS, Phân quyền)
                     /        \
                    /          \
                   /  TAM GIÁC  \
                  /     CIA      \
                 /________________\
[Integrity (Toàn vẹn)]        [Availability (Sẵn sàng)]
(SHA-256, Chữ ký số)          (Backup 3-2-1, Chống DDoS)
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Một nhóm tin tặc thực hiện cuộc tấn công **DDoS** làm trang web bán vé của hãng hàng không bị tê liệt không thể truy cập được trong 6 giờ. Trụ cột nào của **Tam giác CIA** bị xâm phạm trực tiếp nhất?
* A. Confidentiality (Tính Bí mật)
* B. Integrity (Tính Toàn vẹn)
* C. Availability (Tính Sẵn sàng)
* D. Authentication (Xác thực)

**Câu 2:** Đâu là điểm khác biệt cơ bản nhất giữa **Mã hóa (Encryption)** và **Hàm băm (Hashing)**?
* A. Mã hóa là quá trình hai chiều (có thể giải mã ngược lại bằng khóa đúng), còn Hàm băm là quá trình một chiều (không thể giải mã ngược về dữ liệu gốc).
* B. Hàm băm dùng 2 khóa, còn Mã hóa không dùng khóa.
* C. Mã hóa chỉ chạy trên Linux, còn Hàm băm chỉ chạy trên Windows.
* D. Không có sự khác biệt nào.

**Câu 3:** Trong cơ chế **Mã hóa Bất đối xứng (RSA)**, nếu Alice muốn gửi một bức thư mật cho Bob sao cho **chỉ duy nhất Bob đọc được**, Alice phải mã hóa bức thư bằng khóa nào?
* A. Private Key của Alice
* B. Public Key của Bob
* C. Private Key của Bob
* D. Public Key của Alice

**Câu 4:** Tại sao trong giao thức **HTTPS (TLS)** người ta lại kết hợp cả **Mã hóa Bất đối xứng** và **Mã hóa Đối xứng (AES)** thay vì chỉ dùng mình Bất đối xứng?
* A. Vì mã hóa Bất đối xứng quá chậm cho lượng dữ liệu lớn; nên người ta dùng Bất đối xứng để trao đổi an toàn khóa phiên ban đầu, rồi dùng AES đối xứng truyền dữ liệu tốc độ cao.
* B. Vì AES không thể mã hóa được văn bản tiếng Anh.
* C. Vì trình duyệt không hỗ trợ RSA.
* D. Để tăng dung lượng file tải về.

**Câu 5:** Để kiểm tra xem một tệp cài đặt phần mềm vừa tải từ Internet về có bị tin tặc chỉnh sửa chèn mã độc hay không (bảo đảm **Tính Toàn vẹn**), người dùng nên làm gì?
* A. Đổi tên tệp sang `.txt` để đọc.
* B. Tính mã băm **SHA-256** của tệp vừa tải và so sánh trùng khớp từng ký tự với mã SHA-256 chính thức do nhà phát hành công bố.
* C. Nén tệp lại thành file `.zip`.
* D. Mã hóa tệp bằng Base64.

### Đáp án & Giải thích
1. **C** — DDoS làm gián đoạn khả năng truy cập hệ thống của người dùng hợp lệ, đánh trực tiếp vào Availability.
2. **A** — Encryption giải mã ngược được khi có khóa; Hashing tạo chuỗi đại diện cố định một chiều.
3. **B** — Dữ liệu mã hóa bằng Public Key của Bob chỉ có thể giải mã bằng Private Key do duy nhất Bob nắm giữ.
4. **A** — Hybrid Encryption kết hợp ưu điểm giải quyết bài toán trao đổi khóa của Bất đối xứng và tốc độ xử lý cao của Đối xứng.
5. **B** — Chỉ cần 1 bit trong tệp bị chèn mã độc, giá trị SHA-256 sẽ thay đổi hoàn toàn nhờ hiệu ứng tuyết lở.

---

## 7. Hướng dẫn Thực hành / Lab (Tính Mã băm Toàn vẹn & Mã hóa Thử nghiệm)

### Bước 1: Thực hành kiểm tra Tính Toàn vẹn (SHA-256) trên Linux / Windows
Mở Terminal (Linux) và thực hiện:
```bash
# 1. Tạo một file hợp đồng mẫu và tính mã băm SHA-256 gốc
echo "Hop dong thanh toan: 100.000.000 VND" > hopdong.txt
sha256sum hopdong.txt

# 2. Thử sửa chỉ 1 ký tự nhỏ (thêm 1 dấu cách hoặc đổi số) và tính lại SHA-256
echo "Hop dong thanh toan: 100.000.000 VND " > hopdong_sua.txt
sha256sum hopdong_sua.txt
```
*(Trên Windows PowerShell, dùng lệnh: `Get-FileHash hopdong.txt -Algorithm SHA256`).*

### Bước 2: Thử tạo cặp khóa Bất đối xứng SSH (Ed25519 / RSA)
```bash
ssh-keygen -t ed25519 -f ~/lab_key -N ""
ls -l ~/lab_key*
```

### Bước 3: Kết quả mong đợi
* Chỉ thêm đúng 1 dấu cách ở cuối file `hopdong_sua.txt` nhưng toàn bộ chuỗi 64 ký tự Hex của `sha256sum` thay đổi hoàn toàn khác biệt.
* Lệnh `ssh-keygen` sinh ra 2 tệp: `lab_key` (Private Key — quyền `600`, giữ bí mật tuyệt đối) và `lab_key.pub` (Public Key — quyền `644`, có thể chép lên Server).

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Đem tệp **Private Key (`id_rsa` / `lab_key`)** gửi cho người khác hoặc đẩy lên Server thay vì tệp **Public Key (`.pub`)**, hoặc dùng lệnh `md5sum` để kiểm tra bảo mật thay vì `sha256sum`.
* **Cách khắc phục:** Luôn ghi nhớ quy tắc: **`.pub` (Public) mới mang đi phát/đưa lên Server; file không có đuôi `.pub` (Private) luôn giữ kín ở máy cá nhân với `chmod 600`**.
