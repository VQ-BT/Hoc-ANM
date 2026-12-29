# Môn 1 — Bài 1: Thành phần Phần cứng & Các loại Máy tính (04 Tiết)

> **Giảng viên:** GS.TS. An Ninh Mạng (>20 năm kinh nghiệm giảng dạy & thực chiến)  
> **Thời lượng:** 04 tiết (45 phút/tiết) | **Thời gian học dự kiến:** 02/01/2027 – 06/01/2027  
> **Tài liệu tham khảo chính:** *Computer Architecture: A Quantitative Approach (6th Ed.)*, *Operating Systems Security Basics (Purdue CS526)*, *Hive Security: UEFI Bootkits vs Firmware Implants (2026)*, *DFIR 2026*.

---

## 1. Mục tiêu bài học
Sau khi hoàn thành **04 tiết học** của Bài 1, học viên sẽ làm được các công việc cụ thể sau:
1. **Nhận diện và giải thích vai trò** của 5 thành phần phần cứng cốt lõi: Bo mạch chủ (Mainboard), CPU, RAM, Ổ lưu trữ (SSD/HDD) và Card mạng (NIC) dưới góc độ vận hành và bảo mật.
2. **Phân biệt chính xác** các tầng trong Tháp Phân cấp Bộ nhớ (Registers, L1/L2/L3 Cache, DRAM, Flash/HDD) về tốc độ, dung lượng, giá thành và tính chất bay hơi.
3. **Vận dụng quy tắc Thứ tự bay hơi (RFC 3227)** để quyết định thứ tự thu thập dữ liệu khi máy tính gặp sự cố an ninh mạng (tuyệt đối không rút điện trước khi dump RAM).
4. **Giải thích cơ chế tự bảo vệ phần cứng của CPU** thông qua Vòng đặc quyền (`Ring 3` User Mode, `Ring 0` Kernel Mode, `Ring -1` Hypervisor) và cổng kiểm soát `System Call`.
5. **Phân loại và đánh giá rủi ro bảo mật đặc thù** của 4 nhóm máy tính: Thiết bị di động (PMD), Máy trạm/PC (Workstation), Máy chủ (Server) và Máy tính nhúng/IoT.

---

## 2. Giải thích đời thường (Cho người mới hoàn toàn)
Trước khi bước vào các thuật ngữ kỹ thuật, hãy hình dung chiếc máy tính của bạn giống như một **căn bếp nhà hàng kết hợp với tòa nhà ngân hàng**:

### 2.1. Câu chuyện "Gian bếp nhà hàng" (5 linh kiện phần cứng)
* **Bo mạch chủ (Mainboard)** là **nền nhà, bàn bếp và hệ thống đường đi** nối mọi khu vực lại với nhau để đầu bếp và phụ bếp giao tiếp được.
* **CPU (Bộ xử lý trung tâm)** là **người đầu bếp trưởng**: trực tiếp đọc thực đơn (lệnh) và chế biến món ăn (tính toán).
* **RAM (Bộ nhớ ngắn hạn)** là **mặt bàn thớt đang thái đồ**: đặt nguyên liệu lên đây để thao tác cho nhanh, nhưng **tối đóng cửa tắt điện là dọn sạch trơn** (mất hết dữ liệu).
* **Ổ lưu trữ (SSD / HDD)** là **tủ đông và kho chứa đồ**: chứa hàng tấn nguyên liệu lâu dài, **mất điện vẫn còn nguyên**.
* **Card mạng (NIC)** là **cửa giao nhận hàng**: mọi nguyên liệu từ ngoài vào hay món ăn đưa ra đều phải đi qua cửa này.

