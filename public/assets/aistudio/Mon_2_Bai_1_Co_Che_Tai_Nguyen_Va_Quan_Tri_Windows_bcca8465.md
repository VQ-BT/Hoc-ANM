# Môn 2 — Bài 1: Cơ chế Quản lý Tài nguyên & Quản trị Windows (04 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 04 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 17/01/2027 – 22/01/2027  
> **Tài liệu tham khảo chính:** *Operating System (OS) Basics for Cyber Students (8200 Cyber)*, *Operating Systems Security Basics (Purdue CS526)*, *PowerShell 101 Introduction (Microsoft Learn)*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **04 tiết học** của Bài 1, học viên sẽ làm được các công việc cụ thể sau:
1. **Hiểu bản chất và 6 chức năng cốt lõi** của Hệ điều hành (OS) trong vai trò cầu nối giữa ứng dụng và phần cứng.
2. **Phân biệt chính xác** Tiến trình (Process), Luồng (Thread), Bộ nhớ ảo (Virtual Memory / Paging) và kiến trúc Nhân (Monolithic vs Hybrid Kernel).
3. **Nắm vững cơ chế phân quyền trên Windows:** Tài khoản quản trị (Administrator) vs Người dùng chuẩn (Standard User), UAC, NTFS ACLs và cách Windows ghi nhật ký (Event Viewer).
4. **Thành thạo thao tác quản trị & giám sát cơ bản trên Windows:** Kiểm tra tiến trình bằng Task Manager / Process Explorer, xem log bảo mật và sử dụng lệnh `icacls` / `Get-Process` cơ bản.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Hãy tưởng tượng phần cứng máy tính (CPU, RAM, Ổ đĩa) giống như một **nhà máy sản xuất hiện đại**, còn **Hệ điều hành (Windows/Linux)** chính là **Tổng Giám đốc điều hành (CEO)** của nhà máy đó:

* **Quản lý CPU (Tiến trình & Luồng):** Nhà máy có 4 công nhân (4 nhân CPU), nhưng có tới 50 việc cần làm cùng lúc (Chrome, Word, nhạc, Zalo...). Ông CEO sẽ **chia ca luân phiên (Scheduling)** mỗi việc chạy vài phần nghìn giây khiến bạn cảm giác mọi thứ chạy song song. Một **Tiến trình (Process)** giống như một xưởng độc lập có sổ sách riêng; một **Luồng (Thread)** là từng người thợ bên trong xưởng đó cùng dùng chung bàn làm việc.
* **Bộ nhớ ảo (Virtual Memory / Paging):** Khi mặt bàn thớt (RAM) bị đầy vì bạn mở 40 tab trình duyệt, ông CEO tạm cất bớt những trang chưa dùng tới vào ngăn kéo tủ (**Pagefile trên ổ cứng**), khi nào cần lại lôi ra — cơ chế đó gọi là **Paging**.
* **Phân quyền Windows (UAC & NTFS ACL):** Để tránh nhân viên mới lỡ tay xóa mất sổ sách kế toán, mỗi phòng đều có **bảng danh sách ai được phép vào (ACL)**. Kể cả bạn là sếp (Administrator), khi vào kho tiền vẫn có bảo vệ chặn lại hỏi xác nhận một lần nữa (**UAC — User Account Control**) để chắc chắn không phải kẻ xấu giả mạo.

---

## 3. Bài giảng chi tiết (04 Tiết × 45 phút)

### Tiết 1: Kiến trúc Hệ điều hành — Kernel, Shell & Quản lý Tiến trình
* **00–15 phút | 6 Trách nhiệm cốt lõi của Hệ điều hành (8200 Cyber):**
  Hệ điều hành là lớp phần mềm nằm giữa người dùng/ứng dụng và phần cứng, thực hiện 6 nhiệm vụ: (1) Quản lý Tiến trình & CPU, (2) Quản lý Bộ nhớ & Bộ nhớ ảo, (3) Quản lý Thiết bị & I/O qua Driver, (4) Quản lý Hệ thống tệp (File System), (5) Bảo mật & Ghi nhật ký (Authentication, Authorization, Logging), (6) Cung cấp giao diện (GUI/Shell & System Call API).
* **15–30 phút | 3 Kiểu Nhân Hệ điều hành (Kernel Styles):**
  * **Monolithic Kernel (ví dụ Linux):** Hầu hết dịch vụ cốt lõi (driver, file system, mạng) nằm chung trong nhân (Ring 0) → tốc độ cực nhanh.
  * **Microkernel:** Đẩy phần lớn dịch vụ ra User Space để tăng tính module hóa.
  * **Hybrid Kernel (ví dụ Windows NT, XNU/macOS):** Kết hợp ưu điểm của cả hai.
