import { ModuleItem } from '../types/curriculum';
import { LESSONS_M1_M2 } from './lessonsM1M2';
import { LESSONS_M3_M4 } from './lessonsM3M4';
import { LESSONS_M5 } from './lessonsM5';

export const MODULES_PART_1: ModuleItem[] = [
  {
    id: 'm1',
    number: 1,
    part: 1,
    shortTitle: 'Kiến trúc & Ảo hóa',
    title: 'Chương 1: Kiến trúc Máy tính, Ảo hóa & Điện toán đám mây',
    periods: 14,
    theoryLabPeriods: 11,
    reviewExamPeriods: 3,
    schedule: '02/01/2027 – 16/01/2027',
    pdfPages: 'Trang 4–19',
    sources: 'Hennessy & Patterson, University of Cambridge, MRCET',
    description:
      'Hiểu sâu bản chất CPU, phân cấp bộ nhớ, vòng đặc quyền Ring 0/Ring 3, mô hình Client-Server và cách cô lập máy ảo an toàn trước khi bước vào thực hành.',
    lessons: [
      LESSONS_M1_M2['m1-b1'],
      LESSONS_M1_M2['m1-b2'],
      {
        id: 'm1-b3',
        moduleId: 'm1',
        lessonCode: 'Bài 1.3',
        title: 'Ảo hóa (Dựng máy ảo an toàn) & Điện toán đám mây',
        periods: 4,
        schedule: '11/01 – 14/01/2027',
        pdfPages: 'Trang 12–16',
        summary:
          'Phân biệt Hypervisor Type 1 và Type 2, thiết lập 3 chế độ mạng ảo an toàn (NAT, Bridged, Host-Only), sử dụng Snapshot, Docker Container và mô hình Trách nhiệm chung Cloud.',
        objectives: [
          'Phân biệt Hypervisor Bare-metal (Type 1) và Hosted (Type 2).',
          'Áp dụng nguyên tắc cô lập mạng Host-Only/Internal cho máy ảo chứa lỗ hổng.',
          'Hiểu ranh giới Shared Responsibility Model giữa nhà cung cấp Cloud và khách hàng.',
        ],
        sections: [
          {
            heading: 'Hypervisor Type 1 vs Type 2',
            body: 'Theo tài liệu Đại học Cambridge, Hypervisor (VMM) nằm giữa phần cứng và Guest OS, tận dụng Intel VT-x/AMD-V và Shadow Page Table/EPT để cô lập bộ nhớ từng máy ảo.',
            table: {
              headers: ['Tiêu chí', 'Hypervisor Type 1 (Bare-metal)', 'Hypervisor Type 2 (Hosted)'],
              rows: [
                ['Vị trí cài đặt', 'Trực tiếp trên phần cứng máy chủ', 'Cài trên Host OS (Windows/macOS/Linux)'],
                ['Hiệu năng', 'Rất cao, gần như máy thật', 'Thấp hơn do qua lớp Host OS'],
                ['Đại diện tiêu biểu', 'VMware ESXi, Proxmox (KVM), Hyper-V', 'VirtualBox 7.x, VMware Workstation'],
              ],
            },
          },
          {
            heading: '3 chế độ mạng ảo & Snapshot',
            body: 'Bridged lấy IP cùng mạng Wi-Fi/LAN nhà (nguy hiểm cho máy lab dễ bị lây lan). NAT dùng chung IP máy thật ra Internet nhưng chặn chiều vào. Host-Only/Internal Network cô lập hoàn toàn không có Internet — bắt buộc dùng cho Metasploitable/DVWA.',
          },
          {
            heading: 'Cloud (IaaS/PaaS/SaaS), Container & VPC',
            body: 'Nhà cung cấp Cloud lo "Security OF the Cloud" (hạ tầng vật lý, Hypervisor). Khách hàng lo "Security IN the Cloud" (IAM, mật khẩu, MFA, phân quyền S3, vá OS trên IaaS). Container (Docker) dùng chung Kernel với Host nên nhẹ và nhanh nhưng có rủi ro Container Escape.',
          },
        ],
        itAnalogy:
          'Type 1 giống tòa chung cư xây thẳng trên nền đất vững chắc. Type 2 giống phòng thí nghiệm ngăn tạm trong nhà — nếu lỡ làm nổ hóa chất (dính mã độc), bạn chỉ cần khôi phục Snapshot trong 5 giây mà không hỏng cả nhà.',
        redVsBlue:
          'Nguyên tắc an toàn tuyệt đối khi dựng Home Lab: máy ảo chứa lỗ hổng CHỈ được gắn Host-Only hoặc Internal Network (192.168.56.0/24), tuyệt đối không gắn Bridged.',
        exercise:
          'Trong IaaS và SaaS, bên nào chịu trách nhiệm vá lỗi OS và bên nào quản lý MFA/phân quyền người dùng? Nêu điểm khác biệt lớn nhất giữa VM và Docker Container.',
        solution:
          'Trong IaaS, khách hàng tự vá OS và phân quyền; trong SaaS, nhà cung cấp vá OS, còn khách hàng vẫn quản lý tài khoản/MFA. VM có Guest OS riêng (cô lập cao), Container chia sẻ chung Kernel Host (nhẹ, khởi động nhanh hơn).',
      },
      {
        id: 'm1-b4',
        moduleId: 'm1',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Kiến trúc Máy tính, Ảo hóa & Kiểm tra Môn 1',
        periods: 3,
        schedule: '15/01 – 16/01/2027',
        pdfPages: 'Trang 16–19',
        summary:
          'Hệ thống hóa 10 thuật ngữ cốt lõi của Chương 1, kiểm tra lý thuyết đạt tối thiểu 70% và checklist dựng máy ảo Kali Linux có Snapshot Clean_Base.',
        objectives: [
          'Ghi nhớ thứ tự tốc độ bộ nhớ: Registers > L1/L2/L3 > RAM > SSD > HDD.',
          'Phân biệt chắc chắn Ring 0 vs Ring 3, NAT/Bridged/Host-Only, VPC và Shared Responsibility.',
          'Đảm bảo môi trường Kali Linux có 2 card mạng (NAT + Host-Only 192.168.56.10) và Snapshot Clean_Base.',
        ],
        sections: [
          {
            heading: 'Checklist chuẩn bị Home Lab Môn 1',
            body: 'Trước khi sang Môn 2, học viên cần đảm bảo máy tính đã bật Intel VT-x/AMD-V trong BIOS, tạo mạng Host-Only 192.168.56.0/24 và chụp Snapshot tên "Clean_Base" ngay sau khi cài đặt sạch Kali Linux.',
            bullets: [
              'Card mạng 1: NAT (tải công cụ, cập nhật hệ thống an toàn).',
              'Card mạng 2: Host-Only (giao tiếp nội bộ cô lập ở dải 192.168.56.x).',
              'Chụp Snapshot "Clean_Base" để có thể revert nhanh khi thực hành.',
            ],
          },
        ],
        exercise: 'Làm bài kiểm tra Môn 1 trong mục Bài tập & Trắc nghiệm (mục tiêu ≥ 70%).',
        solution: 'Hoàn thành bài thi trắc nghiệm Môn 1 và kiểm tra đủ 3 điều kiện máy ảo Kali Linux.',
      },
    ],
  },
  {
    id: 'm2',
    number: 2,
    part: 1,
    shortTitle: 'OS Win & Linux',
    title: 'Chương 2: Hệ điều hành Windows & Linux',
    periods: 17,
    theoryLabPeriods: 14,
    reviewExamPeriods: 3,
    schedule: '17/01/2027 – 05/02/2027',
    pdfPages: 'Trang 20–37',
    sources: 'Purdue CS526, 8200 Cyber Bootcamp, Marc Nuri, Microsoft Learn',
    description:
      'Làm chủ cơ chế bảo vệ Kernel (Complete Mediation), PowerShell 7.6, NTFS/Registry, cây thư mục Linux, phân quyền bát phân (755/644/600), SUID/SGID và Hardening OS.',
    lessons: [
      LESSONS_M1_M2['m2-b1'],
      LESSONS_M1_M2['m2-b2'],
      {
        id: 'm2-b3',
        moduleId: 'm2',
        lessonCode: 'Bài 2.3',
        title: 'Cơ chế tự bảo vệ của OS (ASLR, DEP, SELinux) & Hardening thực chiến',
        periods: 4,
        schedule: '30/01 – 02/02/2027',
        pdfPages: 'Trang 30–34',
        summary:
          'Hiểu các lớp giáp tích hợp sẵn trong hệ điều hành hiện đại (DEP/NX, ASLR, UAC, SELinux/AppArmor) và áp dụng checklist Hardening cho Windows & Linux Server.',
        objectives: [
          'Hiểu cơ chế chống khai thác bộ nhớ DEP/NX và ASLR (mức 2 = bật đầy đủ).',
          'Áp dụng Hardening SSH (PermitRootLogin no, SSH Key, Fail2ban, UFW).',
          'Biết cách bật Windows LAPS, BitLocker, Credential Guard (RunAsPPL) và tắt SMBv1.',
        ],
        sections: [
          {
            heading: 'DEP/NX, ASLR & Mandatory Access Control',
            body: 'DEP/NX cấm thực thi mã lệnh trong vùng dữ liệu Stack/Heap. ASLR xáo trộn địa chỉ nạp bộ nhớ mỗi lần chạy (/proc/sys/kernel/randomize_va_space = 2). AppArmor/SELinux giới hạn phạm vi dịch vụ dù dịch vụ đó bị chiếm quyền.',
          },
          {
            heading: 'Checklist Hardening Windows & Linux',
            body: 'Linux: tắt đăng nhập root qua SSH, dùng khóa Ed25519, bật UFW và Fail2ban. Windows: tắt SMBv1, LLMNR/NetBIOS, bật BitLocker, Windows Defender, Credential Guard để bảo vệ mật khẩu trong LSASS.',
          },
        ],
        exercise: 'Kiểm tra trạng thái ASLR trên Linux bằng lệnh nào và giá trị nào là an toàn nhất?',
        solution: 'Chạy "cat /proc/sys/kernel/randomize_va_space". Giá trị 2 nghĩa là bật đầy đủ ASLR.',
        recommendedLabId: 'linux-terminal',
      },
      {
        id: 'm2-b4',
        moduleId: 'm2',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Hệ điều hành Windows & Linux — Kiểm tra Môn 2',
        periods: 3,
        schedule: '03/02 – 05/02/2027',
        pdfPages: 'Trang 34–37',
        summary:
          'Đối chiếu nhanh bộ công cụ tương đương giữa Linux và Windows và luyện bài kiểm tra thực hành dòng lệnh.',
        objectives: [
          'Đối chiếu chmod/chown ↔ NTFS icacls, auth.log ↔ Event Viewer (4624/4625/4688), ss -tulpn ↔ netstat -ano.',
          'Hoàn thành bài kiểm tra Môn 2 đạt ≥ 70%.',
        ],
        sections: [
          {
            heading: 'Bảng đối chiếu nhanh Linux vs Windows',
            body: 'Chuyên gia An ninh mạng phải di chuyển linh hoạt giữa cả hai hệ sinh thái.',
            table: {
              headers: ['Mục đích', 'Linux', 'Windows'],
              rows: [
                ['Phân quyền file', 'chmod / chown / SUID', 'NTFS ACLs / icacls'],
                ['Nhật ký bảo mật', '/var/log/auth.log, journalctl', 'Event Viewer (4624, 4625, 4688)'],
                ['Cổng & kết nối', 'ss -tulpn', 'netstat -ano'],
                ['Quản lý dịch vụ', 'systemd / systemctl', 'Services (services.msc) / Get-Service'],
              ],
            },
          },
        ],
        exercise: 'Thực hiện Lab Linux Terminal: tìm tài khoản lạ trong /etc/passwd, file SUID và IP Brute-Force SSH.',
        solution: 'Sử dụng 4 lệnh trong Lab Linux Terminal để hoàn thành đủ nhiệm vụ thực hành.',
        recommendedLabId: 'linux-terminal',
      },
    ],
  },
  {
    id: 'm3',
    number: 3,
    part: 1,
    shortTitle: 'Python, JS & SQL',
    title: 'Chương 3: Lập trình Căn bản & Cơ sở dữ liệu',
    periods: 15,
    theoryLabPeriods: 12,
    reviewExamPeriods: 3,
    schedule: '06/02/2027 – 25/02/2027',
    pdfPages: 'Trang 38–53',
    sources: 'Python.org, Real Python, VoTechWorks, Server Academy, MDN JS, SQLBolt',
    description:
      'Làm chủ biểu diễn dữ liệu (Binary, Hex, ASCII, Base64), tự động hóa phân tích log & socket với Python, hiểu DOM/JS phía trình duyệt và chống SQL Injection bằng Prepared Statements.',
    lessons: [
      LESSONS_M3_M4['m3-b1'],
      LESSONS_M3_M4['m3-b2'],
      LESSONS_M3_M4['m3-b3'],
      {
        id: 'm3-b4',
        moduleId: 'm3',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Lập trình Căn bản & Cơ sở dữ liệu — Kiểm tra Môn 3',
        periods: 3,
        schedule: '23/02 – 25/02/2027',
        pdfPages: 'Trang 50–53',
        summary: 'Hệ thống hóa Encoding vs Encryption, kịch bản Python đọc log, socket TCP và truy vấn SQL an toàn.',
        objectives: [
          'Phân biệt chính xác Encoding, Hashing và Encryption.',
          'Đạt ≥ 70% trong bài kiểm tra trắc nghiệm Môn 3.',
        ],
        sections: [
          {
            heading: 'Trọng tâm ôn tập Môn 3',
            body: 'Hãy đảm bảo bạn đọc hiểu được một đoạn code Python quét cổng/lọc log SSH, biết giải mã Base64 và phát hiện ngay dòng code nối chuỗi SQL dính lỗ hổng.',
          },
        ],
        exercise: 'Hoàn thành Lab Biểu diễn dữ liệu & SQL Injection, sau đó làm bài kiểm tra Môn 3.',
        solution: 'Đảm bảo thực hành cả Base64 decode và Parameterized Query.',
        recommendedLabId: 'data-crypto',
      },
    ],
  },
  {
    id: 'm4',
    number: 4,
    part: 1,
    shortTitle: 'Mạng & Firewall',
    title: 'Chương 4: Nền tảng Mạng máy tính',
    periods: 17,
    theoryLabPeriods: 14,
    reviewExamPeriods: 3,
    schedule: '26/02/2027 – 17/03/2027',
    pdfPages: 'Trang 54–71',
    sources: 'Andrew S. Tanenbaum (5th Ed.), MRCET, InfoSec Write-ups, Cloudflare Docs',
    description:
      'Xương sống của An ninh mạng: LAN/WAN/DMZ, Private IP (RFC 1918), chia mạng con CIDR, ARP Spoofing, Port dịch vụ, mô hình OSI 7 tầng, bắt tay 3 bước TCP, Wireshark, Switch/Router/VLAN, NAT và Firewall UFW.',
    lessons: [
      LESSONS_M3_M4['m4-b1'],
      LESSONS_M3_M4['m4-b2'],
      LESSONS_M3_M4['m4-b3'],
      {
        id: 'm4-b4',
        moduleId: 'm4',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Nền tảng Mạng máy tính — Kiểm tra Môn 4',
        periods: 3,
        schedule: '15/03 – 17/03/2027',
        pdfPages: 'Trang 68–71',
        summary: 'Ôn lại toàn bộ hành trình gói tin từ trình duyệt qua Switch → Router → NAT → Firewall và kiểm tra Môn 4.',
        objectives: [
          'Phân biệt rõ MAC vs IP vs Port.',
          'Thực hành tính CIDR và lọc gói tin Wireshark.',
        ],
        sections: [
          {
            heading: 'Sơ đồ hành trình gói tin cần nhớ',
            body: 'Browser → DNS → TCP 3-Way Handshake → Đóng gói Segment/Packet/Frame → Switch (MAC) → Router (IP/NAT) → Firewall → Web Server.',
          },
        ],
        exercise: 'Dùng Lab Chia mạng con CIDR & OSI để kiểm chứng mạng /25 và /26, sau đó thi trắc nghiệm Môn 4.',
        solution: 'Đạt ≥ 70% trong bài thi Môn 4 trước khi sang Môn 5.',
        recommendedLabId: 'subnet-osi',
      },
    ],
  },
  {
    id: 'm5',
    number: 5,
    part: 1,
    shortTitle: 'Web & CIA/Mật mã',
    title: 'Chương 5: Kiến thức Web & Nguyên lý Bảo mật',
    periods: 14,
    theoryLabPeriods: 11,
    reviewExamPeriods: 3,
    schedule: '18/03/2027 – 31/03/2027',
    pdfPages: 'Trang 72–86',
    sources: 'MDN Web Docs, Cloudflare TLS/SSH, freeCodeCamp CIA Triad, Scope In Science',
    description:
      'Khép lại Phần 1 Nền tảng: DNS, HTTP/HTTPS thô, Cookie flags, TLS 1.3, Tam giác CIA, AES vs RSA/ECDHE, SHA-256 + Argon2id, AuthN vs AuthZ và tư duy Song hành Red/Blue/Purple Team.',
    lessons: [
      LESSONS_M5['m5-b1'],
      LESSONS_M5['m5-b2'],
      LESSONS_M5['m5-b3'],
      {
        id: 'm5-b4',
        moduleId: 'm5',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Phần 1 (5 Môn Nền tảng — Tháng 1 đến Tháng 3)',
        periods: 3,
        schedule: '30/03 – 31/03/2027',
        pdfPages: 'Trang 83–86',
        summary: 'Kết nối trọn vẹn luồng truy cập HTTPS từ phần cứng → OS → DNS → TCP → TLS → HTTP/Cookie → Backend/SQL.',
        objectives: [
          'Đọc trọn vẹn 1 luồng HTTPS end-to-end.',
          'Đạt ≥ 75% điểm Phần 1 để sẵn sàng sang Phần 2 Thực chiến.',
        ],
        sections: [
          {
            heading: 'Chuỗi kiến thức xuyên suốt Phần 1',
            body: 'Gõ URL → DNS Resolve → TCP 3-Way Handshake → TLS 1.3 Handshake → HTTP Request + Cookie → Backend xác thực AuthN/AuthZ → Prepared Statement SQL → JSON/HTML Response.',
          },
        ],
        exercise: 'Hoàn thành bài kiểm tra Môn 5 và kiểm tra thử tổng hợp Phần 1.',
        solution: 'Sẵn sàng bước vào Chương 6: Hệ thống Doanh nghiệp, Active Directory, Nmap & Wireshark!',
      },
    ],
  },
];