### 2.2. Câu chuyện "Gia vị trên tay vs Tủ đông" (Tại sao RAM đắt và nhỏ hơn Ổ cứng?)
Nhiều bạn mới hay thắc mắc: *“RAM nhanh thế sao không làm RAM 1 TB thay ổ cứng luôn?”*
Hãy nhìn người đầu bếp: gia vị cầm sẵn trên tay (**Thanh ghi/Cache**) lấy mất 0.1 giây nhưng tay bé nên cầm được vài gam; mặt bàn thớt (**RAM**) rộng hơn nhưng đắt đỏ; tủ đông (**Ổ cứng**) chứa cả tấn đồ với giá rất rẻ. Trong thực tế, **1 GB RAM đắt gấp 8 đến 20 lần 1 GB ổ cứng SSD (Flash)** và đắt hơn ổ đĩa từ HDD hàng trăm lần. Vì vậy với cùng một số tiền, máy tính luôn có ổ cứng lớn gấp hàng chục lần RAM.

### 2.3. Câu chuyện "Sảnh Ngân hàng vs Kho tiền" (Vòng đặc quyền CPU)
Trong một ngân hàng, khách hàng (**ứng dụng ở Ring 3**) chỉ được đứng ở sảnh giao dịch, tuyệt đối không được tự mở cửa đi thẳng vào kho tiền hay tắt hệ thống báo động. Muốn rút tiền, khách hàng phải điền phiếu yêu cầu (**System Call**) đưa cho người quản lý có thẻ từ (**Hệ điều hành ở Ring 0**). Người quản lý kiểm tra hợp lệ mới vào kho lấy tiền đưa ra.

---

## 3. Bài giảng chi tiết (04 Tiết × 45 phút)

### Tiết 1: Bo mạch chủ (Mainboard), CPU & Kiến trúc Đa nhân
* **00–10 phút | Bo mạch chủ & Chipset:** Mainboard đóng vai trò xương sống vật lý kết nối CPU, RAM, khe mở rộng PCIe (cho card đồ họa, card mạng) và bus I/O. Trên Mainboard chứa chip **SPI Flash** lưu trữ **Firmware (UEFI/BIOS)** — phần mềm đầu tiên thức dậy khi bật nút nguồn, khởi tạo phần cứng trước khi gọi hệ điều hành.
* **10–30 phút | CPU & Đa nhân (Multicore):** CPU thực hiện chu kỳ *Nạp lệnh (Fetch) → Giải mã (Decode) → Thực thi (Execute)*. Các vi xử lý hiện đại tích hợp nhiều nhân trên một chip (ví dụ Intel Core i7-6700 có 4 nhân, mỗi nhân xử lý đồng thời nhiều luồng lệnh). CPU có 2 thành phần quan trọng cho bảo mật: **Thanh ghi (Registers)** giữ trạng thái lệnh tức thời và **MMU (Memory Management Unit)** quản lý ánh xạ địa chỉ bộ nhớ.
* **30–45 phút | Tác động An ninh mạng:** Nếu kẻ tấn công kiểm soát được chuỗi khởi động (Firmware trên Mainboard) hoặc khai thác lỗi phần cứng ở tầng CPU (như các cuộc tấn công kênh kề Speculative Execution), mọi lớp bảo mật của hệ điều hành phía trên đều có nguy cơ bị vượt mặt.

### Tiết 2: Tháp Phân cấp Bộ nhớ (Memory Hierarchy) & Thứ tự bay hơi (RFC 3227)
* **00–20 phút | 4 Tầng Bộ nhớ theo Giáo trình *Computer Architecture*:**
  Bộ nhớ được thiết kế theo nguyên lý cục bộ (dữ liệu vừa dùng hoặc nằm gần dữ liệu vừa dùng sẽ sớm được gọi lại):
  1. **Thanh ghi (Registers):** Công nghệ CMOS đa cổng nằm trong nhân CPU (`< 4 KiB`, tốc độ `0.1–0.2 ns`).
  2. **Bộ nhớ đệm (L1/L2/L3 Cache):** Công nghệ **SRAM** (6 transistor/bit), tích hợp trên chip CPU (`32 KiB – 8 MiB`, tốc độ `0.5–10 ns`), cực nhanh và không cần làm tươi.
  3. **Bộ nhớ chính (RAM):** Công nghệ **DRAM** (1 transistor + tụ điện/bit), dung lượng `< 1 TB`, tốc độ `30–150 ns`. Do tụ điện bị rò rỉ điện tích, DRAM phải được **làm tươi (refresh)** định kỳ (mỗi `64 ms`) và **mất toàn bộ dữ liệu khi ngắt điện (khả biến / volatile)**.
  4. **Ổ lưu trữ (SSD / HDD):** SSD dùng **Flash** (`50–200 µs`), HDD dùng **đĩa từ** (`5–10 ms`). Cả hai đều **phi khả biến (non-volatile)**, giữ nguyên dữ liệu khi tắt nguồn.
