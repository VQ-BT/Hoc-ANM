import { ModuleExamSpec } from '../types/curriculum';

export const PDF_EXAM_BANK_URL =
  '/assets/aistudio/Bo_De_Kiem_Tra_Va_Dap_An_8_Mon_689b235e.pdf';

export const MODULE_EXAMS: ModuleExamSpec[] = [
  {
    id: 'exam-m1',
    moduleId: 'm1',
    title: 'Đề kiểm tra Môn 1: Kiến trúc Máy tính, Ảo hóa & Đám mây',
    durationMinutes: 60,
    schedule: '15/01/2027 – 16/01/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m1-q1',
        question: 'Linh kiện nào là bộ nhớ ngắn hạn, tốc độ cao nhưng mất sạch dữ liệu khi tắt nguồn?',
        options: ['SSD', 'RAM', 'Mainboard', 'Card mạng'],
        correctIndex: 1,
        explanation:
          'RAM lưu dữ liệu đang chạy; tắt máy là mất, nên dân điều tra số (DFIR) phải dump RAM trước khi rút điện.',
      },
      {
        id: 'ex-m1-q2',
        question:
          'Khi thực hành chạy máy ảo chứa mã độc hoặc lỗ hổng bảo mật trên VirtualBox, chế độ mạng nào an toàn nhất để cô lập khỏi mạng Wi-Fi nhà bạn?',
        options: ['Bridged Adapter', 'NAT', 'Host-Only', 'Public Wi-Fi'],
        correctIndex: 2,
        explanation:
          'Host-Only chỉ cho phép máy ảo giao tiếp với máy thật và các VM nội bộ, không ra Internet và không lộ ra mạng LAN nhà bạn.',
      },
      {
        id: 'ex-m1-q3',
        question:
          'VirtualBox và VMware Workstation chạy trên Windows/macOS thuộc loại Hypervisor nào?',
        options: ['Type 1 (Bare-metal)', 'Type 2 (Hosted)', 'Container', 'Cloud SaaS'],
        correctIndex: 1,
        explanation:
          'Type 2 cài như phần mềm trên HĐH sẵn có; Type 1 (như ESXi, Proxmox) cài thẳng lên phần cứng.',
      },
    ],
    practicalPrompt:
      "Khởi tạo 01 máy ảo Ubuntu/Kali trên VirtualBox, gắn card mạng Host-Only (dải 192.168.56.0/24) và chụp 01 Snapshot đặt tên 'Clean_Base'.",
    rubric: [
      { id: 'ex-m1-r1', label: 'Tạo được Host-Only Network (dải 192.168.56.0/24)', points: 2 },
      { id: 'ex-m1-r2', label: 'VM nhận đúng IP dải 192.168.56.x', points: 2 },
      { id: 'ex-m1-r3', label: "Đã chụp Snapshot 'Clean_Base' trước khi thử nghiệm", points: 1 },
    ],
  },
  {
    id: 'exam-m2',
    moduleId: 'm2',
    title: 'Đề kiểm tra Môn 2: Hệ điều hành Windows & Linux',
    durationMinutes: 60,
    schedule: '03/02/2027 – 05/02/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m2-q1',
        question:
          'Lệnh Linux nào cấp quyền chỉ cho chủ sở hữu được đọc và ghi file khóa bí mật id_rsa (bắt buộc khi dùng SSH)?',
        options: ['chmod 777 id_rsa', 'chmod 600 id_rsa', 'chown 600 id_rsa', 'ls -la id_rsa'],
        correctIndex: 1,
        explanation: 'Quyền 600 = Read(4) + Write(2) cho chủ sở hữu, Group và Others = 0.',
      },
      {
        id: 'ex-m2-q2',
        question:
          'Trong PowerShell 7.6 trên Windows, lệnh nào dùng để liệt kê các dịch vụ đang chạy trên hệ thống?',
        options: ['Get-Process', 'Get-Service', 'ps aux', 'Get-ChildItem'],
        correctIndex: 1,
        explanation:
          'PowerShell dùng cấu trúc Verb-Noun; Get-Process xem tiến trình, Get-Service xem dịch vụ.',
      },
      {
        id: 'ex-m2-q3',
        question:
          "Để lọc các dòng có chứa từ 'Failed password' trong file /var/log/auth.log trên Linux mà không làm thay đổi file gốc, bạn dùng lệnh nào?",
        options: [
          "grep 'Failed password' /var/log/auth.log",
          'rm /var/log/auth.log',
          'chmod +x auth.log',
          'nano auth.log',
        ],
        correctIndex: 0,
        explanation:
          'Lệnh grep chỉ đọc và lọc từ khóa, giữ nguyên tính toàn vẹn bằng chứng.',
      },
    ],
    practicalPrompt:
      'Mở Terminal Linux, dùng kết hợp pipe (|), grep và awk để đếm số dòng lỗi đăng nhập trong một file log mẫu và kiểm tra mã băm sha256sum của file đó.',
    rubric: [
      { id: 'ex-m2-r1', label: 'Gõ đúng chuỗi lệnh pipe grep / awk để lọc và đếm dòng lỗi', points: 3 },
      {
        id: 'ex-m2-r2',
        label: 'Xuất được mã băm sha256sum để chứng minh file không bị sửa đổi',
        points: 2,
      },
    ],
  },
  {
    id: 'exam-m3',
    moduleId: 'm3',
    title: 'Đề kiểm tra Môn 3: Lập trình Căn bản & Cơ sở dữ liệu',
    durationMinutes: 60,
    schedule: '23/02/2027 – 25/02/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m3-q1',
        question: '1 Byte gồm bao nhiêu Bit và biểu diễn được tối đa bao nhiêu giá trị khác nhau?',
        options: [
          '4 Bit - 16 giá trị',
          '8 Bit - 256 giá trị',
          '16 Bit - 65536 giá trị',
          '8 Bit - 128 giá trị',
        ],
        correctIndex: 1,
        explanation: '1 Byte = 8 Bit, 2^8 = 256 giá trị (từ 0 đến 255).',
      },
      {
        id: 'ex-m3-q2',
        question: 'Vì sao người học Bảo mật Web cần biết JavaScript căn bản?',
        options: [
          'Vì JS chạy ở trình duyệt và tương tác DOM, giúp hiểu lỗi XSS',
          'Vì JS thay thế hoàn toàn hệ điều hành Linux',
          'Vì JS là ngôn ngữ truy vấn SQL',
          'Vì JS chỉ chạy trên Router',
        ],
        correctIndex: 0,
        explanation:
          'Hiểu cách JS thao tác DOM trên trình duyệt mới hiểu cách kẻ tấn công chèn mã độc XSS.',
      },
      {
        id: 'ex-m3-q3',
        question: "Câu lệnh SQL nào lấy toàn bộ thông tin người dùng có username là 'admin'?",
        options: [
          "GET * FROM users WHERE username='admin'",
          "SELECT * FROM users WHERE username='admin';",
          "FIND users='admin';",
          'DELETE FROM users;',
        ],
        correctIndex: 1,
        explanation: 'Cú pháp chuẩn của SQL là SELECT ... FROM ... WHERE ...',
      },
    ],
    practicalPrompt:
      "Viết 01 đoạn script Python ngắn (5–10 dòng) đọc file log và in ra tổng số dòng có chứa từ khóa 'ERROR' hoặc 'Failed'.",
    rubric: [
      { id: 'ex-m3-r1', label: 'Script Python chạy không phát sinh lỗi cú pháp/runtime', points: 2 },
      { id: 'ex-m3-r2', label: 'Mở và đóng file đúng cách bằng câu lệnh with open()', points: 2 },
      { id: 'ex-m3-r3', label: "Đếm chính xác số dòng chứa 'ERROR' hoặc 'Failed'", points: 1 },
    ],
  },
  {
    id: 'exam-m4',
    moduleId: 'm4',
    title: 'Đề kiểm tra Môn 4: Nền tảng Mạng Máy tính',
    durationMinutes: 60,
    schedule: '15/03/2027 – 17/03/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m4-q1',
        question: 'Cặp cổng (Port) mặc định nào tương ứng đúng với dịch vụ SSH và HTTPS?',
        options: ['21 và 80', '22 và 443', '53 và 3389', '25 và 110'],
        correctIndex: 1,
        explanation: 'SSH chạy cổng 22, HTTPS chạy cổng 443 (HTTP là 80, DNS là 53, RDP là 3389).',
      },
      {
        id: 'ex-m4-q2',
        question:
          'Đơn vị dữ liệu ở Tầng 3 (Network) và Tầng 2 (Data Link) trong mô hình OSI lần lượt gọi là gì?',
        options: ['Segment và Bit', 'Packet và Frame', 'Frame và Packet', 'HTTP và DNS'],
        correctIndex: 1,
        explanation: 'Tầng 4 là Segment, Tầng 3 (IP) là Packet, Tầng 2 (MAC) là Frame.',
      },
      {
        id: 'ex-m4-q3',
        question: 'Tường lửa Tầng 4 (Layer 4 Firewall) kiểm soát lưu lượng dựa trên những thông số nào?',
        options: [
          'Nội dung hình ảnh trong trang web',
          'IP nguồn/đích, Port nguồn/đích và giao thức (TCP/UDP)',
          'Mật khẩu người dùng',
          'Tên file trên ổ cứng',
        ],
        correctIndex: 1,
        explanation: 'Theo Cloudflare, Layer 4 Firewall lọc theo bộ 5 thông số IP/Port/Protocol.',
      },
    ],
    practicalPrompt:
      'Vẽ sơ đồ đường đi của gói tin từ máy Client (192.168.1.10) qua Switch, Router ra Web Server HTTPS (port 443) và viết 2 luật Firewall cho phép port 443, chặn port 23 (Telnet).',
    rubric: [
      {
        id: 'ex-m4-r1',
        label: 'Sơ đồ đúng thứ tự: Client → Switch → Router → Web Server',
        points: 3,
      },
      {
        id: 'ex-m4-r2',
        label: 'Viết đúng 2 luật tường lửa: Allow TCP 443 và Drop/Deny TCP 23',
        points: 2,
      },
    ],
  },
  {
    id: 'exam-m5',
    moduleId: 'm5',
    title: 'Đề kiểm tra Môn 5: Kiến thức Web & Nguyên lý Bảo mật (Tổng kết Phần 1)',
    durationMinutes: 60,
    schedule: '30/03/2027 – 31/03/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m5-q1',
        question:
          "Dịch vụ nào đóng vai trò 'danh bạ của Internet' để dịch tên miền (google.com) thành địa chỉ IP?",
        options: ['HTTP', 'DNS', 'DHCP', 'SSH'],
        correctIndex: 1,
        explanation: 'Domain Name System (DNS) phân giải tên miền sang địa chỉ IP.',
      },
      {
        id: 'ex-m5-q2',
        question:
          'Khi bạn sao lưu dữ liệu (Backup) định kỳ và lắp hệ thống chống DDoS, bạn đang bảo vệ trụ cột nào trong Tam giác CIA?',
        options: [
          'Confidentiality (Bí mật)',
          'Integrity (Toàn vẹn)',
          'Availability (Sẵn sàng)',
          'Authentication',
        ],
        correctIndex: 2,
        explanation: 'Đảm bảo hệ thống luôn sẵn sàng phục vụ người dùng hợp pháp.',
      },
      {
        id: 'ex-m5-q3',
        question: 'Sự khác biệt cốt lõi giữa Authentication và Authorization là gì?',
        options: [
          "Authentication là 'Bạn là ai?', Authorization là 'Bạn được phép làm gì?'",
          'Hai khái niệm giống hệt nhau',
          'Authorization diễn ra trước khi đăng nhập',
          'Authentication chỉ dùng cho Firewall',
        ],
        correctIndex: 0,
        explanation:
          'Đăng nhập xong (Authentication) chưa chắc được xem mọi dữ liệu (Authorization).',
      },
    ],
    practicalPrompt:
      'Mô tả chi tiết 5 bước từ lúc bạn gõ https://shop.example.com vào trình duyệt đến khi trang web hiển thị (nêu rõ DNS, TCP/TLS, GET, mã 200 OK, HTML/JS).',
    rubric: [
      { id: 'ex-m5-r1', label: 'Bước 1: Phân giải tên miền qua DNS ra địa chỉ IP', points: 1 },
      { id: 'ex-m5-r2', label: 'Bước 2: Bắt tay 3 bước TCP & thiết lập phiên mã hóa TLS 1.3', points: 1 },
      { id: 'ex-m5-r3', label: 'Bước 3: Trình duyệt gửi HTTP GET Request', points: 1 },
      { id: 'ex-m5-r4', label: 'Bước 4: Server xử lý và phản hồi mã trạng thái HTTP 200 OK', points: 1 },
      { id: 'ex-m5-r5', label: 'Bước 5: Trình duyệt phân tích và hiển thị HTML/CSS/JS', points: 1 },
    ],
  },
  {
    id: 'exam-m6',
    moduleId: 'm6',
    title: 'Đề kiểm tra Môn 6: Hệ thống Doanh nghiệp, Mạng & Mật mã Thực chiến',
    durationMinutes: 90,
    schedule: '26/04/2027 – 28/04/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m6-q1',
        question:
          'Trong PowerShell quản trị Active Directory, cmdlet nào dùng để kiểm tra thông tin tài khoản người dùng?',
        options: ['Get-ADUser', 'Get-ADComputer', 'New-ADGroup', 'nmap -sV'],
        correctIndex: 0,
        explanation: 'Theo Microsoft Learn, Get-ADUser truy vấn đối tượng người dùng trong AD.',
      },
      {
        id: 'ex-m6-q2',
        question:
          'Tùy chọn nào của Nmap dùng để dò phiên bản dịch vụ đang chạy trên các cổng mở (ví dụ Apache 2.4.x)?',
        options: ['-sn', '-sV', '-p-', '-oA'],
        correctIndex: 1,
        explanation: '-sn là ping sweep, -p- quét 65535 cổng, -sV là Service Version detection.',
      },
      {
        id: 'ex-m6-q3',
        question: 'Phát biểu nào ĐÚNG về Hàm băm (như SHA-256) so với Mã hóa (như AES, RSA)?',
        options: [
          'Hàm băm có thể giải mã ngược lại dữ liệu gốc bằng Public Key',
          'Hàm băm là một chiều, không thể dịch ngược và dùng kiểm tra toàn vẹn',
          'AES là mã hóa bất đối xứng',
          'RSA dùng chung 1 khóa duy nhất',
        ],
        correctIndex: 1,
        explanation:
          'AES là đối xứng (1 khóa), RSA là bất đối xứng (2 khóa), SHA-256 là hàm băm 1 chiều.',
      },
    ],
    practicalPrompt:
      'Trên Lab cô lập: (1) Chạy lệnh Nmap SYN scan + dò dịch vụ vào máy mục tiêu 192.168.56.102; (2) Mở Wireshark bắt gói tin khi truy cập HTTP và dùng Follow TCP Stream để đọc nội dung.',
    rubric: [
      {
        id: 'ex-m6-r1',
        label: 'Chạy đúng sudo nmap -sS -sV 192.168.56.102',
        points: 2.5,
      },
      {
        id: 'ex-m6-r2',
        label: 'Lọc gói tin và dùng Follow TCP Stream trên Wireshark để đọc nội dung HTTP',
        points: 2.5,
      },
    ],
  },
  {
    id: 'exam-m7',
    moduleId: 'm7',
    title: 'Đề kiểm tra Môn 7: Bảo mật Web & Web Pentesting',
    durationMinutes: 90,
    schedule: '28/05/2027 – 31/05/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m7-q1',
        question:
          'Theo chuẩn OWASP Top 10:2025 mới nhất, lỗ hổng nào giữ vị trí #1 và đã được gộp thêm SSRF vào cùng nhóm?',
        options: [
          'A05 Injection',
          'A01 Broken Access Control',
          'A03 Software Supply Chain Failures',
          'A02 Security Misconfiguration',
        ],
        correctIndex: 1,
        explanation: 'Chiếm 3.73% ứng dụng kiểm thử và gộp SSRF trong phiên bản OWASP Top 10:2025.',
      },
      {
        id: 'ex-m7-q2',
        question:
          'Khi bạn đổi tham số ?user_id=10 thành ?user_id=11 trong Burp Suite Repeater và xem được hồ sơ của người khác, đó là lỗi gì?',
        options: ['IDOR (Broken Access Control)', 'DDoS', 'Phishing', 'Ransomware'],
        correctIndex: 0,
        explanation:
          'Lỗi tham chiếu đối tượng trực tiếp không an toàn do thiếu kiểm tra quyền sở hữu ở Backend.',
      },
      {
        id: 'ex-m7-q3',
        question:
          'Trong Burp Suite, tính năng nào cho phép bạn chỉnh sửa một HTTP Request và bấm Send nhiều lần để kiểm thử payload?',
        options: ['Repeater', 'Decoder', 'Comparer', 'Logger'],
        correctIndex: 0,
        explanation: 'Proxy → Intercept dùng để chặn trực tiếp, Repeater dùng để gửi lặp và sửa payload.',
      },
    ],
    practicalPrompt:
      'Giải 01 bài Lab mức Apprentice/Practitioner trên PortSwigger Web Security Academy (chủ đề Access Control / IDOR) và viết báo cáo ngắn đúng 3 bước: Nguyên nhân – Ảnh hưởng – Cách sửa.',
    rubric: [
      {
        id: 'ex-m7-r1',
        label: 'Giải thành công Lab chủ đề Access Control / IDOR trên PortSwigger',
        points: 2,
      },
      {
        id: 'ex-m7-r2',
        label: 'Báo cáo nêu đủ 3 bước rõ ràng (Nguyên nhân gốc, Ảnh hưởng, Cách khắc phục)',
        points: 3,
      },
    ],
  },
  {
    id: 'exam-m8',
    moduleId: 'm8',
    title: 'Đề kiểm tra Môn 8 & Thi Tổng kết Cuối khóa',
    durationMinutes: 120,
    schedule: '27/06/2027 – 30/06/2027',
    passThresholdPoints: 7.0,
    mcqMaxPoints: 5,
    practicalMaxPoints: 5,
    questions: [
      {
        id: 'ex-m8-q1',
        question:
          'Ở phiên bản Wazuh 5.0.0 mới nhất, thành phần nào đã được loại bỏ để Wazuh Manager ghi dữ liệu thẳng vào Wazuh Indexer?',
        options: ['Suricata', 'Filebeat', 'Wazuh Agent', 'Linux Kernel'],
        correctIndex: 1,
        explanation: 'Wazuh 5.0.0 ghi thẳng vào Wazuh Indexer không qua Filebeat trung gian.',
      },
      {
        id: 'ex-m8-q2',
        question: 'Khi tích hợp Suricata IDS với Wazuh, Suricata ghi các cảnh báo mạng vào file JSON mặc định nào?',
        options: [
          '/var/log/suricata/eve.json',
          '/etc/passwd',
          '/var/ossec/auth.txt',
          'C:\\Windows\\System32',
        ],
        correctIndex: 0,
        explanation: 'Theo tài liệu tích hợp chính thức của Wazuh, Suricata ghi log chuẩn vào /var/log/suricata/eve.json.',
      },
      {
        id: 'ex-m8-q3',
        question: 'Khung MITRE ATT&CK giúp chuyên viên SOC/DFIR làm gì?',
        options: [
          'Chỉ để quét cổng mạng thay Nmap',
          'Ánh xạ cảnh báo thực tế sang Chiến thuật (Tactics) và Kỹ thuật (Techniques) của kẻ tấn công',
          'Tăng tốc độ RAM máy chủ',
          'Mã hóa ổ cứng',
        ],
        correctIndex: 1,
        explanation: 'MITRE ATT&CK chuẩn hóa hành vi tấn công (TTPs) giúp SOC phân tích và săn tìm mối đe dọa.',
      },
      {
        id: 'ex-m8-q4',
        question: 'Nguyên tắc ứng xử quan trọng nhất khi học và làm An ninh mạng là gì?',
        options: [
          'Có thể quét bất kỳ website công khai nào để luyện tay',
          'Chỉ kiểm thử trên môi trường Lab hoặc hệ thống có văn bản cho phép hợp pháp',
          'Tấn công trả đũa ngay khi thấy IP lạ',
          'Học cùng lúc cả Web Pentest, Blue Team và Red Team ngay tháng đầu',
        ],
        correctIndex: 1,
        explanation: 'Tuân thủ pháp lý và đạo đức nghề nghiệp là nguyên tắc bất di bất dịch.',
      },
    ],
    practicalPrompt:
      'Tình huống tổng hợp: Trên máy Ubuntu có Suricata + Wazuh Agent, chạy lệnh curl -s http://1.1.1.1/ để giả lập lưu lượng nghi vấn, kiểm tra file /var/log/suricata/eve.json và tìm sự kiện wazuh.integration.name: suricata trên Wazuh Dashboard.',
    rubric: [
      {
        id: 'ex-m8-r1',
        label: 'Tạo được cảnh báo giả lập bằng curl -s http://1.1.1.1/',
        points: 1.5,
      },
      {
        id: 'ex-m8-r2',
        label: 'Đọc được dòng log trong /var/log/suricata/eve.json bằng sudo tail -n 1',
        points: 1.5,
      },
      {
        id: 'ex-m8-r3',
        label: 'Truy vấn thấy alert wazuh.integration.name: suricata trên Wazuh Dashboard → Explore → Discover',
        points: 2,
      },
    ],
  },
];