* **30–45 phút | Process vs Thread & Context Switch:**
  Mỗi **Process** có không gian địa chỉ ảo tách biệt (nhờ MMU bảo vệ). Các **Thread** trong cùng một Process chia sẻ chung không gian nhớ đó. Khi CPU chuyển từ luồng này sang luồng khác gọi là **Context Switch** (lưu và khôi phục trạng thái thanh ghi). Trong điều tra số, quan hệ **Tiến trình Cha – Con** (ví dụ `winword.exe` đột nhiên sinh ra `powershell.exe`) là dấu hiệu kinh điển của mã độc!

### Tiết 2: Quản lý Bộ nhớ Ảo & Hệ thống Tệp (File System)
* **00–20 phút | Bộ nhớ Ảo (Virtual Memory) & Paging:**
  Mỗi tiến trình được cấp một dải địa chỉ ảo riêng biệt, ánh xạ sang RAM thật theo từng khối kích thước cố định gọi là **Page** (thường 4 KB). Khi RAM thiếu, OS đẩy bớt Page ít dùng sang file hoán đổi trên đĩa (`pagefile.sys` trên Windows, `swap` trên Linux). Nếu một ứng dụng đọc/ghi ra ngoài vùng Page được cấp, phần cứng phát sinh lỗi (Page Fault / Segmentation Fault) ngăn tràn sang tiến trình khác.
* **20–45 phút | Hệ thống tệp (NTFS trên Windows vs ext4/XFS trên Linux):**
  Hệ điều hành tổ chức dữ liệu trên đĩa thành tệp và thư mục kèm **Journaling** (ghi nhật ký thay đổi để không hỏng dữ liệu khi mất điện đột ngột). Trên Windows, chuẩn **NTFS** lưu bảng mục lục chính gọi là **`$MFT` (Master File Table)** và hỗ trợ phân quyền chi tiết qua **ACLs (Access Control Lists)**.

### Tiết 3: Quản trị Windows & Cơ chế Phân quyền NTFS / UAC
* **00–20 phút | Tài khoản & Đặc quyền trên Windows:**
  Windows phân chia rõ: **Standard User** (chỉ sửa được thư mục cá nhân), **Administrator** (quản trị máy cục bộ), và **SYSTEM (`NT AUTHORITY\SYSTEM`)** — tài khoản quyền lực cao nhất ở tầng dịch vụ hệ thống, còn cao hơn cả Admin thông thường.
* **20–35 phút | UAC (User Account Control) & NTFS ACLs:**
  Ngay cả tài khoản thuộc nhóm Administrators mặc định cũng chạy ứng dụng ở token quyền thấp; chỉ khi bấm *Run as administrator* và xác nhận UAC mới kích hoạt token đặc quyền cao. Với thư mục/tệp, Windows dùng lệnh `icacls` hoặc giao diện *Properties → Security* để gán quyền đọc/ghi/thực thi cho từng người dùng và thiết lập kế thừa (inheritance).
* **35–45 phút | Giám sát Tiến trình & Dịch vụ:**
  Sử dụng **Task Manager**, **Resource Monitor** hoặc bộ công cụ **Sysinternals (Process Explorer)** để xem tiến trình nào đang chiếm CPU/RAM, đường dẫn tệp `.exe` nằm ở đâu, tiến trình cha là gì và đang mở kết nối mạng nào.