* **20–45 phút | Ứng dụng Điều tra số (DFIR — Chuẩn RFC 3227):**
  Khi máy tính bị xâm nhập, kỹ thuật viên bắt buộc tuân theo **Thứ tự bay hơi (Order of Volatility)** — thu thập thứ dễ biến mất nhất trước:
  `Thanh ghi & Cache CPU → Bộ nhớ RAM (Memory dump) → Trạng thái mạng đang mở → Ổ đĩa (Disk) → Nhật ký (Logs) → Bản sao lưu (Backups)`.
  *Nguyên tắc sống còn:* RAM chứa tiến trình đang chạy, khóa giải mã và mã độc không tệp (*fileless malware*). Tuyệt đối không rút điện tắt máy trước khi trích xuất RAM!

### Tiết 3: Cơ chế Tự bảo vệ Phần cứng của CPU (Protection Rings & System Call)
* **00–20 phút | Vòng Đặc quyền (CPU Modes):**
  Để ngăn một ứng dụng lỗi hoặc mã độc đọc trộm bộ nhớ của tiến trình khác, kiến trúc x86 phân chia đặc quyền theo vòng đồng tâm:
  * **Ring 0 (Kernel Mode / Supervisor Mode):** Quyền lực tối thượng thuộc về nhân Hệ điều hành (OS Kernel). Được phép chạy mọi lệnh phần cứng, bật/tắt ngắt (interrupts), cấu hình bảng phân trang (MMU) và đọc/ghi mọi vùng nhớ.
  * **Ring 3 (User Mode):** Nơi ứng dụng người dùng chạy (trình duyệt, Word, game). Bị giới hạn bộ nhớ, không thể chạy lệnh đặc quyền hay chạm trực tiếp vào phần cứng.
  * **Ring -1 (VMX Root Mode):** Chế độ phần cứng Intel VT-x / AMD-V bổ sung dưới Ring 0 để **Hypervisor** chạy và kiểm soát các máy ảo.
* **20–35 phút | Cổng System Call & Bit Chế độ (`mode bit`):**
  Khi ứng dụng ở Ring 3 (`mode bit = 1`) muốn đọc một file trên ổ đĩa, nó phải gọi **System Call**. CPU kích hoạt lệnh ngắt đặc biệt, lật `mode bit` từ `1` sang `0` để nhảy vào điểm kiểm soát cố định trong nhân OS. Nhân OS kiểm tra quyền hạn của tiến trình; nếu hợp lệ mới thực hiện hộ và trả `mode bit` về `1`.
* **35–45 phút | Bảo vệ Bộ nhớ giữa các Tiến trình:**
  Hệ điều hành kết hợp với phần cứng **MMU** cấp cho mỗi tiến trình một **Bảng phân trang (Page Table)** riêng, đảm bảo tiến trình A không thể đọc/ghi vào vùng RAM vật lý của tiến trình B.

