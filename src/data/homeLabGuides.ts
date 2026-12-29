import { HomeLabGuide } from '../types/curriculum';

export const PDF_HOME_LAB_URL =
  '/assets/aistudio/Phu_Luc_Thuc_Hanh_Step_By_Step_Home_Lab_bcaa0d28.pdf';

export const HOME_LAB_GUIDES: HomeLabGuide[] = [
  {
    id: 'hlab-1',
    code: 'LAB 1',
    title: 'Dựng Home Lab cô lập với VirtualBox, Kali & Metasploitable 2',
    appliesTo: 'Môn 1 (Tháng 1)',
    requirements: 'Máy thật 8GB+ RAM (khuyên dùng 16GB), bật Intel VT-x/AMD-V trong BIOS',
    steps: [
      {
        id: 'hlab-1-s1',
        stepNumber: 1,
        title: 'Cài đặt VirtualBox 7.0.x',
        description:
          'Tải bộ cài từ trang chủ virtualbox.org và cài đặt. Bật ảo hóa phần cứng (Intel VT-x hoặc AMD-V) trong BIOS nếu chưa bật, sau đó mở Terminal/CMD kiểm tra phiên bản.',
        commandLabel: 'Kiểm tra phiên bản VirtualBox',
        command: 'VBoxManage --version\n# Kết quả mong đợi: 7.0.x',
      },
      {
        id: 'hlab-1-s2',
        stepNumber: 2,
        title: 'Tạo mạng nội bộ cô lập (Host-Only Network)',
        description:
          'Mở VirtualBox → File → Host Network Manager → bấm Create để tạo dải mạng riêng (mặc định 192.168.56.0/24). Mạng này giúp các máy ảo nói chuyện với nhau nhưng hoàn toàn tách biệt khỏi Wi-Fi nhà bạn.',
      },
      {
        id: 'hlab-1-s3',
        stepNumber: 3,
        title: 'Triển khai máy tấn công (Kali Linux)',
        description:
          'Tải bản VirtualBox OVA từ kali.org/get-kali/. Vào File → Import Appliance chọn file .ova. Ở phần Network, gắn Adapter 1 là Host-Only (có thể thêm Adapter 2 là NAT tạm thời nếu cần tải tool từ Internet).',
      },
      {
        id: 'hlab-1-s4',
        stepNumber: 4,
        title: 'Triển khai máy mục tiêu chứa lỗ hổng (Metasploitable 2 & DVWA)',
        description:
          'Tải Metasploitable 2 (Ubuntu 8.04 cố ý chứa lỗ hổng) từ SourceForge, gắn mạng Host-Only tuyệt đối (KHÔNG gắn NAT/Bridged). Bạn có thể cài thêm DVWA trên một máy Ubuntu để tập lỗi Web.',
      },
      {
        id: 'hlab-1-s5',
        stepNumber: 5,
        title: 'Chụp Snapshot & Kiểm tra kết nối',
        description:
          'Trước khi làm gì tiếp theo, bấm Snapshots → Take (đặt tên Clean_Base) cho cả hai máy. Khởi động hai máy, xem IP của Metasploitable (ví dụ 192.168.56.102), rồi từ Kali ping thử.',
        commandLabel: 'Kiểm tra kết nối từ Kali Linux',
        command: 'ping -c 4 192.168.56.102\n# Kết quả thành công: 64 bytes from 192.168.56.102: icmp_seq=1 ttl=64 time=...',
      },
    ],
  },
  {
    id: 'hlab-2',
    code: 'LAB 2',
    title: 'Thực hành Linux Terminal cho SOC & PowerShell Active Directory',
    appliesTo: 'Môn 2 & Môn 6',
    requirements: 'Kali/Ubuntu và Windows Server (Active Directory Lab)',
    steps: [
      {
        id: 'hlab-2-s1',
        stepNumber: 1,
        title: 'Lần dấu vết trên Linux (theo chuẩn Coddy Tech)',
        description:
          'Tạo một thư mục thử nghiệm và luyện bộ lệnh đọc log không làm thay đổi file gốc.',
      },
      {
        id: 'hlab-2-s2',
        stepNumber: 2,
        title: 'Kiểm tra toàn vẹn file bằng hàm băm SHA-256',
        description:
          'Chạy sha256sum ten_file trước và sau khi chuyển file để chắc chắn bằng chứng không bị sửa.',
      },
      {
        id: 'hlab-2-s3',
        stepNumber: 3,
        title: 'Thực hành PowerShell trên Windows Server (Active Directory)',
        description:
          'Mở PowerShell với quyền Administrator, thực hành truy vấn User và Group bằng cmdlets và khóa tài khoản nghi vấn.',
      },
    ],
    commandsBlock: {
      label: 'Các lệnh thực hành Linux & PowerShell AD',
      code: `# Trên Linux: Tìm file log sửa trong 24h qua và lọc IP đăng nhập sai
find /var/log -type f -mtime -1
grep 'Failed password' /var/log/auth.log | awk '{print $11}' | sort | uniq -c

# Kiểm tra toàn vẹn file bằng SHA-256
sha256sum ten_file

# Trên Windows PowerShell (Active Directory): Xem danh sách User và khóa tài khoản nghi vấn
Get-ADUser -Filter * -Properties LastLogonDate | Select Name, Enabled
Disable-ADAccount -Identity 'nhanvien_nghi_van'`,
    },
  },
  {
    id: 'hlab-3',
    code: 'LAB 3',
    title: 'Quét mạng an toàn với Nmap 2026 & bắt gói tin Wireshark',
    appliesTo: 'Môn 6 (Mạng Host-Only 192.168.56.0/24)',
    requirements: 'Kali Linux + Metasploitable 2 (192.168.56.102) + Wireshark',
    steps: [
      {
        id: 'hlab-3-s1',
        stepNumber: 1,
        title: 'Viết rõ phạm vi (Scope) trước khi quét',
        description: 'Chỉ quét dải 192.168.56.0/24 và IP mục tiêu 192.168.56.102.',
      },
      {
        id: 'hlab-3-s2',
        stepNumber: 2,
        title: 'Khám phá máy đang bật & Quét cổng dịch vụ',
        description: 'Mở Terminal trên Kali chạy lần lượt các lệnh nmap (dùng sudo cho SYN scan -sS).',
      },
      {
        id: 'hlab-3-s3',
        stepNumber: 3,
        title: 'Chạy NSE Script có chọn lọc',
        description:
          'Không chạy bừa toàn bộ script; chỉ dùng script đúng mục đích (lấy tiêu đề web hoặc kiểm tra chứng chỉ SSL).',
      },
      {
        id: 'hlab-3-s4',
        stepNumber: 4,
        title: 'Soi gói tin bằng Wireshark',
        description:
          'Mở Wireshark, chọn card mạng vboxnet0 (Host-Only), gõ bộ lọc ip.addr == 192.168.56.102, quan sát bắt tay 3 bước TCP (SYN → SYN-ACK → ACK) khi Nmap chạy.',
      },
    ],
    commandsBlock: {
      label: 'Chuỗi lệnh Nmap 2026 trên mạng cô lập',
      code: `nmap -sn 192.168.56.0/24 # Bước 1: Tìm IP đang online
sudo nmap -sS -sV -O -oA ket_qua 192.168.56.102 # Bước 2: Quét SYN, dò dịch vụ, OS & lưu file
sudo nmap --script http-title -p80 192.168.56.102 # Bước 3a: Lấy tiêu đề trang Web
sudo nmap --script ssl-cert -p443 192.168.56.102 # Bước 3b: Kiểm tra chứng chỉ TLS`,
    },
  },
  {
    id: 'hlab-4',
    code: 'LAB 4',
    title: 'Web Pentesting với Burp Suite & PortSwigger Academy',
    appliesTo: 'Môn 7 (Tìm lỗi IDOR / SQL Injection hợp pháp)',
    requirements: 'Burp Suite Community Edition + Tài khoản PortSwigger Web Security Academy',
    steps: [
      {
        id: 'hlab-4-s1',
        stepNumber: 1,
        title: 'Khởi động Burp Suite Community Edition',
        description: 'Mở Burp Suite trên Kali (hoặc máy thật), chọn Temporary project → Start Burp.',
      },
      {
        id: 'hlab-4-s2',
        stepNumber: 2,
        title: 'Mở trình duyệt tích hợp sẵn (Built-in Browser)',
        description:
          'Vào tab Proxy → Intercept, bấm Open Browser. Trình duyệt này đã cấu hình sẵn Proxy đi qua Burp (127.0.0.1:8080), không cần cài chứng chỉ phức tạp.',
      },
      {
        id: 'hlab-4-s3',
        stepNumber: 3,
        title: 'Đăng nhập PortSwigger Web Security Academy',
        description:
          'Truy cập bài Lab chủ đề Access Control (IDOR), bật Intercept is on, thực hiện xem đơn hàng hoặc hồ sơ cá nhân để Burp chặn gói HTTP Request.',
      },
      {
        id: 'hlab-4-s4',
        stepNumber: 4,
        title: 'Sửa Request trong Repeater',
        description:
          'Nhấn Ctrl + R để đẩy Request sang tab Repeater. Đổi giá trị tham số ID (ví dụ từ wiener sang carlos hoặc số thứ tự), bấm Send và kiểm tra HTTP Response 200 OK.',
      },
      {
        id: 'hlab-4-s5',
        stepNumber: 5,
        title: 'Ghi chép Portfolio 3 bước',
        description:
          'Lưu lại đầy đủ: (1) Nguyên nhân gốc rễ, (2) Ảnh hưởng thực tế, (3) Cách lập trình viên sửa lỗi.',
      },
    ],
  },
  {
    id: 'hlab-5',
    code: 'LAB 5',
    title: 'Triển khai & Kiểm thử Giám sát Wazuh 5.0.0 + Suricata IDS',
    appliesTo: 'Môn 8 (Blue Team / SOC theo tài liệu Wazuh 2026)',
    requirements: 'Ubuntu Server 24.04 + Wazuh 5.0.0 + Suricata IDS (4–6GB RAM)',
    steps: [
      {
        id: 'hlab-5-s1',
        stepNumber: 1,
        title: 'Hiểu cấu trúc cài đặt Wazuh 5.0.0',
        description:
          'Trong phiên bản 5.0.0, Wazuh Manager cài tại /var/wazuh-manager và đẩy thẳng log vào Wazuh Indexer (không còn dùng Filebeat). Trên máy trạm Ubuntu Endpoint, Wazuh Agent cài tại /var/ossec.',
      },
      {
        id: 'hlab-5-s2',
        stepNumber: 2,
        title: 'Cấu hình Suricata IDS trên Ubuntu Endpoint',
        description:
          'Cài đặt Suricata và đảm bảo Agent được cấu hình đọc file log JSON của Suricata tại đường dẫn /var/log/suricata/eve.json.',
      },
      {
        id: 'hlab-5-s3',
        stepNumber: 3,
        title: 'Giả lập lưu lượng nghi vấn (Attack Emulation)',
        description:
          'Trên máy Ubuntu Endpoint, gửi một HTTP Request trực tiếp tới địa chỉ IP công cộng bằng curl (Suricata sẽ đánh dấu hành vi truy cập IP trần qua HTTP là đáng ngờ).',
        commandLabel: 'Giả lập cảnh báo & kiểm tra eve.json',
        command: 'curl -s http://1.1.1.1/\nsudo tail -n 1 /var/log/suricata/eve.json # Kiểm tra Suricata đã ghi sự kiện vào eve.json',
      },
      {
        id: 'hlab-5-s4',
        stepNumber: 4,
        title: 'Kiểm tra cảnh báo trên Wazuh Dashboard',
        description:
          'Đăng nhập giao diện web Wazuh Dashboard → vào mục Explore → Discover → gõ bộ lọc truy vấn wazuh.integration.name: suricata trong 15 phút gần nhất. Đối chiếu cảnh báo hiển thị với khung MITRE ATT&CK.',
      },
    ],
  },
];