### Tiết 4: Nhật ký Sự kiện Windows (Event Viewer) & Tổng quan Bảo mật
* **00–25 phút | Hệ thống Nhật ký Windows (Event Logs):**
  Mọi hoạt động quan trọng trên Windows đều được ghi vào các tệp `.evtx` (nằm ở `C:\Windows\System32\winevt\Logs\`), xem qua **Event Viewer** chia 3 nhóm chính:
  * **Application:** Log lỗi hoặc sự kiện từ phần mềm cài thêm.
  * **System:** Log từ nhân Windows, driver, khởi động/tắt dịch vụ.
  * **Security:** Log cực kỳ quan trọng cho An ninh mạng — ghi nhận đăng nhập thành công (`Event ID 4624`), đăng nhập thất bại (`Event ID 4625`), tạo tiến trình mới (`4688`), gán đặc quyền (`4672`).
* **25–45 phút | Kiểm tra nhanh qua PowerShell:**
  Dùng `Get-Process`, `Get-Service`, và `Get-WinEvent` để lọc nhanh sự kiện mà không cần mở giao diện đồ họa chậm chạp.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
1. **Nhận diện mã độc giả mạo tiến trình hệ thống (`svchost.exe`, `lsass.exe`):**
   Trong thực chiến săn mối đe dọa (Threat Hunting), tin tặc rất hay đặt tên file mã độc giống hệt tiến trình hợp pháp của Windows. Chuyên gia kiểm tra 3 điểm bằng **Process Explorer**: (1) **Đường dẫn gốc** (ví dụ `svchost.exe` thật bắt buộc phải nằm ở `C:\Windows\System32\`, nếu nằm ở `AppData` hay `Temp` là giả mạo 100%), (2) **Chữ ký số (Digital Signature)** của Microsoft, và (3) **Tiến trình cha** (`svchost.exe` thật luôn do `services.exe` sinh ra).
2. **Hiểm họa "LOLBins" (Living off the Land Binaries):**
   Xu hướng tấn công hiện đại không còn thả file `.exe` lạ dễ bị Antivirus bắt, mà lợi dụng chính công cụ hợp pháp có sẵn của Windows như `powershell.exe`, `certutil.exe`, `mshta.exe` để tải và chạy mã độc trực tiếp trong bộ nhớ.
3. **Bật ghi log chi tiết (Audit Policy) trước khi quá muộn:**
   Mặc định Windows chỉ bật log cơ bản. Chuyên gia Blue Team luôn cấu hình Group Policy để bật ghi **Command Line Process Auditing (Event ID 4688 kèm dòng lệnh)** và **PowerShell Script Block Logging (4104)** — nếu không, khi sự cố xảy ra sẽ mù tịt không biết kẻ xấu đã gõ lệnh gì.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng so sánh Quản trị Cơ bản: Windows vs Linux
| Hạng mục | Windows | Linux |
| :--- | :--- | :--- |
| **Kiến trúc Nhân** | Hybrid Kernel (Windows NT) | Monolithic Kernel |
| **Hệ thống tệp** | NTFS (hỗ trợ ACL chi tiết, `$MFT`) | ext4, XFS (rwxr-xr-x, inode) |
| **Quản lý tiến trình** | Task Manager, Process Explorer, `Get-Process` | `top`, `htop`, `ps aux` |
| **Nhật ký hệ thống** | Event Viewer (`.evtx`: Security, System, App) | `/var/log/*`, `journalctl`, `dmesg` |
| **Phân quyền nâng cao** | `icacls`, UAC, tài khoản `SYSTEM` | `chmod`, `chown`, `sudo`, tài khoản `root` |

### Sơ đồ phân tầng Tiến trình & Giám sát trên Windows
```text
[Người dùng / Admin] ──(Xác nhận UAC)──► [Tiến trình User Mode (Ring 3)]
                                                │
                         ┌──────────────────────┼──────────────────────┐
                         ▼                      ▼                      ▼
               [Process Explorer]       [Event Viewer (.evtx)]    [NTFS ACLs]
            (Soi Cha-Con, Chữ ký số)   (4624/4625/4688/4104)     (icacls kiểm soát)
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong kiến trúc Hệ điều hành, sự khác biệt chính giữa **Process (Tiến trình)** và **Thread (Luồng)** là gì?
* A. Process không cần dùng CPU, còn Thread thì có.
* B. Mỗi Process có không gian địa chỉ bộ nhớ ảo tách biệt, trong khi các Thread cùng một Process chia sẻ chung không gian bộ nhớ đó.
* C. Thread chạy ở Ring 0, còn Process chạy ở Ring 3.
* D. Không có sự khác biệt nào.

**Câu 2:** Cơ chế **Paging** trong quản lý bộ nhớ ảo của Hệ điều hành giải quyết vấn đề gì?
* A. Tự động xóa toàn bộ file trên ổ cứng khi RAM đầy.
* B. Chia bộ nhớ thành các khối cố định (Page) để luân chuyển dữ liệu ít dùng giữa RAM và ổ đĩa, giúp chạy được nhiều chương trình vượt quá dung lượng RAM vật lý.
* C. Tăng tốc độ mạng Internet lên gấp đôi.
* D. Mã hóa toàn bộ mật khẩu người dùng.

**Câu 3:** Trên hệ điều hành Windows, tài khoản nào có đặc quyền hệ thống cao nhất (thậm chí cao hơn tài khoản Administrator thông thường ở một số tác vụ dịch vụ lõi)?
* A. Guest
* B. Standard User
* C. `NT AUTHORITY\SYSTEM`
* D. Power User

**Câu 4:** Khi điều tra dấu hiệu tấn công trên Windows bằng Event Viewer, cặp **Event ID** nào ghi nhận thông tin **đăng nhập thành công** và **đăng nhập thất bại** vào hệ thống?
* A. 200 và 404
* B. 4624 (Thành công) và 4625 (Thất bại)
* C. 80 và 443
* D. 1000 và 2000

**Câu 5:** Khi sử dụng Process Explorer kiểm tra một tiến trình tên `svchost.exe` đang chạy tại đường dẫn `C:\Users\Public\svchost.exe`, kết luận chuyên môn chính xác nhất là gì?
* A. Đây là tiến trình bình thường do Windows tự động dời sang thư mục Public.
* B. Rất có thể là mã độc giả mạo tên tiến trình hệ thống, vì `svchost.exe` hợp pháp phải nằm ở `C:\Windows\System32\`.
* C. Đây là tiến trình của trình duyệt Chrome.
* D. Cần rút dây mạng ngay lập tức và format toàn bộ ổ cứng.

### Đáp án & Giải thích
1. **B** — Process cách ly không gian nhớ giữa các chương trình; Thread là đơn vị thực thi nhỏ hơn bên trong Process, dùng chung bộ nhớ của Process đó.
2. **B** — Paging cho phép hoán đổi các trang nhớ ít dùng xuống `pagefile.sys` / `swap` để mở rộng không gian làm việc cho các ứng dụng.
3. **C** — `SYSTEM` là tài khoản nội bộ của nhân và dịch vụ cốt lõi Windows, nắm quyền tối cao trên máy cục bộ.
4. **B** — Event ID `4624` (Logon Success) và `4625` (Logon Failure) trong mục Security Log là hai mã quan trọng nhất để phát hiện tấn công dò mật khẩu.
5. **B** — Tiến trình hệ thống Windows luôn nằm trong `System32` (hoặc `SysWOW64`), chạy từ thư mục `Public`/`Temp`/`AppData` là dấu hiệu giả mạo kinh điển.

---

## 7. Hướng dẫn Thực hành / Lab (Giám sát Tiến trình & Nhật ký Windows)

### Bước 1: Kiểm tra Tiến trình & Kết nối mạng bằng PowerShell
Mở **Windows PowerShell** (không cần quyền Admin cho bước xem thông tin):
```powershell
# 1. Liệt kê 10 tiến trình đang tiêu tốn nhiều CPU nhất
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name, Id, CPU, Path

# 2. Xem các kết nối TCP đang mở kèm ID tiến trình (PID)
Get-NetTCPConnection -State Established | Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess
```

### Bước 2: Đọc nhanh Nhật ký Bảo mật (hoặc System Log)
Mở PowerShell với quyền **Run as Administrator** để đọc 5 sự kiện mới nhất trong nhật ký Security (hoặc System nếu máy chưa bật Audit Security):
```powershell
Get-WinEvent -LogName Security -MaxEvents 5 | Format-Table TimeCreated, Id, LevelDisplayName, Message -Wrap
```
*(Thử nghiệm thêm: Lọc riêng sự kiện đăng nhập thất bại ID `4625`:)*
```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 5
```

### Bước 3: Kết quả mong đợi
* Bảng danh sách 10 tiến trình hiển thị rõ tên, PID và đường dẫn tệp `.exe` đầy đủ (cột `Path`).
* Bảng kết nối mạng cho phép đối chiếu `OwningProcess` (PID) với tiến trình đang mở kết nối ra ngoài.
* Nếu chưa có sự kiện `4625`, PowerShell báo *"No events were found"* — bạn có thể thử khóa màn hình (`Win + L`) rồi nhập sai mật khẩu 1 lần để thấy sự kiện `4625` xuất hiện ngay lập tức!

### Bước 4: Lỗi người mới hay gặp
* **Lỗi:** Chạy lệnh `Get-WinEvent -LogName Security` bị báo lỗi đỏ *"Attempted to perform an unauthorized operation"*.
* **Nguyên nhân & Cách sửa:** Nhật ký **Security** chứa thông tin nhạy cảm nên người dùng thường (kể cả Admin chưa nâng quyền UAC) không đọc được. Hãy bấm chuột phải vào biểu tượng PowerShell → chọn **Run as administrator** và xác nhận hộp thoại UAC.