### Tiết 4: Card mạng (NIC) & Phân loại 4 Nhóm Máy tính Thực tế
* **00–15 phút | Card mạng (NIC):** Là cầu nối giữa bộ nhớ máy tính và đường truyền mạng, sở hữu **địa chỉ MAC** vật lý (48-bit) duy nhất và chịu trách nhiệm đóng/mở khung dữ liệu (Frame).
* **15–35 phút | Phân loại 4 Nhóm Máy tính & Rủi ro Bảo mật:**
  1. **Thiết bị di động (PMD — Smartphone/Tablet):** RAM `1–8 GB`, bộ nhớ Flash, ưu tiên tiết kiệm pin và bảo mật sandbox từng app; rủi ro từ Wi-Fi công cộng, app giả mạo.
  2. **Máy trạm / PC (Workstation / Laptop):** RAM `8–64 GB`, SSD `256 GB–2 TB`, L1/L2/L3 Cache đầy đủ; mục tiêu hàng đầu của mã độc lừa đảo (Phishing), đánh cắp phiên đăng nhập.
  3. **Máy chủ (Server):** RAM `32–256+ GB` có tính năng **ECC** tự sửa lỗi bit, kết hợp SSD + HDD (`16–64 TB`), chạy 24/7 cung cấp dịch vụ; mục tiêu của tấn công từ chối dịch vụ (DDoS), khai thác lỗ hổng dịch vụ mạng và Ransomware.
  4. **Máy tính nhúng / IoT (Camera, Router, Thiết bị y tế):** Phần cứng tối giản, ít cập nhật firmware, thường dùng mật khẩu mặc định và dễ bị thu nạp vào mạng máy tính ma (**Botnet**).
* **35–45 phút | Tổng kết liên hệ sang Bài 2:** Các máy trạm (Client) và máy chủ (Server) giao tiếp qua Card mạng tạo nên xương sống của Internet — đó là nội dung Bài 2.

---

## 4. Phần mở rộng: Kinh nghiệm Thực tiễn của Chuyên gia An ninh mạng
Dưới đây là những bài học thực chiến đắt giá mà các chuyên gia DFIR và Red/Blue Team thường xuyên đối mặt trong giai đoạn 2024–2026:

1. **Bẫy chết người giữa "ESP Bootkit" và "Firmware Implant" (Hive Security, 2026):**
   Khi xử lý một máy chủ bị nhiễm mã độc khởi động, nhiều kỹ thuật viên mới lập tức thay ổ cứng mới và cài lại Windows vì nghĩ thế là sạch. Chuyên gia phân biệt rất rõ hai cấp độ:
   * **ESP Bootkit (như *BlackLotus*):** Nằm ở phân vùng khởi động **EFI System Partition** trên ổ đĩa — cài lại phân vùng OS nhưng quên xóa phân vùng ESP thì mã độc vẫn sống, nhưng thay ổ cứng mới sẽ hết.
   * **Firmware Implant (như *LoJax*):** Ghi thẳng vào chip **SPI Flash trên Mainboard**. Trong trường hợp này, dù bạn **thay ổ cứng mới hoàn toàn và cài lại hệ điều hành**, mã độc vẫn sống sót và lây nhiễm ngược lại ổ đĩa mới ngay ở lần bật nguồn tiếp theo! Cách khắc phục duy nhất là flash lại firmware sạch hoặc thay bo mạch chủ.
2. **Tấn công phần cứng & Giao diện DMA (Direct Memory Access):**
   Ở môi trường doanh nghiệp, chuyên gia luôn bật **IOMMU / Intel VT-d** trong UEFI và khóa cổng Thunderbolt/PCIe bên ngoài, ngăn kẻ gian cắm thiết bị phần cứng đọc trực tiếp bộ nhớ RAM mà không cần đi qua CPU.
3. **Lỗi "rút phích cắm" khi ứng phó sự cố:**
   Trong các cuộc điều tra Ransomware thực tế, sai lầm số 1 của bộ phận IT nội bộ là hoảng loạn tắt máy chủ. Việc này không chỉ làm mất vĩnh viễn khóa giải mã hoặc payload đang nằm trong RAM mà còn khiến điều tra viên mất sạch manh mối về cách kẻ tấn công lọt vào.

---

## 5. Tóm tắt Kiến thức Cốt lõi

