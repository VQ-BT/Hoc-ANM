import { LessonItem } from '../types/curriculum';

export const LESSONS_M1_M2: Record<string, LessonItem> = {
  'm1-b1': {
    id: 'm1-b1',
    moduleId: 'm1',
    lessonCode: 'Bài 1.1',
    title: 'Thành phần Phần cứng & Các loại Máy tính (Mainboard, CPU, RAM, Lưu trữ, NIC)',
    periods: 4,
    schedule: '02/01 – 06/01/2027',
    pdfPages: 'Trang 4–9',
    sources:
      'Computer Architecture: A Quantitative Approach (6th Ed.), Purdue CS526, Hive Security: UEFI Bootkits vs Firmware Implants (2026), DFIR 2026',
    summary:
      'Giải phẫu 5 thành phần phần cứng cốt lõi (Mainboard, CPU, RAM, SSD/HDD, NIC), tháp phân cấp bộ nhớ, quy tắc Thứ tự bay hơi (RFC 3227), vòng đặc quyền CPU (Ring 3 / Ring 0 / Ring -1) và rủi ro bảo mật của 4 nhóm máy tính thực tế.',
    objectives: [
      'Nhận diện và giải thích vai trò của 5 thành phần phần cứng cốt lõi: Bo mạch chủ (Mainboard), CPU, RAM, Ổ lưu trữ (SSD/HDD) và Card mạng (NIC) dưới góc độ vận hành và bảo mật.',
      'Phân biệt chính xác các tầng trong Tháp Phân cấp Bộ nhớ (Registers, L1/L2/L3 Cache, DRAM, Flash/HDD) về tốc độ, dung lượng, giá thành và tính chất bay hơi.',
      'Vận dụng quy tắc Thứ tự bay hơi (RFC 3227) để quyết định thứ tự thu thập dữ liệu khi máy tính gặp sự cố an ninh mạng (tuyệt đối không rút điện trước khi dump RAM).',
      'Giải thích cơ chế tự bảo vệ phần cứng của CPU thông qua Vòng đặc quyền (Ring 3 User Mode, Ring 0 Kernel Mode, Ring -1 Hypervisor) và cổng kiểm soát System Call.',
      'Phân loại và đánh giá rủi ro bảo mật đặc thù của 4 nhóm máy tính: Thiết bị di động (PMD), Máy trạm/PC (Workstation), Máy chủ (Server) và Máy tính nhúng/IoT.',
    ],
    analogies: [
      {
        title: 'Câu chuyện "Gian bếp nhà hàng" (5 linh kiện phần cứng)',
        body: 'Mainboard là nền nhà, bàn bếp và đường đi nối mọi khu vực. CPU là người đầu bếp trưởng trực tiếp đọc lệnh và chế biến. RAM là mặt bàn thớt thao tác nhanh nhưng tối tắt điện là dọn sạch trơn (mất dữ liệu). SSD/HDD là tủ đông chứa đồ lâu dài, mất điện vẫn còn nguyên. Card mạng (NIC) là cửa giao nhận hàng ra/vào bên ngoài.',
      },
      {
        title: 'Câu chuyện "Gia vị trên tay vs Tủ đông" (Tại sao RAM đắt và nhỏ hơn ổ cứng?)',
        body: 'Gia vị cầm sẵn trên tay (Thanh ghi/Cache) lấy cực nhanh nhưng cầm được ít; mặt bàn thớt (RAM) rộng hơn nhưng đắt đỏ; tủ đông (ổ cứng) chứa cả tấn đồ giá rẻ. Thực tế, 1 GB RAM đắt gấp 8–20 lần 1 GB SSD Flash và đắt hơn HDD hàng trăm lần.',
      },
      {
        title: 'Câu chuyện "Sảnh Ngân hàng vs Kho tiền" (Vòng đặc quyền CPU)',
        body: 'Khách hàng (ứng dụng ở Ring 3) chỉ được đứng ở sảnh giao dịch, không được tự mở cửa vào kho tiền. Muốn rút tiền, khách phải điền phiếu yêu cầu (System Call) đưa người quản lý có thẻ từ (Hệ điều hành ở Ring 0) kiểm tra hợp lệ rồi mới thực hiện hộ.',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Bo mạch chủ (Mainboard), CPU & Kiến trúc Đa nhân',
        body: 'Mainboard là xương sống vật lý kết nối CPU, khe RAM, khe mở rộng PCIe và bus I/O, đồng thời chứa chip SPI Flash lưu trữ Firmware (UEFI/BIOS) — phần mềm đầu tiên thức dậy khi bật nguồn. CPU thực hiện chu kỳ Fetch → Decode → Execute trên nhiều nhân song song.',
        bullets: [
          'Registers (Thanh ghi) giữ trạng thái lệnh tức thời và MMU (Memory Management Unit) quản lý ánh xạ địa chỉ bộ nhớ.',
          'Nếu kẻ tấn công kiểm soát được chuỗi khởi động (Firmware/UEFI trên Mainboard) hoặc khai thác lỗi kênh kề CPU (Speculative Execution), mọi lớp bảo mật phía trên đều có nguy cơ bị vượt mặt.',
        ],
      },
      {
        heading: 'Tiết 2: Tháp Phân cấp Bộ nhớ & Thứ tự bay hơi (RFC 3227)',
        body: 'Bộ nhớ được thiết kế theo nguyên lý cục bộ (dữ liệu vừa dùng hoặc nằm gần sẽ sớm được gọi lại). Khi sự cố xảy ra, chuyên viên DFIR phải tuân thủ nghiêm ngặt quy tắc Order of Volatility (RFC 3227) — thu thập thứ dễ biến mất nhất trước.',
        bullets: [
          'Thanh ghi (Registers): CMOS đa cổng trong nhân CPU (< 4 KiB, tốc độ 0.1–0.2 ns).',
          'Cache L1/L2/L3: SRAM (6 transistor/bit), trên chip CPU (32 KiB–8 MiB, 0.5–10 ns), không cần làm tươi.',
          'RAM chính (DRAM): 1 transistor + tụ điện (< 1 TB, 30–150 ns), làm tươi mỗi 64 ms và khả biến (mất sạch khi mất điện).',
          'Ổ lưu trữ SSD/HDD: SSD Flash (50–200 µs), HDD đĩa từ (5–10 ms) — phi khả biến (non-volatile).',
          'Thứ tự RFC 3227: Thanh ghi & Cache → RAM (Memory dump) → Trạng thái mạng đang mở → Ổ đĩa (Disk) → Nhật ký (Logs) → Bản sao lưu (Backups).',
        ],
      },
      {
        heading: 'Tiết 3: Cơ chế Tự bảo vệ Phần cứng (Protection Rings & System Call)',
        body: 'Kiến trúc x86 chia đặc quyền theo vòng đồng tâm để ngăn ứng dụng lỗi hoặc mã độc đọc trộm bộ nhớ tiến trình khác.',
        bullets: [
          'Ring 0 (Kernel Mode / Supervisor Mode): Quyền lực tối thượng của nhân OS — chạy mọi lệnh phần cứng, bật/tắt ngắt (interrupts), cấu hình MMU và đọc/ghi mọi vùng nhớ.',
          'Ring 3 (User Mode): Ứng dụng người dùng (trình duyệt, Word, game). Bị giới hạn bộ nhớ, không thể chạm trực tiếp phần cứng.',
          'Ring -1 (VMX Root Mode): Chế độ Intel VT-x / AMD-V bổ sung dưới Ring 0 để Hypervisor chạy và kiểm soát các máy ảo.',
          'Cổng System Call: Khi app Ring 3 (mode bit = 1) cần đọc file/mở mạng, CPU lật mode bit sang 0 để nhân OS kiểm tra quyền rồi trả về 1 khi hoàn tất.',
          'MMU cấp cho mỗi tiến trình một Bảng phân trang (Page Table) riêng, đảm bảo tiến trình A không thể đọc/ghi vào RAM của tiến trình B.',
        ],
      },
      {
        heading: 'Tiết 4: Card mạng (NIC) & Phân loại 4 Nhóm Máy tính Thực tế',
        body: 'Card mạng (NIC) mang địa chỉ MAC vật lý 48-bit duy nhất, chịu trách nhiệm đóng/mở khung dữ liệu (Frame) giữa bộ nhớ máy tính và đường truyền mạng.',
        bullets: [
          'Thiết bị di động (PMD): RAM 1–8 GB, bộ nhớ Flash, sandbox từng app; rủi ro từ Wi-Fi công cộng và app giả mạo.',
          'Máy trạm / PC (Workstation/Laptop): RAM 8–64 GB, SSD 256 GB–2 TB; mục tiêu hàng đầu của Phishing và đánh cắp phiên đăng nhập.',
          'Máy chủ (Server): RAM 32–256+ GB có ECC tự sửa lỗi bit, SSD + HDD 16–64 TB, chạy 24/7; mục tiêu DDoS, khai thác dịch vụ mạng và Ransomware.',
          'Máy tính nhúng / IoT (Camera, Router, y tế): Phần cứng tối giản, ít cập nhật firmware, mật khẩu mặc định, dễ bị gom vào Botnet.',
        ],
      },
    ],
    expertInsights: [
      {
        title: 'Bẫy chết người giữa "ESP Bootkit" và "Firmware Implant" (Hive Security, 2026)',
        body: 'ESP Bootkit (như BlackLotus) nằm ở phân vùng khởi động EFI System Partition trên ổ đĩa — quên xóa phân vùng ESP thì vẫn sống, nhưng thay ổ cứng mới sẽ hết. Ngược lại, Firmware Implant (như LoJax) ghi thẳng vào chip SPI Flash trên Mainboard: dù thay ổ cứng mới và cài lại OS, mã độc vẫn sống sót và lây ngược lại! Cách khắc phục duy nhất là flash lại firmware sạch hoặc thay bo mạch chủ.',
      },
      {
        title: 'Tấn công phần cứng & Giao diện DMA (Direct Memory Access)',
        body: 'Ở môi trường doanh nghiệp, chuyên gia luôn bật IOMMU / Intel VT-d trong UEFI và khóa cổng Thunderbolt/PCIe bên ngoài, ngăn kẻ gian cắm thiết bị phần cứng đọc trực tiếp RAM mà không đi qua CPU.',
      },
      {
        title: 'Lỗi "rút phích cắm" khi ứng phó sự cố',
        body: 'Sai lầm số 1 khi gặp Ransomware là hoảng loạn tắt máy chủ. Việc này làm mất vĩnh viễn khóa giải mã, payload fileless trong RAM và toàn bộ manh mối điều tra ban đầu.',
      },
    ],
    summaryTableTitle: 'Bảng tổng hợp 5 Thành phần Phần cứng',
    summaryTable: {
      headers: ['Thành phần', 'Ví dụ đời thường', 'Bản chất kỹ thuật', 'Ý nghĩa An ninh mạng'],
      rows: [
        ['Mainboard', 'Nền nhà & đường đi', 'Kết nối linh kiện, chip SPI Flash (UEFI)', 'Bảo vệ Firmware, bật Secure Boot chống Bootkit'],
        ['CPU', 'Đầu bếp trưởng', 'Thực thi lệnh, Registers, Cache, MMU', 'Phân tách quyền lực Ring 0 vs Ring 3'],
        ['RAM (DRAM)', 'Mặt bàn thớt', 'Khả biến (30–150 ns), đắt gấp 8–20x Flash', 'Chứa tiến trình sống & fileless; cứu trước theo RFC 3227'],
        ['SSD / HDD', 'Tủ đông / Kho chứa', 'Phi khả biến (50 µs – 10 ms), dung lượng lớn', 'Lưu hệ điều hành, log, bằng chứng dài hạn'],
        ['Card mạng (NIC)', 'Cửa giao nhận hàng', 'Cổng vật lý có địa chỉ MAC', 'Kiểm soát gói tin ra/vào, giám sát IDS/Firewall'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ luồng chuyển quyền từ Ứng dụng xuống Phần cứng',
      content: `[Ứng dụng (Ring 3, mode bit = 1)]
        │  Yêu cầu đọc file / mở mạng
        ▼
[Cổng kiểm soát: System Call (Ngắt phần cứng)] ──► Kiểm tra quyền truy cập
        │  Lật mode bit: 1 ──► 0
        ▼
[Nhân Hệ điều hành (Ring 0, mode bit = 0)] ──────► Điều khiển MMU / Driver / Ổ đĩa
        │  Hoàn tất, trả kết quả & lật mode bit: 0 ──► 1
        ▼
[Ứng dụng (Ring 3)]`,
    },
    inlineQuiz: [
      {
        id: 'm1-b1-q1',
        question: 'Vì sao với cùng một mức chi phí sản xuất, dung lượng RAM (DRAM) luôn nhỏ hơn rất nhiều so với dung lượng ổ cứng SSD (Flash)?',
        options: [
          'Vì RAM chỉ lưu được tối đa 4 GB dữ liệu.',
          'Vì bộ nhớ Flash (SSD) rẻ hơn DRAM khoảng 8–20 lần trên mỗi byte, nên cùng số tiền sẽ mua được dung lượng SSD lớn hơn hẳn.',
          'Vì RAM là bộ nhớ phi khả biến nên khó chế tạo dung lượng lớn.',
          'Vì CPU không cho phép gắn RAM quá 16 GB.',
        ],
        correctIndex: 1,
        explanation: 'DRAM đắt hơn bộ nhớ Flash từ 8–20 lần trên mỗi đơn vị dung lượng, nên cùng ngân sách thì ổ SSD/HDD luôn lớn hơn RAM nhiều lần.',
      },
      {
        id: 'm1-b1-q2',
        question: 'Theo chuẩn RFC 3227 (Thứ tự bay hơi dữ liệu) trong điều tra số, khi phát hiện máy chủ đang bị tấn công, dữ liệu nào phải được thu thập TRƯỚC khi sao chép ổ cứng?',
        options: [
          'Bản sao lưu (Backup) tuần trước.',
          'Nhật ký hệ thống (Logs) lưu trên đĩa.',
          'Thanh ghi/Cache CPU, Bộ nhớ RAM (Memory dump) và Trạng thái kết nối mạng hiện tại.',
          'Phân vùng dữ liệu người dùng trên HDD.',
        ],
        correctIndex: 2,
        explanation: 'Theo RFC 3227, thứ tự ưu tiên từ dễ mất nhất là: Thanh ghi/Cache → RAM → Trạng thái mạng → Ổ đĩa → Log → Backup.',
      },
      {
        id: 'm1-b1-q3',
        question: 'Một ứng dụng nghe nhạc bị chèn mã độc đang chạy ở Ring 3 (User Mode) muốn trực tiếp tắt ngắt (interrupts) của CPU và đọc vùng nhớ trình duyệt Chrome. Điều gì xảy ra?',
        options: [
          'Ứng dụng thực hiện thành công vì chúng chạy chung một thanh RAM.',
          'CPU và MMU chặn lại ngay lập tức vì Ring 3 bị giới hạn đặc quyền và mỗi tiến trình có bảng phân trang tách biệt.',
          'Ứng dụng tự chuyển mode bit từ 1 sang 0 để chiếm quyền.',
          'Chỉ bị chặn nếu người dùng tắt mạng Internet.',
        ],
        correctIndex: 1,
        explanation: 'CPU chỉ cho phép Ring 0 thao tác ngắt và MMU; mọi tiến trình ở Ring 3 bị cô lập không gian nhớ và phải xin phép qua System Call.',
      },
      {
        id: 'm1-b1-q4',
        question: 'Sự khác biệt lớn nhất về khả năng tồn tại giữa ESP Bootkit (BlackLotus) và Firmware Implant (LoJax) là gì?',
        options: [
          'BlackLotus nằm trên SPI Flash bo mạch chủ, còn LoJax nằm trên ổ cứng.',
          'LoJax nằm trong chip SPI Flash của Mainboard nên sống sót ngay cả khi thay ổ cứng mới; còn BlackLotus nằm trên phân vùng EFI của ổ đĩa.',
          'Cả hai đều tự động bị xóa khi khởi động lại máy.',
          'Cả hai đều chỉ lây nhiễm được trên thiết bị di động.',
        ],
        correctIndex: 1,
        explanation: 'LoJax ghi thẳng vào chip SPI Flash trên Mainboard nên sống sót qua cả việc thay ổ đĩa cứng, khác với Bootkit nằm trên phân vùng ESP của ổ đĩa.',
      },
      {
        id: 'm1-b1-q5',
        question: 'Thiết bị nào thường được trang bị RAM ECC (tự sửa lỗi bit) và kết hợp SSD tốc độ cao với HDD dung lượng hàng chục Terabyte?',
        options: ['Thiết bị di động (PMD)', 'Máy tính nhúng (IoT)', 'Máy chủ (Server)', 'Máy tính bảng'],
        correctIndex: 2,
        explanation: 'Server cần hoạt động liên tục 24/7 với độ tin cậy cao (ECC) và lưu trữ lớn nên kết hợp SSD + HDD.',
      },
    ],
    labGuide: {
      title: 'Kiểm tra Phần cứng & Bật Ảo hóa',
      steps: [
        {
          title: 'Bước 1: Quan sát CPU, RAM, Ổ đĩa trên Windows & Linux',
          description:
            'Trên Windows, nhấn Ctrl + Shift + Esc mở Task Manager → tab Performance để kiểm tra Cores/Logical processors, Memory, loại ổ đĩa và dòng Virtualization phải là Enabled. Trên Linux, chạy 3 lệnh sau:',
          code: {
            label: 'Kiểm tra CPU, ảo hóa, RAM và ổ đĩa trên Linux',
            code: 'lscpu | grep -E "Model name|CPU\\(s\\)|Virtualization"\nfree -h\nlsblk',
          },
        },
      ],
      expectedOutput: [
        'Lệnh lscpu hiển thị tên CPU, số luồng và dòng Virtualization: VT-x (hoặc AMD-V).',
        'Lệnh free -h hiển thị tổng dung lượng RAM đang dùng / còn trống (tính theo GiB).',
        'Lệnh lsblk liệt kê các ổ đĩa vật lý (nvme0n1 hoặc sda) và phân vùng bên trong (bao gồm /boot/efi nếu dùng UEFI).',
      ],
      commonMistakes: [
        {
          mistake: 'Khi cài máy ảo gặp lỗi "VT-x is disabled in the BIOS" hoặc không chọn được hệ điều hành 64-bit.',
          fix: 'Khởi động lại máy, nhấn F2/Del/F10 vào UEFI/BIOS Setup → bật Intel Virtualization Technology (VT-x) hoặc SVM Mode (AMD) sang Enabled, đồng thời đảm bảo Secure Boot đang bật.',
        },
      ],
    },
    exercise:
      'Tính tỷ lệ chênh lệch tốc độ giữa L1 Cache (1 ns) và HDD (10 ms). Giải thích vì sao ứng dụng ở Ring 3 bị crash không làm sập cả hệ điều hành, và tại sao không tắt nguồn ngay khi nghi nhiễm mã độc.',
    solution:
      'Chênh lệch L1 (1 ns) vs HDD (10 ms = 10.000.000 ns) là 10 triệu lần. Ring 3 bị cô lập bộ nhớ ảo qua MMU nên Kernel chỉ thu hồi tiến trình lỗi. Không tắt nguồn ngay vì dữ liệu RAM (tiến trình ẩn, khóa giải mã, kết nối mạng) sẽ mất vĩnh viễn.',
  },

  'm1-b2': {
    id: 'm1-b2',
    moduleId: 'm1',
    lessonCode: 'Bài 1.2',
    title: 'Mô hình Client–Server trong Vận hành Internet',
    periods: 3,
    schedule: '07/01 – 10/01/2027',
    pdfPages: 'Trang 9–12',
    sources:
      'MDN: How the web works, MDN: What is a web server?, Computer Networks (5th Ed.) — Tanenbaum, Real Python: Socket Programming',
    summary:
      'Phân biệt vai trò Client và Server, vòng đời Request–Response, Static vs Dynamic Web Server, kiến trúc Reverse Proxy/Load Balancer và nguyên tắc vàng "Never Trust the Client".',
    objectives: [
      'Phân biệt rạch ròi vai trò giữa Client (Máy khách) và Server (Máy chủ) trong mọi giao dịch trên mạng nội bộ và Internet.',
      'Mô tả trọn vẹn vòng đời một yêu cầu (Request–Response) từ lúc gõ tên miền đến khi nhận được kết quả.',
      'Phân biệt Static Web Server (máy chủ tĩnh) và Dynamic Web Server (kèm Application Server & Database).',
      'Nhận diện các nguyên tắc bảo mật cốt lõi: "Never trust the client", bảo vệ tính sẵn sàng, che giấu phiên bản phần mềm.',
      'Thực hành tự kiểm tra kết nối Client–Server bằng dòng lệnh (curl, ss) và hiểu tiến trình lắng nghe trên Port.',
    ],
    analogies: [
      {
        title: 'Đi ăn tại nhà hàng (Client vs Server)',
        body: 'Client là bạn (thực khách) ngồi ở bàn gửi yêu cầu (Request) gọi món qua Chrome/App. Server là nhà hàng (bếp + quầy thu ngân) mở 24/7 lắng nghe, chế biến và trả lại kết quả (Response).',
      },
      {
        title: 'Máy bán nước tự động (Static) vs Bếp nấu theo yêu cầu (Dynamic)',
        body: 'Static Server giống máy bán nước: có chai nào trong tủ đưa nguyên chai đó ra, ai bấm cũng giống hệt nhau. Dynamic Server giống bếp nhà hàng có kho nguyên liệu (Database): lấy đúng dữ liệu tài khoản của riêng bạn rồi tổng hợp thành trang web mới.',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Kiến trúc Client–Server & Quy trình 4 bước',
        body: 'Một máy tính có thể vừa làm Client (mở Chrome lướt web) vừa làm Server (bật SSH hoặc Web Server nội bộ). Server phục vụ hàng nghìn Client cùng lúc nhờ Socket (cặp IP:Port) và I/O bất đồng bộ.',
        bullets: [
          'Bước 1: Client tra cứu địa chỉ IP của Server qua DNS (như tra danh bạ).',
          'Bước 2: Client mở kết nối mạng tới đúng IP và Port qua TCP/IP.',
          'Bước 3: Client gửi thông điệp Request (yêu cầu).',
          'Bước 4: Server xử lý và gửi lại thông điệp Response (ví dụ 200 OK kèm nội dung).',
        ],
      },
      {
        heading: 'Tiết 2: Static vs Dynamic Web Server, Reverse Proxy & Load Balancer',
        body: 'Doanh nghiệp lớn không để người dùng nối thẳng vào máy chủ dữ liệu gốc mà đặt Reverse Proxy / Load Balancer ở mặt tiền làm "lễ tân" lọc lưu lượng bất thường và chia tải xuống cụm Backend phía sau.',
        bullets: [
          'Static Web Server: Phần cứng + HTTP Server (Nginx, Apache) trả nguyên tệp HTML/CSS/ảnh/PDF.',
          'Dynamic Web Server: Thêm Application Server (Python, Node.js, PHP, Java) và Database (PostgreSQL, MySQL).',
          'Điểm yếu kiến trúc: Nếu Server quá tải, toàn bộ Client mất kết nối; nếu Server tin mù quáng dữ liệu Client gửi lên, Database sẽ gặp rủi ro.',
        ],
      },
      {
        heading: 'Tiết 3: Nguyên tắc "Never Trust the Client" & Bề mặt rủi ro',
        body: 'Mọi thứ chạy trên máy Client (trình duyệt, JavaScript, app) đều nằm trong quyền kiểm soát của người dùng cuối. Vì vậy mọi kiểm tra xác thực, phân quyền, tính đơn giá bắt buộc phải thực hiện lại trên Server.',
        bullets: [
          'Rủi ro phía Server: Mở thừa Port, phần mềm lỗi thời, lộ phiên bản qua Response Header, lỗi logic Backend hoặc SQLi.',
          'Rủi ro phía Client: Truy cập nhầm trang Phishing hoặc trình duyệt thiếu bản vá bảo mật.',
        ],
      },
    ],
    expertInsights: [
      {
        title: 'Sai lầm phổ biến: "Kiểm tra dữ liệu ở Frontend là đủ"',
        body: 'Nhiều web thương mại điện tử chỉ dùng JavaScript kiểm tra số lượng/giá tiền nhưng quên kiểm tra lại ở Backend. Khi gửi thẳng HTTP Request bằng dòng lệnh, mọi kiểm tra ở trình duyệt đều bị bỏ qua.',
      },
      {
        title: 'Thiệt hại dây chuyền từ một Server thiếu bản vá',
        body: 'Các sự cố gián đoạn lớn (như Internet Archive cuối 2024 hay lỗ hổng máy chủ nội bộ 2025) cho thấy tầm quan trọng của vá lỗi định kỳ, phân tách mạng và đặt Reverse Proxy/WAF phía trước ứng dụng.',
      },
      {
        title: 'Ẩn danh tính Server & Thu nhỏ bề mặt tiếp xúc',
        body: 'Blue Team luôn tắt hiển thị phiên bản phần mềm trong HTTP Header (server_tokens off; trên Nginx) và không mở cổng quản trị (SSH/RDP/Database) ra Internet công cộng mà buộc đi qua VPN.',
      },
    ],
    summaryTableTitle: 'Bảng phân biệt Static Server vs Dynamic Server',
    summaryTable: {
      headers: ['Tiêu chí', 'Static Web Server', 'Dynamic Web Server'],
      rows: [
        ['Thành phần', 'Phần cứng + HTTP Server (Nginx, Apache)', 'HTTP Server + Application Server + Database'],
        ['Nội dung trả về', 'File tĩnh có sẵn (HTML, CSS, ảnh), mọi người nhận giống nhau', 'Nội dung tạo tự động theo từng người dùng/yêu cầu'],
        ['Trọng tâm bảo vệ', 'Bảo vệ file cấu hình, chống quá tải dịch vụ', 'Kiểm tra đầu vào Database, phân quyền chặt chẽ trên Server'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ luồng Giao tiếp Client – Dynamic Server',
      content: `[Client (Trình duyệt / App)]
   │  1. Hỏi IP qua DNS -> Lấy IP của Server
   │  2. Gửi Request (VD: GET /home, gửi kèm Cookie/Token)
   ▼
[Reverse Proxy / Web Server (Nginx/Apache - Cổng 80/443)]
   │  3. Chuyển yêu cầu động vào trong
   ▼
[Application Server (Python / Node.js / PHP)] ◄──► [Database (SQL/NoSQL)]
   │  4. Kiểm tra quyền (Never trust client!) & tạo trang HTML/JSON
   ▼
[Response (Mã 200 OK + Nội dung)] ──► Trả về hiển thị cho Client`,
    },
    inlineQuiz: [
      {
        id: 'm1-b2-q1',
        question: 'Trong mô hình Client–Server, phát biểu nào sau đây là ĐÚNG?',
        options: [
          'Server luôn là bên chủ động gọi kết nối tới Client trước.',
          'Client chủ động gửi Request tới địa chỉ IP và Port mà Server đang lắng nghe, và Server trả lại Response.',
          'Một máy tính không bao giờ có thể vừa đóng vai trò Client vừa đóng vai trò Server.',
          'Mọi xử lý kiểm tra quyền hạn chỉ cần làm ở Client là đủ an toàn.',
        ],
        correctIndex: 1,
        explanation: 'Client là bên khởi tạo yêu cầu (Request), Server luôn lắng nghe trên IP:Port để xử lý và trả phản hồi (Response).',
      },
      {
        id: 'm1-b2-q2',
        question: 'Thành phần nào bắt buộc có thêm ở Dynamic Web Server so với Static Web Server để hiển thị số dư riêng của từng người dùng?',
        options: [
          'Chỉ cần Card mạng tốc độ cao hơn.',
          'Application Server (xử lý logic) và Database (lưu trữ dữ liệu).',
          'Chỉ cần trình duyệt Chrome của người dùng.',
          'Bắt buộc phải tắt Firewall.',
        ],
        correctIndex: 1,
        explanation: 'Dynamic Web Server cần Application Server chạy logic và Database truy xuất dữ liệu cá nhân hóa.',
      },
      {
        id: 'm1-b2-q3',
        question: 'Nguyên tắc bảo mật "Never trust the client" có ý nghĩa thực tế là gì?',
        options: [
          'Không cho phép người dùng sử dụng trình duyệt web.',
          'Mọi dữ liệu gửi từ Client lên đều có thể bị chỉnh sửa trước khi gửi đi, nên Server phải kiểm tra lại toàn bộ tính hợp lệ và quyền hạn.',
          'Server không nên gửi bất kỳ dữ liệu nào về cho Client.',
          'Cài đặt phần mềm diệt virus lên tất cả Server là đủ.',
        ],
        correctIndex: 1,
        explanation: 'Người dùng kiểm soát hoàn toàn máy Client nên có thể sửa mọi tham số gửi đi; Server là tuyến phòng thủ bắt buộc.',
      },
      {
        id: 'm1-b2-q4',
        question: 'Một trang web bán hàng chỉ kiểm tra số lượng sản phẩm hợp lệ bằng JavaScript trên trình duyệt mà không kiểm tra lại ở Backend. Vấn đề cốt lõi là gì?',
        options: [
          'Lỗi phần cứng RAM bị hỏng.',
          'Vi phạm nguyên tắc tin tưởng dữ liệu từ Client mà không xác thực lại trên Server.',
          'Lỗi cáp mạng bị đứt.',
          'Lỗi DNS không phân giải được tên miền.',
        ],
        correctIndex: 1,
        explanation: 'Tin vào giá trị từ Client gửi lên mà không đối chiếu lại trên Server dẫn đến sai lệch nghiệp vụ nghiêm trọng.',
      },
      {
        id: 'm1-b2-q5',
        question: 'Tại sao quản trị viên hệ thống nên ẩn tên và số phiên bản phần mềm Web Server trong HTTP Response Header?',
        options: [
          'Để máy chủ không tự động tắt nguồn.',
          'Để hạn chế việc người ngoài biết chính xác phiên bản phần mềm đang dùng nhằm tìm kiếm lỗ hổng tương ứng.',
          'Để trình duyệt hiển thị ảnh đẹp hơn.',
          'Để tiết kiệm dung lượng ổ cứng.',
        ],
        correctIndex: 1,
        explanation: 'Che giấu phiên bản phần mềm (giảm Information Disclosure) giúp hạn chế lộ thông tin cấu hình hệ thống.',
      },
    ],
    labGuide: {
      title: 'Đóng vai Client & Quan sát Server lắng nghe',
      steps: [
        {
          title: 'Bước 1: Tự dựng một Server tĩnh mini bằng Python',
          description: 'Mở Terminal thứ nhất, tạo thư mục thử nghiệm và bật Web Server lắng nghe tại cổng 8000:',
          code: {
            label: 'Khởi chạy HTTP Server cổng 8000',
            code: 'mkdir ~/lab_server && cd ~/lab_server\necho "<h1>Xin chao! Day la Server Lab cua toi</h1>" > index.html\npython3 -m http.server 8000',
          },
        },
        {
          title: 'Bước 2: Mở cửa sổ Terminal thứ hai đóng vai Client',
          description: 'Gửi yêu cầu HTTP HEAD bằng curl -I và kiểm tra cổng 8000 ở trạng thái LISTEN bằng ss:',
          code: {
            label: 'Kiểm tra Header & cổng đang lắng nghe',
            code: 'curl -I http://localhost:8000/index.html\nss -tuln | grep 8000',
          },
        },
      ],
      expectedOutput: [
        'Cửa sổ Client in ra HTTP/1.0 200 OK và thấy header Server: SimpleHTTP/... Python/... (ví dụ lộ thông tin phiên bản).',
        'Cửa sổ Server ghi log: 127.0.0.1 - - "HEAD /index.html HTTP/1.1" 200 -.',
        'Lệnh ss hiển thị cổng 8000 đang ở trạng thái LISTEN.',
      ],
      commonMistakes: [
        {
          mistake: 'Đóng nhầm cửa sổ đang chạy Python server hoặc gõ curl ngay trong cửa sổ đó gây lỗi Connection refused.',
          fix: 'Luôn mở 2 cửa sổ Terminal riêng biệt (1 giữ Server chạy, 1 đóng vai Client). Kết thúc Lab nhấn Ctrl + C để tắt Server.',
        },
      ],
    },
    exercise:
      'Kể tên 3 cặp Client–Server hằng ngày và giải thích vì sao trong mô hình 3 tầng, Database Server tuyệt đối không được gán địa chỉ Public IP trực tiếp ra Internet.',
    solution:
      '3 cặp điển hình: Chrome–Nginx, SSH Client–sshd, Outlook–Exchange. Database đặt ở Private Subnet không có Public IP để ngăn kẻ xấu kết nối trực tiếp từ Internet; nếu Origin IP lộ qua DNS cũ, hacker có thể đi vòng qua WAF.',
  },

  'm2-b1': {
    id: 'm2-b1',
    moduleId: 'm2',
    lessonCode: 'Bài 2.1',
    title: 'Cơ chế Quản lý Tài nguyên & Quản trị Windows (PowerShell 101)',
    periods: 4,
    schedule: '17/01 – 22/01/2027',
    pdfPages: 'Trang 20–24',
    sources:
      'Operating System Basics for Cyber Students (8200 Cyber), Purdue CS526, PowerShell 101 Introduction (Microsoft Learn)',
    summary:
      'Nắm 6 chức năng cốt lõi của hệ điều hành, phân biệt Process/Thread/Paging, kiến trúc Kernel (Monolithic vs Hybrid), đặc quyền Windows (UAC, NTFS ACLs, SYSTEM) và giám sát Event Viewer (4624/4625/4688/4104).',
    objectives: [
      'Hiểu bản chất và 6 chức năng cốt lõi của Hệ điều hành (OS) trong vai trò cầu nối giữa ứng dụng và phần cứng.',
      'Phân biệt chính xác Tiến trình (Process), Luồng (Thread), Bộ nhớ ảo (Virtual Memory / Paging) và kiến trúc Nhân (Monolithic vs Hybrid Kernel).',
      'Nắm vững cơ chế phân quyền trên Windows: Administrator vs Standard User, SYSTEM, UAC, NTFS ACLs và Event Viewer.',
      'Thành thạo thao tác giám sát cơ bản trên Windows bằng Task Manager, Process Explorer, icacls và Get-Process / Get-WinEvent.',
    ],
    analogies: [
      {
        title: 'Nhà máy & Tổng Giám đốc điều hành (Hệ điều hành)',
        body: 'Phần cứng là nhà máy, OS là CEO chia ca luân phiên (Scheduling) cho 4 công nhân (4 nhân CPU) xử lý 50 việc cùng lúc. Process là từng xưởng độc lập có sổ sách riêng; Thread là từng người thợ bên trong dùng chung bàn làm việc.',
      },
      {
        title: 'Ngăn kéo cất bớt hồ sơ (Paging / Bộ nhớ ảo)',
        body: 'Khi mặt bàn thớt (RAM) đầy do mở 40 tab trình duyệt, CEO tạm cất bớt trang chưa dùng vào ngăn kéo tủ (Pagefile trên ổ cứng), khi nào cần lại lôi ra.',
      },
      {
        title: 'Bảo vệ hỏi xác nhận trước kho tiền (UAC & NTFS ACLs)',
        body: 'Mỗi phòng có bảng danh sách ai được phép vào (ACL). Dù bạn là sếp (Administrator), khi vào kho tiền vẫn có bảo vệ chặn lại hỏi xác nhận một lần nữa (UAC) để chắc chắn không phải kẻ xấu giả mạo.',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Kiến trúc OS — 6 Trách nhiệm, Kernel Styles & Process vs Thread',
        body: 'Hệ điều hành thực hiện 6 nhiệm vụ: Quản lý CPU/Tiến trình, Quản lý Bộ nhớ ảo, Quản lý Thiết bị/Driver, Quản lý Hệ thống tệp, Bảo mật/Ghi nhật ký và cung cấp giao diện GUI/Shell/System Call API.',
        bullets: [
          'Monolithic Kernel (Linux): Dịch vụ cốt lõi nằm chung trong nhân Ring 0 → tốc độ cực nhanh.',
          'Microkernel: Đẩy phần lớn dịch vụ ra User Space để tăng tính module hóa.',
          'Hybrid Kernel (Windows NT, XNU/macOS): Kết hợp ưu điểm cả hai.',
          'Process có không gian địa chỉ ảo tách biệt; Thread trong cùng Process dùng chung bộ nhớ. Quan hệ Cha–Con bất thường (winword.exe sinh powershell.exe) là dấu hiệu mã độc kinh điển.',
        ],
      },
      {
        heading: 'Tiết 2: Bộ nhớ Ảo (Paging) & Hệ thống Tệp (NTFS vs ext4)',
        body: 'Địa chỉ ảo ánh xạ sang RAM thật theo từng Page (thường 4 KB). Khi thiếu RAM, OS đẩy Page ít dùng ra pagefile.sys (Windows) hoặc swap (Linux). Truy cập ngoài Page được cấp gây Page Fault/Segmentation Fault.',
        bullets: [
          'Hệ thống tệp dùng Journaling để chống hỏng dữ liệu khi mất điện đột ngột.',
          'NTFS trên Windows lưu bảng mục lục chính $MFT (Master File Table) và hỗ trợ phân quyền chi tiết qua ACLs.',
        ],
      },
      {
        heading: 'Tiết 3: Quản trị Windows — Đặc quyền, UAC & NTFS ACLs',
        body: 'Windows tách biệt Standard User, Administrator và tài khoản quyền lực nhất NT AUTHORITY\\SYSTEM.',
        bullets: [
          'UAC: Ngay cả tài khoản Administrators mặc định chạy ứng dụng ở token quyền thấp; chỉ khi Run as administrator mới kích hoạt token cao.',
          'Dùng lệnh icacls hoặc Properties → Security để kiểm soát quyền đọc/ghi/thực thi và kế thừa (inheritance).',
          'Dùng Task Manager, Resource Monitor hoặc Sysinternals Process Explorer để soi đường dẫn file .exe, tiến trình cha và kết nối mạng.',
        ],
      },
      {
        heading: 'Tiết 4: Nhật ký Sự kiện Windows (Event Viewer) & PowerShell',
        body: 'Các tệp log .evtx nằm tại C:\\Windows\\System32\\winevt\\Logs\\, chia làm 3 nhóm chính: Application, System và Security.',
        bullets: [
          'Event ID 4624: Đăng nhập thành công | 4625: Đăng nhập thất bại.',
          'Event ID 4688: Tạo tiến trình mới | 4672: Gán đặc quyền cao.',
          'Dùng Get-Process, Get-Service và Get-WinEvent để lọc log tốc độ cao qua PowerShell.',
        ],
      },
    ],
    expertInsights: [
      {
        title: 'Nhận diện mã độc giả mạo tiến trình hệ thống (svchost.exe, lsass.exe)',
        body: 'Trong Threat Hunting, kiểm tra 3 điểm bằng Process Explorer: (1) Đường dẫn gốc (svchost.exe thật phải nằm ở C:\\Windows\\System32\\, nếu ở AppData/Temp/Public là giả 100%), (2) Chữ ký số Microsoft, và (3) Tiến trình cha (svchost.exe thật luôn do services.exe sinh ra).',
      },
      {
        title: 'Hiểm họa "LOLBins" (Living off the Land Binaries)',
        body: 'Tấn công hiện đại không thả file .exe lạ mà lợi dụng chính công cụ hợp pháp có sẵn của Windows như powershell.exe, certutil.exe, mshta.exe để tải và chạy mã độc trực tiếp trong bộ nhớ.',
      },
      {
        title: 'Bật ghi log chi tiết (Audit Policy) trước khi quá muộn',
        body: 'Blue Team luôn cấu hình GPO bật Command Line Process Auditing (Event ID 4688 kèm dòng lệnh) và PowerShell Script Block Logging (4104) để không bị "mù" khi điều tra sự cố.',
      },
    ],
    summaryTableTitle: 'Bảng so sánh Quản trị Cơ bản: Windows vs Linux',
    summaryTable: {
      headers: ['Hạng mục', 'Windows', 'Linux'],
      rows: [
        ['Kiến trúc Nhân', 'Hybrid Kernel (Windows NT)', 'Monolithic Kernel'],
        ['Hệ thống tệp', 'NTFS (ACL chi tiết, $MFT)', 'ext4, XFS (rwxr-xr-x, inode)'],
        ['Quản lý tiến trình', 'Task Manager, Process Explorer, Get-Process', 'top, htop, ps aux'],
        ['Nhật ký hệ thống', 'Event Viewer (.evtx: Security, System, App)', '/var/log/*, journalctl, dmesg'],
        ['Phân quyền nâng cao', 'icacls, UAC, tài khoản SYSTEM', 'chmod, chown, sudo, tài khoản root'],
      ],
    },
    summaryDiagram: {
      title: 'Sơ đồ phân tầng Tiến trình & Giám sát trên Windows',
      content: `[Người dùng / Admin] ──(Xác nhận UAC)──► [Tiến trình User Mode (Ring 3)]
                                                │
                         ┌──────────────────────┼──────────────────────┐
                         ▼                      ▼                      ▼
               [Process Explorer]       [Event Viewer (.evtx)]    [NTFS ACLs]
            (Soi Cha-Con, Chữ ký số)   (4624/4625/4688/4104)     (icacls kiểm soát)`,
    },
    inlineQuiz: [
      {
        id: 'm2-b1-q1',
        question: 'Trong kiến trúc Hệ điều hành, sự khác biệt chính giữa Process (Tiến trình) và Thread (Luồng) là gì?',
        options: [
          'Process không cần dùng CPU, còn Thread thì có.',
          'Mỗi Process có không gian địa chỉ bộ nhớ ảo tách biệt, trong khi các Thread cùng một Process chia sẻ chung không gian bộ nhớ đó.',
          'Thread chạy ở Ring 0, còn Process chạy ở Ring 3.',
          'Không có sự khác biệt nào.',
        ],
        correctIndex: 1,
        explanation: 'Process cách ly không gian nhớ giữa các chương trình; Thread là đơn vị thực thi nhỏ hơn bên trong Process, dùng chung bộ nhớ của Process đó.',
      },
      {
        id: 'm2-b1-q2',
        question: 'Cơ chế Paging trong quản lý bộ nhớ ảo giải quyết vấn đề gì?',
        options: [
          'Tự động xóa toàn bộ file trên ổ cứng khi RAM đầy.',
          'Chia bộ nhớ thành các khối cố định (Page) để luân chuyển dữ liệu ít dùng giữa RAM và ổ đĩa, giúp chạy được nhiều chương trình vượt quá RAM vật lý.',
          'Tăng tốc độ mạng Internet lên gấp đôi.',
          'Mã hóa toàn bộ mật khẩu người dùng.',
        ],
        correctIndex: 1,
        explanation: 'Paging cho phép hoán đổi các trang nhớ ít dùng xuống pagefile.sys / swap để mở rộng không gian làm việc cho các ứng dụng.',
      },
      {
        id: 'm2-b1-q3',
        question: 'Trên Windows, tài khoản nào có đặc quyền hệ thống cao nhất (thậm chí cao hơn Administrator thông thường ở tác vụ dịch vụ lõi)?',
        options: ['Guest', 'Standard User', 'NT AUTHORITY\\SYSTEM', 'Power User'],
        correctIndex: 2,
        explanation: 'SYSTEM là tài khoản nội bộ của nhân và dịch vụ cốt lõi Windows, nắm quyền tối cao trên máy cục bộ.',
      },
      {
        id: 'm2-b1-q4',
        question: 'Cặp Event ID nào trên Windows Event Viewer ghi nhận đăng nhập thành công và đăng nhập thất bại?',
        options: ['200 và 404', '4624 (Thành công) và 4625 (Thất bại)', '80 và 443', '1000 và 2000'],
        correctIndex: 1,
        explanation: 'Event ID 4624 (Logon Success) và 4625 (Logon Failure) trong Security Log là hai mã quan trọng nhất để phát hiện tấn công dò mật khẩu.',
      },
      {
        id: 'm2-b1-q5',
        question: 'Khi thấy tiến trình svchost.exe chạy tại C:\\Users\\Public\\svchost.exe trên Process Explorer, kết luận chính xác nhất là gì?',
        options: [
          'Tiến trình bình thường do Windows tự dời sang Public.',
          'Rất có thể là mã độc giả mạo tên tiến trình hệ thống, vì svchost.exe hợp pháp phải nằm ở C:\\Windows\\System32\\.',
          'Tiến trình của trình duyệt Chrome.',
          'Cần rút dây mạng ngay và format toàn bộ ổ cứng.',
        ],
        correctIndex: 1,
        explanation: 'Tiến trình hệ thống Windows luôn nằm trong System32 (hoặc SysWOW64); chạy từ Public/Temp/AppData là dấu hiệu giả mạo kinh điển.',
      },
    ],
    labGuide: {
      title: 'Giám sát Tiến trình & Nhật ký Windows',
      steps: [
        {
          title: 'Bước 1: Kiểm tra Tiến trình & Kết nối mạng bằng PowerShell',
          description: 'Mở Windows PowerShell (chưa cần quyền Admin) và chạy 2 lệnh xem Top 10 CPU và kết nối TCP đang mở:',
          code: {
            label: 'Xem tiến trình tốn CPU và kết nối mạng',
            code: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name, Id, CPU, Path\nGet-NetTCPConnection -State Established | Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess',
          },
        },
        {
          title: 'Bước 2: Đọc nhanh Nhật ký Bảo mật (Run as Administrator)',
          description: 'Mở PowerShell với quyền Administrator để lọc 5 sự kiện mới nhất và sự kiện đăng nhập sai ID 4625:',
          code: {
            label: 'Truy vấn Security Log & Event ID 4625',
            code: 'Get-WinEvent -LogName Security -MaxEvents 5 | Format-Table TimeCreated, Id, LevelDisplayName, Message -Wrap\nGet-WinEvent -FilterHashtable @{LogName=\'Security\'; Id=4625} -MaxEvents 5',
          },
        },
      ],
      expectedOutput: [
        'Bảng Top 10 tiến trình hiển thị tên, PID và đường dẫn tệp .exe đầy đủ (cột Path).',
        'Đối chiếu được OwningProcess (PID) với tiến trình đang mở kết nối ra ngoài.',
        'Nếu thử khóa màn hình (Win + L) và nhập sai mật khẩu 1 lần, sự kiện 4625 sẽ xuất hiện ngay.',
      ],
      commonMistakes: [
        {
          mistake: 'Chạy Get-WinEvent -LogName Security báo lỗi đỏ "Attempted to perform an unauthorized operation".',
          fix: 'Security Log yêu cầu quyền nâng cao UAC. Chuột phải biểu tượng PowerShell → chọn Run as administrator và xác nhận hộp thoại UAC.',
        },
      ],
    },
    exercise:
      'Giải thích Complete Mediation. Trên Task Manager thấy nhiều tiến trình svchost.exe chạy cùng lúc có bất thường không? Dấu hiệu nào cảnh báo svchost.exe giả mạo?',
    solution:
      'Complete Mediation yêu cầu mọi truy cập đối tượng đều phải qua kiểm tra quyền tại Kernel. Nhiều svchost.exe là bình thường, nhưng chạy ngoài thư mục System32 hoặc có tiến trình cha không phải services.exe là dấu hiệu mã độc.',
  },

  'm2-b2': {
    id: 'm2-b2',
    moduleId: 'm2',
    lessonCode: 'Bài 2.2',
    title: 'Dòng lệnh Windows & Terminal Linux Cơ bản (FHS, Quyền, Pipeline, PowerShell 7.6)',
    periods: 6,
    schedule: '23/01 – 29/01/2027',
    pdfPages: 'Trang 24–30',
    sources:
      'Linux Journey: Command Line, Permissions & Networking, Marc Nuri: Linux File Permissions (2025), PowerShell 101 (Microsoft Learn), 8200 Cyber',
    summary:
      'Làm chủ điều hướng cây thư mục Linux (/etc, /var/log, /tmp), giải mã 10 ký tự ls -l, phân quyền bát phân (755/644/600, umask), ống dẫn grep/awk/find, quản lý user/dịch vụ (systemctl) và đối chiếu lệnh PowerShell 7.6.',
    objectives: [
      'Thành thạo điều hướng và thao tác tệp trên Terminal Linux (pwd, ls, cd, cp, mv, rm, cat, less) và Windows PowerShell.',
      'Đọc hiểu và thiết lập chuẩn xác phân quyền Linux dạng ký hiệu (rwxr-xr-x) lẫn bát phân (755, 644, 600) với chmod, chown và umask.',
      'Sử dụng find, grep, awk, toán tử ống dẫn |, >, >>, 2>/dev/null để truy vết nhanh trong hàng nghìn dòng log.',
      'Quản lý người dùng, nhóm, dịch vụ (systemctl), gói phần mềm (apt) và đối chiếu cmdlet PowerShell 7.6.',
    ],
    analogies: [
      {
        title: 'Bấm chuột (GUI) vs Dòng lệnh (CLI)',
        body: 'Bấm chuột giống chỉ hình trên thực đơn — dễ dùng nhưng chậm. Gõ dòng lệnh giống nói chuyện thẳng với đầu bếp: "Lọc 500 dòng log có chữ Failed password, đếm IP thử nhiều nhất và xuất ra file" chỉ trong 2 giây.',
      },
      {
        title: 'Cuốn sổ nhật ký có 3 nhóm người (rwx cho u/g/o)',
        body: 'Owner (u) là chủ nhân, Group (g) là nhóm đồng nghiệp, Others (o) là người lạ. Mỗi nhóm có 3 quyền: Đọc (r=4), Ghi (w=2), Chạy (x=1). Ví dụ 600 = Chủ được Đọc+Ghi, người khác 0 — chuẩn khóa chìa SSH!',
      },
    ],
    sections: [
      {
        heading: 'Tiết 1: Cây thư mục chuẩn Linux (FHS) & Điều hướng',
        body: 'Khác với ổ C:\\, D:\\ trên Windows, Linux chỉ có một gốc duy nhất là /. Các thư mục trọng yếu dân bảo mật phải thuộc lòng:',
        bullets: [
          '/etc: Toàn bộ tệp cấu hình hệ thống (/etc/passwd, /etc/shadow, /etc/ssh/sshd_config).',
          '/var/log: Nhật ký hệ thống (auth.log, syslog, nginx/access.log).',
          '/tmp: Thư mục tạm ai cũng ghi được — nơi tin tặc hay thả file tạm nhất.',
          '/usr/bin, /bin: Tệp lệnh thực thi; /home/<user> và /root: thư mục cá nhân và siêu quản trị.',
          'Lệnh lõi: pwd, ls -la, cd, mkdir -p, cp, mv, rm -i, cat, head -n 20, tail -f, less.',
        ],
      },
      {
        heading: 'Tiết 2: Phân quyền Tệp & Thư mục Linux (chmod, chown, umask)',
        body: 'Chuỗi 10 ký tự từ ls -l (vd -rw-r--r--) gồm: ký tự 1 là loại tệp (-, d, l), 3 cụm sau là u/g/o. Lưu ý sống còn: với thư mục, thiếu quyền x (execute) thì dù có r vẫn không thể cd vào hay đọc tệp bên trong.',
        bullets: [
          'Chuẩn thông dụng: 755 (script/thư mục), 644 (config/tài liệu), 600 (khóa SSH id_rsa), tránh tuyệt đối 777.',
          'umask 0022 mặc định: tệp mới sinh ra có quyền 666 - 022 = 644; thư mục 777 - 022 = 755.',
        ],
      },
      {
        heading: 'Tiết 3 & 4: Ống dẫn (Pipe), grep/find, User/sudo & Dịch vụ',
        body: 'Dùng > ghi đè, >> ghi nối tiếp, 2>/dev/null ẩn lỗi "Permission denied", và | nối output lệnh trước sang input lệnh sau.',
        bullets: [
          'find / -perm -4000 2>/dev/null — săn lùng tệp có bit đặc biệt SUID.',
          'Quản lý tài khoản: whoami, id, /etc/passwd, passwd, useradd -m, sudo (tránh đăng nhập trực tiếp bằng root).',
          'Dịch vụ & mạng: systemctl status/start/enable, apt update && apt upgrade -y, ps aux, ss -tulpn, lsof -i :80.',
        ],
      },
      {
        heading: 'Tiết 5 & 6: PowerShell 101 (v7.6) & Chuỗi lệnh Phân tích Log',
        body: 'Khác với Bash truyền văn bản thô qua dấu |, PowerShell truyền các Đối tượng (Objects) có sẵn thuộc tính rõ ràng theo cặp Verb-Noun (Get-Process, Get-Service, Select-String).',
        code: {
          label: 'Ví dụ PowerShell xuất tiến trình tốn CPU & Bash lọc IP Brute-Force',
          code: '# Windows PowerShell:\nGet-Process | Where-Object {$_.CPU -gt 10} | Export-Csv procs.csv\n\n# Linux Bash:\ngrep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -nr | head -n 5',
        },
      },
    ],
    expertInsights: [
      {
        title: 'Lỗi cấu hình chmod 777 và lộ Private Key SSH',
        body: 'Đừng bao giờ gõ chmod -R 777 /var/www/html khi gặp lỗi Permission denied — ai cũng sẽ sửa được web! Ngược lại, nếu khóa SSH ~/.ssh/id_rsa để quyền 644, SSH sẽ từ chối chạy vì quá hở; bắt buộc đặt chmod 600 ~/.ssh/id_rsa.',
      },
      {
        title: 'Rủi ro lộ mật khẩu trong lịch sử lệnh (.bash_history)',
        body: 'Không truyền trực tiếp mật khẩu hay API key trên dòng lệnh (vd mysql -u root -pMatKhau), vì kẻ tấn công đọc ~/.bash_history (hoặc ConsoleHost_history.txt) hoặc chạy ps aux sẽ thấy nguyên mật khẩu chữ rõ.',
      },
      {
        title: '3 lệnh built-in cứu nguy nhanh khi nghi máy chủ Linux bị xâm nhập',
        body: 'Chưa cần cài công cụ chuyên dụng, SOC chỉ cần: ss -tulpn (cổng mở), ps auxf (cây tiến trình) và find /tmp /dev/shm -type f (file lạ trong thư mục tạm) là đã khoanh vùng được 70% dấu vết mã độc.',
      },
    ],
    summaryTableTitle: 'Bảng Bát phân Phân quyền Linux (Octal Cheat Sheet)',
    summaryTable: {
      headers: ['Ký hiệu', 'Nhị phân', 'Octal', 'Ý nghĩa', 'Trường hợp dùng chuẩn'],
      rows: [
        ['---', '000', '0', 'Không có quyền gì', 'Khóa hoàn toàn'],
        ['--x', '001', '1', 'Chỉ thực thi (hoặc cd vào thư mục)', 'Thư mục chỉ cho đi xuyên qua'],
        ['r--', '100', '4', 'Chỉ đọc', 'Tệp chỉ xem'],
        ['r-x', '101', '5', 'Đọc và thực thi', 'Thư mục/script chỉ đọc & chạy'],
        ['rw-', '110', '6', 'Đọc và ghi/sửa', 'File văn bản, SSH key (600), config (644)'],
        ['rwx', '111', '7', 'Đầy đủ Đọc + Ghi + Thực thi', 'Chủ sở hữu thư mục/script (755, 700)'],
      ],
    },
    summaryDiagram: {
      title: 'Đối chiếu nhanh lệnh Linux Bash ↔ Windows PowerShell',
      content: `Tác vụ                      | Linux (Bash)                | Windows (PowerShell)
----------------------------+-----------------------------+------------------------------
Xem người dùng hiện tại     | whoami / id                 | whoami
Liệt kê tệp (gồm ẩn)        | ls -la                      | Get-ChildItem -Force
Tìm kiếm văn bản            | grep "chuoi" file           | Select-String "chuoi" file
Xem cổng mạng đang mở       | ss -tulpn                   | Get-NetTCPConnection
Theo dõi cuối file log      | tail -f /var/log/syslog     | Get-Content log.txt -Wait`,
    },
    inlineQuiz: [
      {
        id: 'm2-b2-q1',
        question: 'Bạn tải khóa bí mật SSH (id_rsa) nhưng SSH báo lỗi "Permissions 0644 are too open". Lệnh nào sửa đúng chuẩn bảo mật?',
        options: [
          'chmod 777 ~/.ssh/id_rsa',
          'chmod 600 ~/.ssh/id_rsa',
          'chmod 644 ~/.ssh/id_rsa',
          'chmod 111 ~/.ssh/id_rsa',
        ],
        correctIndex: 1,
        explanation: 'Khóa riêng tư SSH bắt buộc chỉ cho phép chủ sở hữu đọc và ghi (600), cấm tuyệt đối Group và Others đọc.',
      },
      {
        id: 'm2-b2-q2',
        question: 'Trên Linux, thư mục /var/log chứa loại dữ liệu nào quan trọng nhất đối với chuyên viên giám sát An ninh mạng (SOC)?',
        options: [
          'Tệp nháp của người dùng cuối.',
          'Nhật ký hoạt động của hệ thống, xác thực (SSH/sudo) và các dịch vụ mạng.',
          'Trình điều khiển card đồ họa.',
          'Ảnh nền màn hình.',
        ],
        correctIndex: 1,
        explanation: '/var/log là kho lưu trữ nhật ký (auth.log, syslog, apache2/...) phục vụ điều tra và phát hiện xâm nhập.',
      },
      {
        id: 'm2-b2-q3',
        question: 'Một thư mục tailieu/ có phân quyền dr--r--r-- (444). Điều gì xảy ra khi gõ ls tailieu/ và cd tailieu/?',
        options: [
          'Cả hai lệnh đều chạy thành công.',
          'Lệnh ls liệt kê được tên file bên trong, nhưng lệnh cd tailieu/ bị từ chối vì thư mục thiếu quyền thực thi (x).',
          'Cả hai lệnh đều xóa mất thư mục.',
          'Lệnh cd chạy được nhưng ls thất bại.',
        ],
        correctIndex: 1,
        explanation: 'Với thư mục, quyền r cho phép đọc danh sách tên tệp, nhưng quyền x mới cho phép đi vào (cd) và truy xuất nội dung tệp bên trong.',
      },
      {
        id: 'm2-b2-q4',
        question: 'Điểm khác biệt lớn nhất về dữ liệu truyền qua dấu ống dẫn (|) trong PowerShell so với Bash là gì?',
        options: [
          'PowerShell không hỗ trợ dấu |.',
          'Bash truyền luồng văn bản (text), còn PowerShell truyền các đối tượng có cấu trúc (Objects) kèm sẵn thuộc tính.',
          'PowerShell chỉ truyền được số nguyên.',
          'Bash chỉ chạy được trên Windows.',
        ],
        correctIndex: 1,
        explanation: 'PowerShell truyền Object nên có thể lọc trực tiếp theo tên thuộc tính như $_.CPU -gt 10 mà không cần cắt chuỗi phức tạp.',
      },
      {
        id: 'm2-b2-q5',
        question: 'Với umask 0022 trên Linux, một tệp văn bản thông thường vừa tạo mới (từ mức gốc 666) sẽ tự động nhận phân quyền mặc định là bao nhiêu?',
        options: ['777', '666', '644 (rw-r--r--)', '600'],
        correctIndex: 2,
        explanation: 'Quyền mặc định tệp = 666 - 022 = 644 (rw-r--r--).',
      },
    ],
    labGuide: {
      title: 'Thao tác CLI & Phân tích Log trên Linux',
      steps: [
        {
          title: 'Bước 1: Thực hành phân quyền & chạy script tự động',
          description: 'Tạo file check.sh, thử chạy ./check.sh (sẽ bị từ chối), sau đó cấp quyền 750 và chạy lại:',
          code: {
            label: 'Tạo script và cấp quyền 750',
            code: 'mkdir ~/lab_mon2 && cd ~/lab_mon2\necho \'#!/bin/bash\' > check.sh\necho \'echo "May chu dang chay luc: $(date)"\' >> check.sh\nls -l check.sh\nchmod 750 check.sh\n./check.sh',
          },
        },
        {
          title: 'Bước 2: Tạo log giả lập và dùng Pipeline truy vết IP tấn công',
          description: 'Dùng cat EOF tạo fake_auth.log rồi nối ống grep | awk | sort | uniq -c:',
          code: {
            label: 'Truy vết IP đăng nhập sai SSH',
            code: 'cat << \'EOF\' > fake_auth.log\nJan 23 10:01:02 sshd: Failed password for root from 192.168.56.50 port 4412\nJan 23 10:01:05 sshd: Failed password for root from 192.168.56.50 port 4415\nJan 23 10:01:09 sshd: Accepted password for student from 192.168.56.10 port 5120\nJan 23 10:01:12 sshd: Failed password for admin from 192.168.56.50 port 4420\nEOF\n\ngrep "Failed password" fake_auth.log | awk \'{print $10}\' | sort | uniq -c',
          },
        },
      ],
      expectedOutput: [
        'Sau chmod 750 check.sh, lệnh ./check.sh in ra ngày giờ hiện tại.',
        'Lệnh phân tích log trả về: 3 192.168.56.50 (xác định ngay IP .50 đã thử sai 3 lần).',
      ],
      commonMistakes: [
        {
          mistake: 'Quên dấu ./ khi chạy script (gõ check.sh thay vì ./check.sh) gây command not found, hoặc gõ nhầm chmod 777.',
          fix: 'Linux không tự tìm file thực thi trong thư mục hiện tại vì lý do bảo mật — luôn ghi rõ ./ten_file và tuân thủ đặc quyền tối thiểu (750/700 cho script, 600 cho khóa bí mật).',
        },
      ],
    },
    exercise:
      'Chuyển đổi chuỗi quyền rwsr-x--- sang giá trị bát phân. Giải thích vì sao SSH Private Key phải đặt quyền 600 thay vì 644.',
    solution:
      'rwsr-x--- có bit SUID (4) + owner rwx (7) + group r-x (5) + others --- (0) = 4750. SSH Private Key bắt buộc đặt 600 để người dùng khác trên cùng máy chủ không đọc trộm được khóa.',
    recommendedLabId: 'linux-terminal',
  },
};
