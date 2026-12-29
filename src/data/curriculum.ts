import { LabDefinition, ModuleItem } from '../types/curriculum';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';

export const PDF_CURRICULUM_URL =
  '/assets/aistudio/Giao_Trinh_An_Ninh_Mang_6_Thang_202_Trang_658ec3de.pdf';

export const ALL_MODULES: ModuleItem[] = [...MODULES_PART_1, ...MODULES_PART_2];

export const TOTAL_PERIODS = ALL_MODULES.reduce((sum, m) => sum + m.periods, 0); // 158
export const TOTAL_LESSONS = ALL_MODULES.reduce((sum, m) => sum + m.lessons.length, 0); // 32

export const LAB_DEFINITIONS: LabDefinition[] = [
  {
    id: 'linux-terminal',
    title: 'Lab 1: Terminal Linux & Tính Quyền Bát Phân (chmod / SUID)',
    shortTitle: 'Linux & chmod',
    moduleTag: 'Môn 2',
    durationMinutes: 15,
    objective:
      'Thực hành rà soát tài khoản trái phép, tìm file SUID nguy hiểm, lọc IP Brute-Force trong auth.log và tính quyền bát phân chuẩn rwsr-x--- (4750).',
    xpReward: 120,
    tasks: [
      { id: 'check-passwd', label: 'Kiểm tra tài khoản trong /etc/passwd', hint: 'cat /etc/passwd' },
      { id: 'find-suid', label: 'Tìm các file có bit SUID bất thường', hint: 'find / -perm -4000 -type f 2>/dev/null' },
      { id: 'check-ports', label: 'Xem cổng TCP/UDP đang lắng nghe', hint: 'ss -tulpn' },
      { id: 'grep-log', label: 'Lọc IP Brute-Force từ auth.log', hint: 'grep "Failed password" /var/log/auth.log' },
    ],
  },
  {
    id: 'data-crypto',
    title: 'Lab 2: Biểu Diễn Dữ Liệu (Hex/Binary/Base64) & Hiệu Ứng Tuyết Lở SHA-256',
    shortTitle: 'Dữ liệu & SHA-256',
    moduleTag: 'Môn 3 & 5',
    durationMinutes: 10,
    objective:
      'Chuyển đổi 192/255 sang nhị phân 8-bit và Hex, giải mã chuỗi Base64 thực tế từ giáo trình và kiểm chứng hiệu ứng tuyết lở của SHA-256.',
    xpReward: 120,
    tasks: [
      { id: 'convert-192', label: 'Chuyển đổi số thập phân 192 sang Hex (0xC0)', hint: 'Nhập 192 vào bộ chuyển đổi' },
      { id: 'decode-b64', label: 'Giải mã chuỗi Q3liZXJTZWN1cml0eTIwMjc=', hint: 'Nhấn Giải mã Base64' },
      { id: 'avalanche', label: 'So sánh mã băm SHA-256 của "Cyber123" và "cyber123"', hint: 'Nhấn kiểm chứng SHA-256' },
    ],
  },
  {
    id: 'subnet-osi',
    title: 'Lab 3: Chia Mạng Con CIDR, Đóng Gói OSI & Bắt Tay 3 Bước TCP',
    shortTitle: 'CIDR & TCP/OSI',
    moduleTag: 'Môn 4',
    durationMinutes: 15,
    objective:
      'Tính nhanh dải IP khả dụng và Broadcast của mạng 10.10.20.0/25, giải phẫu Encapsulation 7 tầng OSI và mô phỏng bắt tay TCP so với SYN Flood.',
    xpReward: 120,
    tasks: [
      { id: 'calc-cidr', label: 'Giải bài tập chia mạng con 10.10.20.0/25', hint: 'Nhập 10.10.20.0/25' },
      { id: 'inspect-osi', label: 'Khám phá đủ các tầng Đóng gói (Segment/Packet/Frame)', hint: 'Chọn một tầng OSI' },
      { id: 'run-handshake', label: 'Chạy mô phỏng bắt tay 3 bước TCP (SYN → SYN-ACK → ACK)', hint: 'Nhấn Bắt đầu bắt tay' },
    ],
  },
  {
    id: 'sqli-cookie',
    title: 'Lab 4: SQL Injection vs Prepared Statement & Cờ Bảo Mật Cookie',
    shortTitle: 'SQLi & Cookie',
    moduleTag: 'Môn 3, 5 & 7',
    durationMinutes: 15,
    objective:
      'Thử khai thác biểu mẫu đăng nhập nối chuỗi bằng payload \' OR \'1\'=\'1, sau đó bật Prepared Statement để xác minh bản vá triệt để và kiểm tra 3 cờ Cookie.',
    xpReward: 120,
    tasks: [
      { id: 'exploit-sqli', label: 'Tái hiện lỗ hổng SQLi ở chế độ nối chuỗi', hint: "Nhập ' OR '1'='1" },
      { id: 'verify-patch', label: 'Chuyển sang Prepared Statement để kiểm chứng vá lỗi', hint: 'Chọn chế độ An toàn' },
      { id: 'harden-cookie', label: 'Bật đủ 3 cờ HttpOnly, Secure, SameSite=Strict', hint: 'Bật các công tắc Cookie' },
    ],
  },
  {
    id: 'nmap-burp',
    title: 'Lab 5: Nmap 2026, Bộ Lọc Wireshark & Burp Repeater (IDOR/BOLA)',
    shortTitle: 'Nmap & Burp',
    moduleTag: 'Môn 6 & 7',
    durationMinutes: 20,
    objective:
      'Quét máy mục tiêu 192.168.56.101 bằng Nmap (-sS -sV), lọc gói tin Wireshark tìm mật khẩu văn bản rõ và kiểm tra lỗ hổng IDOR/BOLA trên Burp Repeater.',
    xpReward: 120,
    tasks: [
      { id: 'run-nmap', label: 'Chạy quét Nmap vào 192.168.56.101', hint: 'Chọn lệnh -sS -sV' },
      { id: 'filter-pcap', label: 'Lọc gói tin HTTP chứa mật khẩu hoặc cờ SYN', hint: 'Áp dụng bộ lọc Wireshark' },
      { id: 'test-idor', label: 'Đổi invoice id 88412 → 88413 trong Burp Repeater', hint: 'Sửa ID rồi nhấn Gửi Request' },
    ],
  },
  {
    id: 'soc-dfir',
    title: 'Lab 6: Phân Loại Cảnh Báo SOC (Wazuh 5.0 / Suricata) & Thứ Tự Bay Hơi DFIR',
    shortTitle: 'SOC & DFIR',
    moduleTag: 'Môn 8',
    durationMinutes: 15,
    objective:
      'Thực hiện Alert Triage từ nhật ký Suricata eve.json và Windows Event ID 4769/4688, sau đó sắp xếp đúng nguyên tắc Order of Volatility trong điều tra số.',
    xpReward: 120,
    tasks: [
      { id: 'triage-alert', label: 'Phân loại chính xác cảnh báo SOC (TP / FP)', hint: 'Chọn phán quyết đúng cho 2 cảnh báo' },
      { id: 'order-volatility', label: 'Sắp xếp đúng thứ tự thu thập chứng cứ DFIR', hint: 'Cache/Registers → RAM → Disk → Backup' },
    ],
  },
];