### Bảng tổng hợp 5 Thành phần Phần cứng
| Thành phần | Ví dụ đời thường | Bản chất kỹ thuật | Ý nghĩa An ninh mạng |
| :--- | :--- | :--- | :--- |
| **Mainboard** | Nền nhà & đường đi | Kết nối linh kiện, chứa chip SPI Flash (UEFI) | Bảo vệ Firmware, bật Secure Boot chống Bootkit |
| **CPU** | Đầu bếp trưởng | Thực thi lệnh, chứa Registers, Cache, MMU | Phân tách quyền lực `Ring 0` vs `Ring 3` |
| **RAM (DRAM)** | Mặt bàn thớt | Bộ nhớ khả biến (`30–150 ns`), đắt gấp 8–20x Flash | Chứa tiến trình sống & fileless malware; cứu trước theo RFC 3227 |
| **SSD / HDD** | Tủ đông / Kho chứa | Phi khả biến (`50 µs – 10 ms`), dung lượng lớn | Lưu hệ điều hành, log, bằng chứng dài hạn |
| **Card mạng (NIC)** | Cửa giao nhận hàng | Cổng vật lý có địa chỉ MAC | Điểm kiểm soát gói tin ra/vào, giám sát IDS/Firewall |

### Sơ đồ luồng chuyển quyền từ Ứng dụng xuống Phần cứng
```text
[Ứng dụng (Ring 3, mode bit = 1)]
        │  Yêu cầu đọc file / mở mạng
        ▼
[Cổng kiểm soát: System Call (Ngắt phần cứng)] ──► Kiểm tra quyền truy cập
        │  Lật mode bit: 1 ──► 0
        ▼
[Nhân Hệ điều hành (Ring 0, mode bit = 0)] ──────► Điều khiển MMU / Driver / Ổ đĩa
        │  Hoàn tất, trả kết quả & lật mode bit: 0 ──► 1
        ▼
[Ứng dụng (Ring 3)]
```

---

## 6. Bài tập Kiểm tra

**Câu 1:** Trong kiến trúc máy tính, vì sao với cùng một mức chi phí sản xuất, dung lượng **RAM (DRAM)** luôn nhỏ hơn rất nhiều so với dung lượng **Ổ cứng SSD (Flash)**?
* A. Vì RAM chỉ lưu được tối đa 4 GB dữ liệu.
* B. Vì bộ nhớ Flash (SSD) rẻ hơn DRAM khoảng 8–20 lần trên mỗi byte, nên cùng số tiền sẽ mua được dung lượng SSD lớn hơn hẳn.
* C. Vì RAM là bộ nhớ phi khả biến nên khó chế tạo dung lượng lớn.
* D. Vì CPU không cho phép gắn RAM quá 16 GB.

**Câu 2:** Theo chuẩn **RFC 3227 (Thứ tự bay hơi dữ liệu)** trong điều tra số, khi phát hiện máy chủ đang bị tấn công, dữ liệu nào sau đây phải được thu thập **TRƯỚC** khi sao chép ổ cứng?
* A. Bản sao lưu (Backup) tuần trước.
* B. Nhật ký hệ thống (Logs) lưu trên đĩa.
* C. Thanh ghi/Cache CPU, Bộ nhớ RAM (Memory dump) và Trạng thái kết nối mạng hiện tại.
* D. Phân vùng dữ liệu người dùng trên HDD.

**Câu 3:** Một ứng dụng nghe nhạc bị chèn mã độc đang chạy ở **Ring 3 (User Mode)** muốn trực tiếp tắt hệ thống ngắt (interrupts) của CPU và đọc vùng nhớ của trình duyệt Chrome đang mở. Điều gì xảy ra?
* A. Ứng dụng thực hiện thành công vì chúng chạy chung một thanh RAM.
* B. CPU và MMU chặn lại ngay lập tức vì Ring 3 bị giới hạn đặc quyền và mỗi tiến trình có bảng phân trang tách biệt.
* C. Ứng dụng tự chuyển `mode bit` từ 1 sang 0 để chiếm quyền.
* D. Chỉ bị chặn nếu người dùng tắt mạng Internet.

**Câu 4:** Trong phân tích sự cố UEFI gần đây, sự khác biệt lớn nhất về khả năng tồn tại giữa **ESP Bootkit (BlackLotus)** và **Firmware Implant (LoJax)** là gì?
* A. BlackLotus nằm trên SPI Flash bo mạch chủ, còn LoJax nằm trên ổ cứng.
* B. LoJax nằm trong chip SPI Flash của Mainboard nên sống sót ngay cả khi thay ổ cứng mới; còn BlackLotus nằm trên phân vùng EFI của ổ đĩa.
* C. Cả hai đều tự động bị xóa khi khởi động lại máy.
* D. Cả hai đều chỉ lây nhiễm được trên thiết bị di động.

