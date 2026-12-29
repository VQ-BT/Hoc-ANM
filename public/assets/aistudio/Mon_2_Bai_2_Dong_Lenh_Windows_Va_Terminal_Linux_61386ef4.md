# Môn 2 — Bài 2: Dòng lệnh Windows & Terminal Linux Cơ bản (06 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 06 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 23/01/2027 – 29/01/2027  
> **Tài liệu tham khảo chính:** *Linux Journey: Command Line, Permissions & Networking*, *Linux File Permissions: A Complete Guide (Marc Nuri)*, *PowerShell 101 Introduction (Microsoft Learn)*, *Operating System Basics (8200 Cyber)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **06 tiết học** của Bài 2, học viên sẽ làm được các công việc cụ thể sau:
1. **Thành thạo điều hướng và thao tác tệp/thư mục** trên Terminal Linux (`pwd`, `ls`, `cd`, `cp`, `mv`, `rm`, `mkdir`, `cat`, `less`) và Windows PowerShell (`Get-Location`, `Get-ChildItem`, `Set-Location`, `Get-Content`).
2. **Đọc hiểu và thiết lập chuẩn xác phân quyền Linux** ở cả dạng ký hiệu (`rwxr-xr-x`) lẫn dạng bát phân (`755`, `644`, `600`) bằng `chmod`, `chown` và hiểu vai trò `umask`.
3. **Sử dụng công cụ tìm kiếm & lọc log chuyên sâu** (`find`, `grep`, `awk`, toán tử ống dẫn `|`, `>`, `>>`) để truy vết nhanh trong hàng nghìn dòng nhật ký.
4. **Quản lý người dùng, nhóm, dịch vụ (`systemctl`) và gói phần mềm (`apt`)** trên Linux cũng như các cmdlet cơ bản trên PowerShell 7.6.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Tại sao dân An ninh mạng lại "mê" màn hình đen chữ trắng (Terminal / PowerShell) thay vì bấm chuột?

* **Bấm chuột (GUI) vs Dòng lệnh (CLI):** Bấm chuột giống như đi nhà hàng chỉ tay vào hình trên thực đơn — dễ dùng nhưng chậm, và nhiều món "đặc biệt" không có hình để chỉ. Gõ dòng lệnh giống như **nói chuyện trực tiếp với đầu bếp**: bạn có thể ra lệnh *"Lọc cho tôi 500 dòng log có chữ 'Failed password', đếm xem IP nào thử nhiều nhất và xuất ra file"* chỉ trong **1 dòng lệnh mất 2 giây** — việc mà bấm chuột mất cả ngày!
* **Phân quyền Linux (`rwx` cho `u / g / o`):** Hãy coi mỗi tệp tin trên Linux như một **cuốn sổ nhật ký** có 3 nhóm người tiếp xúc:
  * **Owner (`u` — Chủ nhân):** Chính bạn (người viết cuốn sổ).
  * **Group (`g` — Nhóm bạn thân):** Đồng nghiệp chung phòng ban.
  * **Others (`o` — Người lạ):** Tất cả những người dùng còn lại trên máy.
  Với mỗi nhóm, bạn dán 3 quyền: **Đọc (`r` = 4)**, **Sửa/Ghi (`w` = 2)**, **Chạy như chương trình (`x` = 1)**. Cộng 3 con số lại ra một số từ `0` đến `7`. Ví dụ `600` nghĩa là: Chủ nhân được Đọc+Sửa (`4+2=6`), Nhóm và Người lạ không có quyền gì (`0` và `0`) — đây là chuẩn khóa chặt chìa khóa bí mật SSH!

---

## 3. Bài giảng chi tiết (06 Tiết × 45 phút)

