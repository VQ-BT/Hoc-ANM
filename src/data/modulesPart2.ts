import { ModuleItem } from '../types/curriculum';

export const MODULES_PART_2: ModuleItem[] = [
  {
    id: 'm6',
    number: 6,
    part: 2,
    shortTitle: 'AD, Nmap & PKI',
    title: 'Chương 6: Hệ thống Doanh nghiệp, Mạng & Mật mã Thực chiến',
    periods: 25,
    theoryLabPeriods: 21,
    reviewExamPeriods: 4,
    schedule: '01/04/2027 – 28/04/2027',
    pdfPages: 'Trang 87–112',
    sources: 'Microsoft Learn, Secra (2026), Stingrai (2026), Nmap.org, Wireshark.org, Cloudflare',
    description:
      'Bước vào giai đoạn Thực chiến: Active Directory, Kerberos 6 bước, phòng thủ Kerberoasting/DCSync/NTLM Relay (KB5135557), Mô hình phân tầng T0/T1/T2, Nmap, Wireshark PCAP và PKI/TLS 1.3.',
    lessons: [
      {
        id: 'm6-b1',
        moduleId: 'm6',
        lessonCode: 'Bài 6.1',
        title: 'Active Directory, Kerberos, NTLM Relay (KB5135557) & Mô hình T0/T1/T2',
        periods: 8,
        schedule: '01/04 – 10/04/2027',
        pdfPages: 'Trang 87–95',
        summary:
          'Hiểu kiến trúc Forest/Domain/OU/GPO, kiểm toán AD bằng PowerShell, luồng Kerberos 6 bước, phòng chống Kerberoasting/AS-REP Roasting/DCSync, bản vá KB5135557 (11/2026) và mô hình phân tầng Tier 0/1/2.',
        objectives: [
          'Giải thích vai trò tài khoản krbtgt, lý do phải xoay vòng mật khẩu krbtgt 2 lần cách nhau 24h.',
          'Phân biệt Kerberoasting (T1558.003), AS-REP Roasting (T1558.004), Golden Ticket và DCSync (T1003.006).',
          'Nắm lộ trình NTLM Signing KB5135557 và 5 quy tắc vàng của mô hình Tier 0 / Tier 1 / Tier 2.',
        ],
        sections: [
          {
            heading: 'PowerShell kiểm toán Active Directory thực tế',
            body: 'Quản trị viên hiện đại rà soát nhóm đặc quyền, tài khoản dịch vụ gắn SPN và khóa nhanh tài khoản bị nghi ngờ qua module ActiveDirectory.',
            code: {
              label: 'Lệnh PowerShell kiểm toán AD (Microsoft Learn)',
              code: 'Get-ADGroupMember -Identity "Domain Admins" -Recursive | Select-Object Name, SamAccountName\nGet-ADUser -Filter "ServicePrincipalName -ne \'$null\'" -Properties ServicePrincipalName\nDisable-ADAccount -Identity "nhanvien_nghingo"',
            },
          },
          {
            heading: 'Kerberos, NTLM Relay & Bản vá KB5135557 (10/11/2026)',
            body: 'Kerberos gồm KDC (AS + TGS), Client, Service và tài khoản krbtgt. Event ID 4768 (xin TGT) và 4769 (xin ST — đặc biệt cảnh giác EncryptionType 0x17 RC4). Để chặn NTLM Relay, bật SMB Signing, LDAP Signing + Channel Binding, EPA trên AD CS/Exchange và cập nhật KB5135557 (Pha 1 mặc định đề xuất ký NTLM, dự kiến Pha 2 bắt buộc 5/2027).',
          },
          {
            heading: 'Mô hình phân tầng T0 / T1 / T2 & Linux Doanh nghiệp',
            body: 'Tier 0 (Domain Controller, AD CS, PAW), Tier 1 (App/SQL Server), Tier 2 (máy trạm nhân viên). Tuyệt đối cấm Admin Tier 0 đăng nhập máy Tier 2. Trên Linux doanh nghiệp, dùng Bastion Host + khóa SSH Ed25519 + giám sát auditd.',
          },
        ],
        itAnalogy:
          'Kerberos giống công viên giải trí: ở cổng vào (AS) bạn đổi vé tháng lấy vòng tay tổng (TGT). Muốn chơi tàu lượn (File Server), bạn đưa TGT cho quầy TGS lấy vé lượt riêng (ST) để nhân viên soát vé xác thực ngay.',
        redVsBlue:
          'Chuyển tài khoản dịch vụ sang gMSA (mật khẩu 240-byte tự đổi 30 ngày), tắt RC4 (chỉ dùng AES), bật Windows LAPS + Credential Guard + đưa Admin vào nhóm Protected Users.',
        exercise: 'Tại sao để vô hiệu hóa hoàn toàn Golden Ticket nghi giả mạo, quản trị viên phải đổi mật khẩu krbtgt HAI LẦN cách nhau 24h?',
        solution: 'Vì Active Directory luôn lưu cả mật khẩu hiện tại và mật khẩu liền trước của krbtgt; đổi 1 lần vẫn còn mật khẩu cũ hợp lệ trong bộ nhớ KDC.',
      },
      {
        id: 'm6-b2',
        moduleId: 'm6',
        lessonCode: 'Bài 6.2',
        title: 'Quét cổng Nmap 2026 & Phân tích gói tin chuyên sâu Wireshark',
        periods: 8,
        schedule: '11/04 – 19/04/2027',
        pdfPages: 'Trang 95–103',
        summary:
          'Làm chủ cờ Nmap (-sn, -sS, -sT, -sV, -O, -sC, -oA, -sU), Follow TCP Stream trong Wireshark, giải mã HTTPS bằng SSLKEYLOGFILE và phát hiện C2 Beaconing / DNS Tunneling.',
        objectives: [
          'Phân biệt quét -sS (Half-Open cần sudo) với -sT (TCP Connect đầy đủ 3 bước).',
          'Đọc hiểu kết quả quét dịch vụ (-sV), OS (-O) và xuất 3 định dạng báo cáo (-oA).',
          'Nhận diện dấu hiệu bất thường C2 Beaconing và tên miền phụ dài bất thường (DNS Tunneling).',
        ],
        sections: [
          {
            heading: 'Các lệnh Nmap thực chiến trong Lab',
            body: 'Luôn kiểm tra host sống trước khi quét sâu. Tùy chọn -T1 chạy chậm tránh làm nghẽn mạng/kích hoạt IDS; -T4 dùng cho mạng LAN/Lab tốc độ cao.',
            code: {
              label: 'Chuỗi lệnh Nmap chuẩn trong Home Lab (192.168.56.x)',
              code: '$ sudo nmap -sn 192.168.56.0/24\n$ sudo nmap -sS -sV -O -T4 -oA scan_lab_target 192.168.56.101\n$ sudo nmap --script ssl-cert -p 443 192.168.56.101',
            },
          },
          {
            heading: 'Wireshark nâng cao: Follow Stream & Phát hiện bất thường',
            body: 'Dùng bộ lọc: http contains "password", tcp.analysis.retransmission, dns.qry.name contains "test". Follow TCP Stream giúp tái tạo toàn bộ phiên hội thoại HTTP/FTP không mã hóa. DNS Tunneling có tên miền phụ dài bất thường (chuỗi Hex/Base32) và tần suất truy vấn TXT/A tăng vọt.',
          },
        ],
        exercise: 'Sự khác biệt giữa -T1 và -T4 trong Nmap là gì? Nêu 2 dấu hiệu nhận biết DNS Tunneling qua PCAP.',
        solution: '-T1 gửi gói rất chậm ít gây nhiễu/kích hoạt IDS; -T4 nhanh phù hợp mạng LAN/Lab. DNS Tunneling thường có subdomain dài chứa mã Hex/Base32 và tần suất truy vấn TXT/A cực cao.',
        recommendedLabId: 'nmap-burp',
      },
      {
        id: 'm6-b3',
        moduleId: 'm6',
        lessonCode: 'Bài 6.3',
        title: 'Mật mã học ứng dụng: ECDHE (PFS), PKI/AD CS, Chữ ký số & OpenSSL',
        periods: 5,
        schedule: '20/04 – 25/04/2027',
        pdfPages: 'Trang 103–108',
        summary:
          'Hiểu tính chất Perfect Forward Secrecy (PFS) của ECDHE trong TLS 1.3, chuỗi tin cậy X.509/CA, cảnh báo AD CS ESC1/ESC8, cơ chế xác thực SSH 2 chiều và thực hành OpenSSL.',
        objectives: [
          'Giải thích ý nghĩa Perfect Forward Secrecy (PFS) trong TLS 1.3.',
          'Hiểu nguyên nhân cảnh báo SSH "REMOTE HOST IDENTIFICATION HAS CHANGED!".',
          'Nhận diện các sai lầm mật mã A04:2025 (TLS 1.0/1.1, MD5/SHA-1, AES-ECB, hardcode key).',
        ],
        sections: [
          {
            heading: 'OpenSSL thực hành hằng ngày',
            body: 'OpenSSL giúp mã hóa file bằng AES-256-CBC, sinh cặp khóa RSA/EC và kiểm tra chuỗi chứng thư số từ máy chủ HTTPS.',
            code: {
              label: 'Lệnh OpenSSL chuẩn trong Lab',
              code: '$ openssl enc -aes-256-cbc -salt -pbkdf2 -in secret.txt -out secret.enc\n$ openssl genpkey -algorithm RSA -out private.pem -pkeyopt rsa_keygen_bits:2048\n$ openssl s_client -connect google.com:443 -showcerts',
            },
          },
        ],
        itAnalogy:
          'Diffie-Hellman giống pha màu sơn: hai bên cùng pha 1 màu bí mật riêng vào thùng sơn vàng chung rồi đổi cho nhau; khi đổ thêm màu bí mật của mình vào, cả hai ra đúng cùng 1 màu cuối mà kẻ nghe lén không tách ngược được.',
        exercise: 'Liệt kê 3 thuật toán/giao thức mật mã lỗi thời không còn được dùng trong hệ thống chuẩn 2026.',
        solution: 'TLS 1.0/1.1 (SSLv3), MD5/SHA-1, DES/RC4 và AES chế độ ECB (cùng việc hardcode secret trong Git).',
      },
      {
        id: 'm6-b4',
        moduleId: 'm6',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Hệ thống Doanh nghiệp, Nmap, Wireshark & Mật mã — KT Môn 6',
        periods: 4,
        schedule: '26/04 – 28/04/2027',
        pdfPages: 'Trang 108–112',
        summary: 'Hệ thống hóa AD/Kerberos/NTLM Relay, cờ Nmap/Wireshark và các nguyên lý PKI/TLS 1.3.',
        objectives: [
          'Phân biệt Kerberoasting vs AS-REP Roasting vs NTLM Relay.',
          'Đọc thành thạo kết quả quét Nmap và bộ lọc Wireshark.',
        ],
        sections: [
          {
            heading: 'Trọng tâm ôn tập Môn 6',
            body: 'Hãy thực hành mô phỏng Nmap & Wireshark trong Lab để nhớ chắc các cờ -sS, -sV, -O, -sC, -oA và kiểm tra Event ID 4768/4769.',
          },
        ],
        exercise: 'Thực hiện Lab Nmap & Wireshark rồi làm bài kiểm tra Môn 6.',
        solution: 'Hoàn thành nhiệm vụ quét 192.168.56.101 và lọc gói SYN/password trong Lab.',
        recommendedLabId: 'nmap-burp',
      },
    ],
  },
  {
    id: 'm7',
    number: 7,
    part: 2,
    shortTitle: 'Web Pentest',
    title: 'Chương 7: Bảo mật Web & Kiểm thử Xâm nhập (Web Pentesting)',
    periods: 28,
    theoryLabPeriods: 24,
    reviewExamPeriods: 4,
    schedule: '29/04/2027 – 31/05/2027',
    pdfPages: 'Trang 113–141',
    sources: 'OWASP Top 10:2025, OWASP API Top 10, PortSwigger Academy, Hive Security 2026',
    description:
      'Cập nhật trọn vẹn chuẩn OWASP Top 10:2025 (A01 Broken Access Control + SSRF, A03 Software Supply Chain, A10 Mishandling of Exceptional Conditions), OWASP API Top 10, Burp Suite và kỹ năng viết báo cáo lỗ hổng 3 bước chuẩn CVSS.',
    lessons: [
      {
        id: 'm7-b1',
        moduleId: 'm7',
        lessonCode: 'Bài 7.1',
        title: 'OWASP Top 10:2025 & OWASP API Security Top 10',
        periods: 8,
        schedule: '29/04 – 09/05/2027',
        pdfPages: 'Trang 113–121',
        summary:
          'Nắm toàn cảnh thay đổi lớn của OWASP Top 10:2025, hiểu sâu IDOR/BOLA, SSRF, SQLi (Error/Union/Blind), XSS (Reflected/Stored/DOM), CSRF, JWT và Mass Assignment trên API.',
        objectives: [
          'Chỉ ra 2 thay đổi nổi bật giữa OWASP Top 10:2021 và 2025.',
          'Phòng chống triệt để IDOR/BOLA bằng kiểm tra quyền sở hữu ở Server + UUIDv4.',
          'Phân biệt XSS vs CSRF và hiểu Mass Assignment (API3).',
        ],
        sections: [
          {
            heading: 'Điểm mới của OWASP Top 10:2025',
            body: 'A01:2025 tiếp tục giữ ngôi đầu và gộp thêm SSRF. Xuất hiện mới A03:2025 Software Supply Chain Failures và A10:2025 Mishandling of Exceptional Conditions.',
            table: {
              headers: ['Mã OWASP 2025', 'Tên nhóm rủi ro', 'Ví dụ thực tế'],
              rows: [
                ['A01:2025', 'Broken Access Control (+SSRF)', 'IDOR/BOLA xem hồ sơ người khác, gọi Cloud Metadata'],
                ['A02:2025', 'Security Misconfiguration', 'Mở trang admin mặc định, CORS quá mở'],
                ['A03:2025', 'Software Supply Chain Failures', 'Thư viện cũ chứa CVE, lộ khóa CI/CD'],
                ['A04:2025', 'Cryptographic Failures', 'HTTP không TLS, băm mật khẩu yếu không Salt'],
                ['A05:2025', 'Injection (SQLi, XSS, Cmd)', 'Chèn mã lệnh vào ô nhập liệu không kiểm tra'],
                ['A07:2025', 'Authentication Failures', 'Không giới hạn đăng nhập sai, Session dễ đoán'],
              ],
            },
          },
          {
            heading: 'API Security & Mass Assignment',
            body: 'Không bao giờ lưu dữ liệu bí mật chưa mã hóa trong JWT Payload (chỉ là Base64Url). Luôn dùng Whitelist trường dữ liệu cho API để chặn Mass Assignment.',
            code: {
              label: 'Ví dụ tấn công Mass Assignment trong JSON',
              code: '// Request hợp lệ:\n{"username": "nam", "email": "nam@example.com"}\n// Kẻ tấn công chèn thêm trường đặc quyền:\n{"username": "nam", "email": "nam@example.com", "role": "admin"}',
            },
          },
        ],
        exercise: 'Tại sao phòng chống SSRF bằng Allowlist an toàn hơn Blocklist? HttpOnly ngăn được tác hại nào của XSS và không ngăn được gì?',
        solution: 'Allowlist chỉ cho phép tên miền tin cậy (chặn hết còn lại), khó bị bypass bằng mã hóa IP như Blocklist. HttpOnly chặn đọc trộm document.cookie nhưng mã JS độc vẫn gửi được request thay mặt người dùng trong phiên đó (nên vẫn cần Output Encoding & CSP).',
        recommendedLabId: 'sqli-cookie',
      },
      {
        id: 'm7-b2',
        moduleId: 'm7',
        lessonCode: 'Bài 7.2',
        title: 'Làm chủ Burp Suite (Proxy, Repeater, Decoder, Comparer, Intruder)',
        periods: 8,
        schedule: '10/05 – 18/05/2027',
        pdfPages: 'Trang 121–129',
        summary:
          'Thiết lập Burp Proxy 127.0.0.1:8080 + CA Cert, quản lý Target Scope, chặn sửa gói tin Intercept, kiểm thử tốc độ cao với Repeater (Ctrl+R), Decoder/Comparer và 4 chế độ Intruder.',
        objectives: [
          'Chuẩn hóa quy trình 5 bước tiếp cận website trong phạm vi Lab bằng Burp Suite.',
          'Phân biệt Sniper (1 danh sách — dò IDOR) vs Cluster bomb (tổ hợp nhiều danh sách).',
          'Kiểm tra checklist AuthN: User Enumeration, Rate Limit, hủy Session khi Logout.',
        ],
        sections: [
          {
            heading: 'Quy trình 5 bước làm việc chuẩn với Burp Suite',
            body: '1. Thiết lập Target Scope & lọc "Show only in-scope items" → 2. Duyệt toàn bộ chức năng web (Mapping) → 3. Kiểm tra HTTP History tìm API nhạy cảm → 4. Đưa endpoint sang Repeater kiểm tra AuthZ/Injection → 5. Ghi chép bằng chứng.',
          },
        ],
        exercise: 'Khi nào dùng chế độ Sniper và khi nào dùng Cluster bomb trong Burp Intruder?',
        solution: 'Sniper thử từng vị trí một với 1 danh sách payload (phổ biến dò IDOR/tên file); Cluster bomb thử mọi tổ hợp nhiều danh sách (ví dụ username × password).',
        recommendedLabId: 'nmap-burp',
      },
      {
        id: 'm7-b3',
        moduleId: 'm7',
        lessonCode: 'Bài 7.3',
        title: 'Thực hành PortSwigger Academy, Chấm điểm CVSS & Báo cáo 3 bước',
        periods: 8,
        schedule: '19/05 – 27/05/2027',
        pdfPages: 'Trang 129–137',
        summary:
          'Luyện tập các lab Access Control, SQLi, XSS, AuthN/CSRF, Path Traversal/SSRF, đánh giá mức độ rủi ro CVSS v3.1/v4.0 và viết Báo cáo lỗ hổng 3 bước xây dựng Portfolio GitHub.',
        objectives: [
          'Nắm các yếu tố CVSS: Attack Complexity (AC), Privileges Required (PR), User Interaction (UI) và tác động CIA.',
          'Viết được báo cáo lỗ hổng 3 bước: Root Cause → Impact/CVSS → Remediation kèm code vá.',
        ],
        sections: [
          {
            heading: 'Cấu trúc Báo cáo Lỗ hổng 3 bước chuẩn chuyên gia',
            body: 'Một báo cáo chất lượng giúp cả quản lý hiểu rủi ro kinh doanh lẫn lập trình viên biết chính xác hàm cần sửa.',
            bullets: [
              'Bước 1 — Nguyên nhân gốc rễ (Root Cause): Lỗ hổng nằm ở dòng code/cấu hình nào?',
              'Bước 2 — Ảnh hưởng (Impact & CVSS): Rủi ro kinh doanh và dữ liệu nếu bị khai thác.',
              'Bước 3 — Cách khắc phục (Remediation): Đề xuất cấu hình hoặc đoạn code mẫu an toàn.',
            ],
          },
        ],
        exercise: 'Trong Lab Burp Repeater, đổi id hóa đơn từ 88412 sang 88413 để xác minh lỗ hổng BOLA/IDOR và đề xuất câu lệnh SQL sửa lỗi.',
        solution: 'Truy vấn Backend bắt buộc thêm điều kiện sở hữu: "WHERE id = ? AND customer_id = jwt.user_id" kết hợp UUIDv4.',
        recommendedLabId: 'nmap-burp',
      },
      {
        id: 'm7-b4',
        moduleId: 'm7',
        lessonCode: 'Ôn tập & KT',
        title: 'Tổng kết Bảo mật Web & Kiểm thử Xâm nhập — Kiểm tra Môn 7',
        periods: 4,
        schedule: '28/05 – 31/05/2027',
        pdfPages: 'Trang 137–141',
        summary: 'Hệ thống hóa OWASP Top 10:2025, API Top 10, Burp Suite và kỹ năng chấm điểm CVSS.',
        objectives: [
          'Phân biệt chính xác IDOR/SSRF/SQLi/XSS/CSRF/Mass Assignment.',
          'Đạt ≥ 70% bài kiểm tra Môn 7.',
        ],
        sections: [
          {
            heading: 'Chuẩn đầu ra Môn 7',
            body: 'Học viên tìm được lỗ hổng SQLi/IDOR trong mô phỏng, giải thích cơ chế và viết đủ 3 phần báo cáo khắc phục.',
          },
        ],
        exercise: 'Hoàn thành bài kiểm tra Môn 7 trong mục Bài tập & Trắc nghiệm.',
        solution: 'Ôn kỹ câu hỏi A01:2025, Mass Assignment, CSRF và Prepared Statements.',
      },
    ],
  },
  {
    id: 'm8',
    number: 8,
    part: 2,
    shortTitle: 'SOC, DFIR & Nghề',
    title: 'Chương 8: Phòng thủ Hệ thống (SOC / DFIR) & Định hướng Nghề',
    periods: 28,
    theoryLabPeriods: 22,
    reviewExamPeriods: 6,
    schedule: '01/06/2027 – 30/06/2027',
    pdfPages: 'Trang 142–170',
    sources: 'Wazuh 5.0.0, Suricata IDS, NIST SP 800-61 Rev. 3 (2025), DFIR 2026, MITRE ATT&CK v20',
    description:
      'Chương cuối cùng hoàn thiện năng lực Blue Team: SOC Tier 1/2/3, kiến trúc Wazuh 5.0.0, Event ID vàng Windows & Sysmon, luật Sigma, MITRE ATT&CK, NIST SP 800-61 Rev. 3, Volatility 3, Chainsaw/Hayabusa, tích hợp Suricata và định hướng nghề nghiệp 2027.',
    lessons: [
      {
        id: 'm8-b1',
        moduleId: 'm8',
        lessonCode: 'Bài 8.1',
        title: 'Trung tâm SOC, SIEM Wazuh 5.0.0, Windows/Linux Logs, Sigma & MITRE ATT&CK',
        periods: 8,
        schedule: '01/06 – 10/06/2027',
        pdfPages: 'Trang 142–150',
        summary:
          'Hiểu quy trình Alert Triage 5 bước (Tier 1/2/3), đột phá kiến trúc Wazuh 5.0.0 (loại bỏ Filebeat, chuẩn WCS, hỗ trợ Sigma & AI), Windows Event ID vàng, Sysmon, phân biệt IOC vs IOA và khung MITRE ATT&CK.',
        objectives: [
          'Phân biệt True Positive, False Positive, True Negative và False Negative.',
          'Nắm kiến trúc 4 thành phần Wazuh 5.0.0: Agent → Manager → Indexer → Dashboard.',
          'Phân biệt IOC (tĩnh: IP, Hash) với IOA (hành vi: WinWord gọi PowerShell).',
        ],
        sections: [
          {
            heading: 'Các Event ID vàng của Windows & Sysmon',
            body: 'Bật đủ log để không bị "mù" khi xảy ra sự cố xâm nhập.',
            table: {
              headers: ['Event ID', 'Nguồn', 'Ý nghĩa điều tra'],
              rows: [
                ['4624', 'Security', 'Đăng nhập thành công (Type 2 tại chỗ, 3 mạng, 10 RDP)'],
                ['4625', 'Security', 'Đăng nhập thất bại (Brute-Force / Password Spraying)'],
                ['4688', 'Security', 'Tạo tiến trình mới (nên bật ghi kèm Command Line)'],
                ['4720 / 7045', 'Security / System', 'Tạo tài khoản mới / Cài Service mới (Persistence)'],
                ['ID 1, 3, 11', 'Sysmon', 'Tạo tiến trình + Hash, Kết nối mạng, Tạo file'],
              ],
            },
          },
          {
            heading: '5 bước Alert Triage & MITRE ATT&CK',
            body: '1. Xác định Who/What/When/Where → 2. Kiểm tra ngữ cảnh (Admin bảo trì hay 2h sáng?) → 3. Truy vết Process Tree cha–con → 4. Kết luận TP/FP → 5. Ghi chú Ticket & leo thang. Mã kỹ thuật điển hình: T1059 (Command & Scripting Interpreter), T1486 (Data Encrypted for Impact), T1558.003 (Kerberoasting).',
          },
        ],
        exercise: 'Phân biệt IOC vs IOA trong tình huống email phishing. Giữa False Positive và False Negative, cái nào nguy hiểm hơn?',
        solution: 'IOC là hash/IP/domain độc hại tĩnh; IOA là hành vi mở file Word tự sinh tiến trình PowerShell. False Negative nguy hiểm nhất vì bỏ lọt cuộc tấn công thật mà SOC không hay biết.',
        recommendedLabId: 'soc-dfir',
      },
      {
        id: 'm8-b2',
        moduleId: 'm8',
        lessonCode: 'Bài 8.2',
        title: 'DFIR 2026, NIST SP 800-61 Rev. 3 (CSF 2.0), Volatility 3 & Suricata IDS',
        periods: 8,
        schedule: '11/06 – 19/06/2027',
        pdfPages: 'Trang 150–158',
        summary:
          'Cập nhật chuẩn ứng phó sự cố mới nhất tháng 4/2025 (NIST SP 800-61 Rev. 3), nguyên tắc Order of Volatility & Chain of Custody, điều tra RAM với Volatility 3, quét log nhanh với Chainsaw/Hayabusa và tích hợp Suricata IDS → Wazuh 5.0.0.',
        objectives: [
          'Kể đúng 6 chức năng NIST CSF 2.0 trong SP 800-61 Rev. 3: Govern, Identify, Protect, Detect, Respond, Recover.',
          'Sắp xếp đúng thứ tự bay hơi (Order of Volatility): Registers/Cache → RAM/Network → Disk → Remote Log/Backup.',
          'Hiểu quy trình 4 bước ứng phó Ransomware và sao lưu 3-2-1-1-0 có bản Immutable/Offline.',
        ],
        sections: [
          {
            heading: 'Điều tra RAM (Volatility 3) & Quét Event Log (Chainsaw)',
            body: 'Luôn băm SHA-256 bằng chứng và phân tích trên bản sao (Image), không bao giờ đụng trực tiếp ổ gốc.',
            code: {
              label: 'Lệnh DFIR thực chiến 2026',
              code: '$ vol -f memory.raw windows.pstree\n$ vol -f memory.raw windows.netscan\n$ vol -f memory.raw windows.malfind\n$ chainsaw hunt "C:\\Windows\\System32\\winevt\\Logs" --sigma sigma_rules/ --output results.csv\n$ sudo tail -n 1 /var/log/suricata/eve.json',
            },
          },
          {
            heading: 'NIDS vs NIPS & Luật Suricata',
            body: 'IDS ngồi nghe bản sao lưu lượng (Port Mirroring) và cảnh báo; IPS ngồi inline trên đường đi gói tin và có thể Drop ngay gói độc. Suricata ghi cảnh báo JSON chuẩn vào /var/log/suricata/eve.json để Wazuh Agent đẩy về Dashboard.',
          },
        ],
        exercise: 'Tại sao khi xem windows.pstree mà thấy tiến trình svchost.exe có cha là cmd.exe thay vì services.exe lại là dấu hiệu bất thường?',
        solution: 'svchost.exe hợp pháp trên Windows luôn do services.exe khởi tạo; cha là cmd.exe cảnh báo mạnh nguy cơ Process Injection hoặc mã độc giả tên.',
        recommendedLabId: 'soc-dfir',
      },
      {
        id: 'm8-b3',
        moduleId: 'm8',
        lessonCode: 'Bài 8.3',
        title: 'Lab tổng hợp, Xây dựng Portfolio & Định hướng 3 nhánh nghề nghiệp',
        periods: 6,
        schedule: '20/06 – 26/06/2027',
        pdfPages: 'Trang 158–164',
        summary:
          'Hiểu mối liên hệ nhân–quả Red → Blue, công thức CV thu hút nhà tuyển dụng 2027 và lộ trình chứng chỉ quốc tế cho 3 nhánh: SOC/DFIR, Web Pentester và Red Team.',
        objectives: [
          'Phân biệt Vulnerability Assessment, Penetration Testing và Red Teaming.',
          'Chọn đúng lộ trình chứng chỉ (Security+/BTL1, BSCP/eJPT/OSCP, PNPT/CRTP/CRTO).',
        ],
        sections: [
          {
            heading: 'Lộ trình chứng chỉ quốc tế sau 06 tháng (Phụ lục D)',
            body: 'Nhà tuyển dụng cần thấy sơ đồ Home Lab (Wazuh + Suricata + AD), 5 bài báo cáo 3 bước PortSwigger trên GitHub và nền tảng vững về Mạng, Linux, HTTP.',
            table: {
              headers: ['Nhánh nghề', 'Chứng chỉ khởi đầu (Tháng 7–9)', 'Chứng chỉ nâng cao (Năm 2)'],
              rows: [
                ['Blue Team / SOC / DFIR', 'CompTIA Security+ / BTL1', 'CompTIA CySA+ / CCD'],
                ['Web Pentester / AppSec', 'PortSwigger BSCP / INE eJPT', 'OSCP / BSCP / OSWE'],
                ['Red Team / AD Infra', 'TCM PNPT / CRTP', 'OSCP / CRTO'],
              ],
            },
          },
        ],
        exercise: 'Chọn 1 trong 3 nhánh nghề nghiệp phù hợp nhất với bạn và ghi lại kế hoạch 3 tháng tiếp theo trong mục Ghi chú cá nhân.',
        solution: 'Blue Team/SOC là nhánh có nhu cầu tuyển dụng người mới lớn nhất hiện nay.',
      },
      {
        id: 'm8-b4',
        moduleId: 'm8',
        lessonCode: 'Tổng kết',
        title: 'Ôn tập & Kiểm tra Cuối khóa 06 Tháng (Capstone)',
        periods: 6,
        schedule: '27/06 – 30/06/2027',
        pdfPages: 'Trang 164–170',
        summary:
          'Tổng kết trọn vẹn 158 tiết học (Môn 1–8), thi tổng hợp cuối khóa và giữ vững 3 nguyên tắc: Không ngừng cập nhật · Thực hành có đạo đức · Chia sẻ kiến thức.',
        objectives: [
          'Hoàn thành bài thi tổng hợp 8 môn học.',
          'Tự tin vận hành Home Lab, phân tích log và viết báo cáo lỗ hổng.',
        ],
        sections: [
          {
            heading: 'Lời dặn cuối từ Giảng viên (Trang 202)',
            body: 'An ninh mạng là cuộc chạy marathon học tập suốt đời. Hoàn thành lộ trình 06 tháng này, bạn đã có nền tảng vững chắc hơn rất nhiều người bỏ cuộc giữa chừng.',
            bullets: [
              'Không ngừng cập nhật công nghệ và lỗ hổng mới (OWASP 2025, Wazuh 5.0.0, KB5135557).',
              'Thực hành có đạo đức — chỉ kiểm thử trên hệ thống được cấp phép rõ ràng.',
              'Chia sẻ kiến thức lên GitHub/Blog cá nhân để xây dựng hồ sơ chuyên nghiệp.',
            ],
          },
        ],
        exercise: 'Chạy chế độ "Đề thi tổng hợp 8 môn" trong mục Bài tập & Trắc nghiệm.',
        solution: 'Đạt ≥ 75% điểm tổng hợp để hoàn thành trọn vẹn lộ trình CyberPath 06!',
      },
    ],
  },
];