**Câu 5:** Thiết bị nào trong 4 nhóm máy tính thường được trang bị **RAM ECC** (tự sửa lỗi bit) và kết hợp giữa SSD tốc độ cao với HDD dung lượng hàng chục Terabyte?
* A. Thiết bị di động (PMD)
* B. Máy tính nhúng (IoT)
* C. Máy chủ (Server)
* D. Máy tính bảng

### Đáp án & Giải thích
1. **B** — DRAM đắt hơn bộ nhớ Flash từ 8–20 lần trên mỗi đơn vị dung lượng, nên cùng ngân sách thì ổ SSD/HDD luôn lớn hơn RAM nhiều lần.
2. **C** — Theo RFC 3227, thứ tự ưu tiên từ dễ mất nhất là: Thanh ghi/Cache → RAM → Trạng thái mạng → Ổ đĩa → Log → Backup.
3. **B** — CPU chỉ cho phép Ring 0 thao tác ngắt và MMU; mọi tiến trình ở Ring 3 bị cô lập không gian nhớ và phải xin phép qua System Call.
4. **B** — LoJax ghi thẳng vào chip SPI Flash trên Mainboard nên sống sót qua cả việc thay ổ đĩa cứng, khác với Bootkit nằm trên phân vùng ESP của ổ đĩa.
5. **C** — Server cần hoạt động liên tục 24/7 với độ tin cậy cao (ECC) và lưu trữ lớn nên kết hợp SSD + HDD.

---

## 7. Hướng dẫn Thực hành / Lab (Kiểm tra Phần cứng & Bật Ảo hóa)

### Bước 1: Quan sát CPU, RAM, Ổ đĩa và Tiến trình đang chạy
* **Trên Windows:** Nhấn tổ hợp phím `Ctrl + Shift + Esc` để mở **Task Manager** → Chọn tab **Performance**.
  * Quan sát số lượng *Cores / Logical processors* (CPU), dung lượng *Memory* (RAM) và loại ổ đĩa (*SSD/HDD*).
  * Kiểm tra dòng **Virtualization:** phải hiển thị `Enabled` (đã bật Intel VT-x hoặc AMD-V để phục vụ bài Lab máy ảo).
* **Trên Linux (hoặc máy ảo Ubuntu/Kali):** Mở Terminal và gõ 3 lệnh sau:
  ```bash
  lscpu | grep -E "Model name|CPU\(s\)|Virtualization"
  free -h
  lsblk
  ```

### Bước 2: Kết quả mong đợi
* Lệnh `lscpu` hiển thị tên CPU, số luồng và dòng `Virtualization: VT-x` (hoặc `AMD-V`).
* Lệnh `free -h` hiển thị tổng dung lượng RAM đang dùng / còn trống (tính theo GiB).
* Lệnh `lsblk` liệt kê các ổ đĩa vật lý (`nvme0n1` hoặc `sda`) và các phân vùng bên trong (bao gồm phân vùng `/boot/efi` nếu dùng UEFI).

### Bước 3: Lỗi người mới hay gặp & Cách xử lý
* **Lỗi:** Khi cài máy ảo ở bài sau gặp thông báo *"VT-x is disabled in the BIOS"* hoặc không chọn được hệ điều hành 64-bit.
* **Nguyên nhân & Cách sửa:** Tính năng ảo hóa phần cứng (`Ring -1`) đang bị tắt trên Mainboard. Hãy khởi động lại máy tính, nhấn `F2` / `Del` / `F10` (tùy hãng) để vào **UEFI/BIOS Setup**, tìm mục **Intel Virtualization Technology (VT-x)** hoặc **SVM Mode (AMD)** chuyển sang **Enabled**, đồng thời kiểm tra **Secure Boot** đang bật để bảo vệ chuỗi khởi động.