### Tiết 1: Làm quen Terminal Linux & Cây thư mục Chuẩn
* **00–20 phút | Cấu trúc Cây thư mục Linux (Khác với ổ `C:\`, `D:\` của Windows):**
  Linux chỉ có một gốc duy nhất là `/` (root directory). Các thư mục quan trọng dân bảo mật phải thuộc lòng:
  * `/home/<user>`: Thư mục cá nhân của người dùng thường.
  * `/root`: Thư mục cá nhân của siêu quản trị viên `root`.
  * `/etc`: Nơi chứa toàn bộ **tệp cấu hình hệ thống** (ví dụ `/etc/passwd`, `/etc/shadow`, `/etc/ssh/sshd_config`).
  * `/var/log`: Nơi lưu trữ **nhật ký hệ thống** (log đăng nhập `auth.log`, log web `nginx/access.log`).
  * `/tmp`: Thư mục tạm ai cũng ghi được — nơi tin tặc hay thả file tạm nhất!
  * `/usr/bin`, `/bin`: Chứa các tệp lệnh thực thi của hệ thống.
* **20–45 phút | Các lệnh điều hướng và quản lý tệp cốt lõi:**
  `pwd` (in đường dẫn hiện tại), `ls -la` (liệt kê cả file ẩn bắt đầu bằng dấu `.`), `cd` (chuyển thư mục), `mkdir -p` (tạo thư mục lồng nhau), `cp` (chép), `mv` (di chuyển/đổi tên), `rm -i` (xóa có hỏi lại). Đọc nội dung tệp: `cat`, `head -n 20`, `tail -f` (theo dõi log chạy trực tiếp), `less`.

### Tiết 2: Phân quyền Tệp & Thư mục Linux (`chmod`, `chown`, `umask`)
* **00–25 phút | Giải mã chuỗi 10 ký tự của `ls -l` (Marc Nuri, 2025):**
  Ví dụ: `-rw-r--r-- 1 marc users 1024 Oct 17 10:00 report.txt`
  * Ký tự 1: Loại tệp (`-` là tệp thường, `d` là thư mục, `l` là liên kết).
  * Ký tự 2–4: Quyền của **Owner (`u`)** (`rw-`).
  * Ký tự 5–7: Quyền của **Group (`g`)** (`r--`).
  * Ký tự 8–10: Quyền của **Others (`o`)** (`r--`).
  * **Lưu ý cực quan trọng với Thư mục:** Để mở vào được một thư mục (`cd`), người dùng bắt buộc phải có quyền **Execute (`x`)** trên thư mục đó! Nếu chỉ có quyền `r--` mà thiếu `x`, lệnh `ls` vẫn thấy tên tệp nhưng không thể `cd` vào hay `cat` tệp bên trong.
* **25–45 phút | Bảng chuyển đổi Bát phân (Octal) & Lệnh `chmod`, `chown`, `umask`:**
  * Giá trị bit: `r = 4`, `w = 2`, `x = 1`.
  * Các tổ hợp chuẩn: `755` (`rwxr-xr-x` — thư mục & script chạy), `644` (`rw-r--r--` — tài liệu, config), `600` (`rw-------` — khóa bí mật SSH `id_rsa`, file mật khẩu), `777` (nguy hiểm, tuyệt đối tránh!).
  * Đổi quyền: `chmod 600 ~/.ssh/id_rsa` hoặc `chmod u+x script.sh`.
  * Đổi chủ sở hữu: `sudo chown user:group file.txt`.
  * **`umask`:** Mặt nạ trừ quyền mặc định khi tạo file mới (base file `666`, base dir `777`; với `umask 0022` mặc định → file mới sinh ra có quyền `644`, thư mục `755`).

### Tiết 3: Sức mạnh Ống dẫn (Pipe), Chuyển hướng & Tìm kiếm (`grep`, `find`)
* **00–20 phút | Chuyển hướng I/O (`>`, `>>`, `|`) & Tệp rác `/dev/null`:**
  * `>`: Ghi đè kết quả ra tệp mới. `>>`: Ghi nối tiếp vào cuối tệp. `2>/dev/null`: Giấu toàn bộ thông báo lỗi "Permission denied" để màn hình sạch sẽ khi tìm kiếm.
  * `|` (**Pipe**): Đưa kết quả đầu ra của lệnh trước làm đầu vào cho lệnh sau xử lý nối tiếp.
* **20–45 phút | Bộ đôi săn lùng `grep` và `find`:**
  * `grep -rn "Failed password" /var/log/auth.log`: Tìm chuỗi kèm số dòng trong log.
  * `find / -name "*.conf" 2>/dev/null`: Tìm tất cả tệp cấu hình trên toàn hệ thống.
  * `find / -perm -4000 2>/dev/null`: Tìm các tệp có quyền đặc biệt **SUID** (kỹ thuật kiểm tra leo thang đặc quyền cực hay dùng).

### Tiết 4: Quản lý Người dùng, Dịch vụ & Mạng trên Linux
* **00–20 phút | Quản lý User, Group & `sudo`:**
  Xem danh tính hiện tại (`whoami`, `id`), xem danh sách user (`/etc/passwd`), đổi mật khẩu (`passwd`), thêm user (`sudo useradd -m`), chuyển quyền quản trị tạm thời (`sudo <lệnh>`). Nguyên tắc: không đăng nhập trực tiếp bằng `root` hằng ngày mà dùng tài khoản thường kết hợp `sudo`.
* **20–45 phút | Quản lý Dịch vụ (`systemctl`), Gói phần mềm & Tiến trình:**
  * `sudo systemctl status ssh`, `sudo systemctl start/stop/enable <service>`.
  * Cập nhật hệ thống (Ubuntu/Debian/Kali): `sudo apt update && sudo apt upgrade -y`.
  * Kiểm tra tiến trình và cổng đang mở: `ps aux`, `top` / `htop`, `ss -tulpn`, `lsof -i :80`.

### Tiết 5: PowerShell 101 cho Windows Hiện đại (Microsoft Learn, v7.6)
* **00–20 phút | Tư duy PowerShell (Cmdlet `Verb-Noun` & Object Pipeline):**
  Khác với CMD cũ hay Bash chỉ truyền *văn bản thô (text)* qua dấu ống `|`, PowerShell truyền **Đối tượng (Objects)** có sẵn thuộc tính rõ ràng! Cấu trúc lệnh luôn tuân theo cặp **Động từ–Danh từ** (`Get-Command`, `Get-Help`, `Get-Process`, `Get-Service`).
* **20–45 phút | Bảng đối chiếu lệnh Linux vs Windows PowerShell:**
  * Xem thư mục hiện tại: `pwd` ↔ `Get-Location` (alias `pwd`).
  * Liệt kê tệp: `ls -la` ↔ `Get-ChildItem -Force` (alias `ls`, `dir`).
  * Đọc file: `cat file.txt` ↔ `Get-Content file.txt` (alias `cat`).
  * Tìm chuỗi: `grep "error" log.txt` ↔ `Select-String -Pattern "error" -Path log.txt`.
  * Quản lý dịch vụ: `systemctl status` ↔ `Get-Service`, `Restart-Service`.

### Tiết 6: Thực hành Tổng hợp Chuỗi lệnh Phân tích Log & Tự động hóa Nhanh
* **00–45 phút | Ghép lệnh phân tích tình huống thực tế:**
  1. Trên Linux: Kết hợp `grep`, `awk`, `sort`, `uniq -c` để thống kê top 5 địa chỉ IP đăng nhập SSH thất bại nhiều nhất từ `/var/log/auth.log`.
  2. Trên Windows PowerShell: Kết hợp `Get-Process | Where-Object {$_.CPU -gt 10} | Export-Csv procs.csv` để xuất báo cáo tiến trình bất thường.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Lỗi cấu hình `chmod 777` và lộ Private Key SSH:**
   Một trong những lỗi ngớ ngẩn nhất nhưng xuất hiện rất nhiều ở các máy chủ phát triển là khi gặp lỗi *"Permission denied"*, lập trình viên liền gõ `chmod -R 777 /var/www/html` để "cho chạy được việc". Hậu quả là bất kỳ tài khoản nào trên máy chủ đều có quyền sửa file web hoặc chèn mã độc! Ngược lại, nếu khóa SSH `~/.ssh/id_rsa` bị để quyền `644` (ai cũng đọc được), chính trình SSH sẽ **từ chối không cho kết nối** vì mất an toàn — bắt buộc phải đặt `chmod 600 ~/.ssh/id_rsa`.
2. **Hiểu `su` vs `sudo` và rủi ro để lộ lịch sử lệnh (`.bash_history`):**
   Mọi lệnh bạn gõ trên Terminal Linux đều được lưu lại trong `~/.bash_history` (và PowerShell lưu trong `ConsoleHost_history.txt`). Chuyên gia không bao giờ truyền trực tiếp mật khẩu hay API key trên dòng lệnh (ví dụ `mysql -u root -pMatKhauBiMat`), vì đồng nghiệp hoặc kẻ tấn công đọc được file history (hoặc chạy `ps aux` lúc lệnh đang chạy) sẽ thấy trọn mật khẩu dưới dạng chữ rõ!
3. **Sức mạnh của `2>/dev/null` và Pipeline trong điều tra nhanh:**
   Khi đứng trước một máy chủ Linux bị nghi xâm nhập mà chưa kịp cài công cụ chuyên dụng, chuyên gia SOC chỉ cần 3 lệnh built-in: `ss -tulpn` (xem cổng mở), `ps auxf` (xem cây tiến trình) và `find /tmp /dev/shm -type f` (tìm file lạ trong bộ nhớ tạm) là đã khoanh vùng được 70% dấu vết mã độc.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng Bát phân Phân quyền Linux (Octal Cheat Sheet)
| Ký hiệu | Nhị phân | Số Octal | Ý nghĩa | Trường hợp dùng chuẩn |
| :--- | :--- | :---: | :--- | :--- |
| `---` | `000` | **0** | Không có quyền gì | Khóa hoàn toàn |
| `--x` | `001` | **1** | Chỉ thực thi (hoặc chỉ `cd` vào thư mục) | Thư mục chỉ cho đi xuyên qua |
| `r--` | `100` | **4** | Chỉ đọc | Tệp chỉ xem |
| `r-x` | `101` | **5** | Đọc và thực thi | Thư mục/script chỉ đọc & chạy |
| `rw-` | `110` | **6** | Đọc và ghi/sửa | File văn bản, SSH key (`600`), config (`644`) |
| `rwx` | `111` | **7** | Đầy đủ Đọc + Ghi + Thực thi | Chủ sở hữu thư mục/script (`755`, `700`) |

### Bảng Đối chiếu Nhanh Linux Bash vs Windows PowerShell
| Tác vụ | Linux (Bash) | Windows (PowerShell) |
| :--- | :--- | :--- |
| Xem người dùng hiện tại | `whoami` / `id` | `whoami` |
| Liệt kê tệp (gồm ẩn) | `ls -la` | `Get-ChildItem -Force` |
| Tìm kiếm văn bản | `grep "chuoi" file` | `Select-String "chuoi" file` |
| Xem cổng mạng đang mở | `ss -tulpn` | `Get-NetTCPConnection` |
| Đọc cuối file log trực tiếp | `tail -f /var/log/syslog` | `Get-Content log.txt -Wait` |

---

## 6. Bài tập Kiểm tra

**Câu 1:** Bạn vừa tải về một khóa bí mật SSH (`id_rsa`) để đăng nhập máy chủ, nhưng SSH báo lỗi *"Permissions 0644 are too open"* và từ chối chạy. Bạn phải dùng lệnh nào để sửa đúng chuẩn bảo mật?
* A. `chmod 777 ~/.ssh/id_rsa`
* B. `chmod 600 ~/.ssh/id_rsa`
* C. `chmod 644 ~/.ssh/id_rsa`
* D. `chmod 111 ~/.ssh/id_rsa`

**Câu 2:** Trên Linux, thư mục `/var/log` thường dùng để chứa loại dữ liệu nào quan trọng nhất đối với chuyên viên giám sát An ninh mạng (SOC)?
* A. Tệp nháp của người dùng cuối.
* B. Nhật ký hoạt động của hệ thống, xác thực (SSH/sudo) và các dịch vụ mạng.
* C. Trình điều khiển card đồ họa.
* D. Ảnh nền màn hình.

**Câu 3:** Một thư mục `tailieu/` có phân quyền `dr--r--r--` (444) đối với người dùng hiện tại. Điều gì xảy ra khi người dùng gõ `ls tailieu/` và `cd tailieu/`?
* A. Cả hai lệnh đều chạy thành công.
* B. Lệnh `ls` liệt kê được tên file bên trong, nhưng lệnh `cd tailieu/` bị từ chối vì thư mục thiếu quyền thực thi (`x`).
* C. Cả hai lệnh đều xóa mất thư mục.
* D. Lệnh `cd` chạy được nhưng `ls` thất bại.

**Câu 4:** Điểm khác biệt lớn nhất về dữ liệu truyền qua dấu ống dẫn (`|`) trong **Windows PowerShell** so với **Linux Bash** là gì?
* A. PowerShell không hỗ trợ dấu `|`.
* B. Bash truyền luồng văn bản (text), còn PowerShell truyền các đối tượng có cấu trúc (Objects) kèm sẵn thuộc tính.
* C. PowerShell chỉ truyền được số nguyên.
* D. Bash chỉ chạy được trên Windows.

**Câu 5:** Khi thiết lập `umask 0022` trên hệ thống Linux, một tệp văn bản thông thường vừa được tạo mới (từ mức gốc `666`) sẽ tự động nhận phân quyền mặc định là bao nhiêu?
* A. `777`
* B. `666`
* C. `644` (`rw-r--r--`)
* D. `600`

### Đáp án & Giải thích
1. **B** — Khóa riêng tư SSH bắt buộc chỉ cho phép chủ sở hữu đọc và ghi (`600`), cấm tuyệt đối Group và Others đọc.
2. **B** — `/var/log` là kho lưu trữ nhật ký (`auth.log`, `syslog`, `apache2/`...) phục vụ điều tra và phát hiện xâm nhập.
3. **B** — Với thư mục, quyền `r` cho phép đọc danh sách tên tệp, nhưng quyền `x` mới cho phép đi vào (`cd`) và truy xuất nội dung tệp bên trong.
4. **B** — PowerShell truyền Object nên có thể lọc trực tiếp theo tên thuộc tính như `$_.CPU -gt 10` mà không cần cắt chuỗi phức tạp.
5. **C** — Quyền mặc định tệp = `666 - 022 = 644` (`rw-r--r--`).

---

## 7. Hướng dẫn Thực hành / Lab (Thao tác CLI & Phân tích Log trên Linux)

### Bước 1: Thực hành phân quyền & tạo kịch bản tự động trên máy ảo Linux
Mở Terminal và chạy lần lượt các lệnh sau:
```bash
mkdir ~/lab_mon2 && cd ~/lab_mon2
echo '#!/bin/bash' > check.sh
echo 'echo "May chu dang chay luc: $(date)"' >> check.sh
ls -l check.sh
```
Thử chạy `./check.sh` ngay lúc này (sẽ bị từ chối vì chưa có quyền `x`). Sau đó cấp quyền thực thi cho chủ sở hữu và chạy lại:
```bash
chmod 750 check.sh
./check.sh
```

### Bước 2: Tạo file log giả lập và dùng Pipeline truy vết IP tấn công
```bash
cat << 'EOF' > fake_auth.log
Jan 23 10:01:02 sshd: Failed password for root from 192.168.56.50 port 4412
Jan 23 10:01:05 sshd: Failed password for root from 192.168.56.50 port 4415
Jan 23 10:01:09 sshd: Accepted password for student from 192.168.56.10 port 5120
Jan 23 10:01:12 sshd: Failed password for admin from 192.168.56.50 port 4420
EOF

grep "Failed password" fake_auth.log | awk '{print $10}' | sort | uniq -c
```

### Bước 3: Kết quả mong đợi
* Sau `chmod 750 check.sh`, `./check.sh` in ra ngày giờ hiện tại.
* Lệnh phân tích log trả về: `3 192.168.56.50` (xác định ngay IP `.50` đã thử sai 3 lần).

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Quên dấu `./` khi chạy script ở thư mục hiện tại (gõ `check.sh` thay vì `./check.sh`) dẫn đến lỗi `command not found`, hoặc gõ nhầm `chmod 777` thay vì `chmod 750`.
* **Cách khắc phục:** Linux không tự tìm file thực thi trong thư mục hiện tại vì lý do bảo mật, luôn phải chỉ rõ `./ten_file`. Ngoài ra luôn tuân thủ nguyên tắc tối thiểu đặc quyền (`750` hoặc `700` cho script cá nhân, `600` cho khóa bí mật).
