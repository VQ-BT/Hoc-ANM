// Pure, decoupled cybersecurity lab simulation & calculation engines.
// Unit-tested directly via node:test + tsx.

export interface SubnetResult {
  valid: boolean;
  error?: string;
  input: string;
  ip: string;
  prefix: number;
  subnetMask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string;
  lastUsable: string;
  totalAddresses: number;
  usableHosts: number;
  hostBits: number;
  binaryIp: string;
  binaryMask: string;
}

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let result = 0;
  for (const part of parts) {
    if (!/^\d+$/.test(part)) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    result = (result * 256 + n) >>> 0;
  }
  return result;
}

function intToIp(num: number): string {
  const u = num >>> 0;
  return [
    (u >>> 24) & 255,
    (u >>> 16) & 255,
    (u >>> 8) & 255,
    u & 255,
  ].join('.');
}

function intToBinaryOctets(num: number): string {
  const u = num >>> 0;
  return [24, 16, 8, 0]
    .map((shift) => ((u >>> shift) & 255).toString(2).padStart(8, '0'))
    .join('.');
}

export function calculateSubnet(cidrInput: string): SubnetResult {
  const trimmed = cidrInput.trim();
  const match = trimmed.match(/^([0-9.]+)\s*\/\s*(\d{1,2})$/);
  if (!match) {
    return {
      valid: false,
      error: 'Định dạng không hợp lệ. Ví dụ đúng: 10.10.20.0/25 hoặc 192.168.1.0/24',
      input: trimmed,
      ip: '',
      prefix: 0,
      subnetMask: '',
      wildcardMask: '',
      networkAddress: '',
      broadcastAddress: '',
      firstUsable: '',
      lastUsable: '',
      totalAddresses: 0,
      usableHosts: 0,
      hostBits: 0,
      binaryIp: '',
      binaryMask: '',
    };
  }

  const ipInt = ipToInt(match[1]);
  const prefix = Number(match[2]);
  if (ipInt === null) {
    return {
      valid: false,
      error: 'Địa chỉ IPv4 không hợp lệ (mỗi octet phải từ 0 đến 255).',
      input: trimmed,
      ip: match[1],
      prefix,
      subnetMask: '',
      wildcardMask: '',
      networkAddress: '',
      broadcastAddress: '',
      firstUsable: '',
      lastUsable: '',
      totalAddresses: 0,
      usableHosts: 0,
      hostBits: 0,
      binaryIp: '',
      binaryMask: '',
    };
  }
  if (prefix < 0 || prefix > 32) {
    return {
      valid: false,
      error: 'Giá trị CIDR phải nằm trong khoảng /0 đến /32.',
      input: trimmed,
      ip: match[1],
      prefix,
      subnetMask: '',
      wildcardMask: '',
      networkAddress: '',
      broadcastAddress: '',
      firstUsable: '',
      lastUsable: '',
      totalAddresses: 0,
      usableHosts: 0,
      hostBits: 0,
      binaryIp: '',
      binaryMask: '',
    };
  }

  const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const hostBits = 32 - prefix;
  const totalAddresses = Math.pow(2, hostBits);
  const usableHosts = hostBits >= 2 ? totalAddresses - 2 : hostBits === 1 ? 2 : 1;
  const firstUsable = hostBits >= 2 ? intToIp(networkInt + 1) : intToIp(networkInt);
  const lastUsable = hostBits >= 2 ? intToIp(broadcastInt - 1) : intToIp(broadcastInt);

  return {
    valid: true,
    input: trimmed,
    ip: intToIp(ipInt),
    prefix,
    subnetMask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstUsable,
    lastUsable,
    totalAddresses,
    usableHosts,
    hostBits,
    binaryIp: intToBinaryOctets(ipInt),
    binaryMask: intToBinaryOctets(maskInt),
  };
}

export interface ChmodState {
  suid: boolean;
  sgid: boolean;
  sticky: boolean;
  owner: { r: boolean; w: boolean; x: boolean };
  group: { r: boolean; w: boolean; x: boolean };
  others: { r: boolean; w: boolean; x: boolean };
}

export function chmodStateToOctal(state: ChmodState): string {
  const special = (state.suid ? 4 : 0) + (state.sgid ? 2 : 0) + (state.sticky ? 1 : 0);
  const triad = (t: { r: boolean; w: boolean; x: boolean }) =>
    (t.r ? 4 : 0) + (t.w ? 2 : 0) + (t.x ? 1 : 0);
  const base = `${triad(state.owner)}${triad(state.group)}${triad(state.others)}`;
  return special > 0 ? `${special}${base}` : base;
}

export function chmodStateToSymbolic(state: ChmodState): string {
  const ownerX = state.suid ? (state.owner.x ? 's' : 'S') : state.owner.x ? 'x' : '-';
  const groupX = state.sgid ? (state.group.x ? 's' : 'S') : state.group.x ? 'x' : '-';
  const othersX = state.sticky ? (state.others.x ? 't' : 'T') : state.others.x ? 'x' : '-';
  return (
    (state.owner.r ? 'r' : '-') +
    (state.owner.w ? 'w' : '-') +
    ownerX +
    (state.group.r ? 'r' : '-') +
    (state.group.w ? 'w' : '-') +
    groupX +
    (state.others.r ? 'r' : '-') +
    (state.others.w ? 'w' : '-') +
    othersX
  );
}

export function parseOctalChmod(octal: string): ChmodState | null {
  const trimmed = octal.trim();
  if (!/^[0-7]{3,4}$/.test(trimmed)) return null;
  const normalized = trimmed.length === 3 ? `0${trimmed}` : trimmed;
  const [s, o, g, t] = normalized.split('').map(Number);
  return {
    suid: (s & 4) !== 0,
    sgid: (s & 2) !== 0,
    sticky: (s & 1) !== 0,
    owner: { r: (o & 4) !== 0, w: (o & 2) !== 0, x: (o & 1) !== 0 },
    group: { r: (g & 4) !== 0, w: (g & 2) !== 0, x: (g & 1) !== 0 },
    others: { r: (t & 4) !== 0, w: (t & 2) !== 0, x: (t & 1) !== 0 },
  };
}

export function decimalToRepresentations(value: number): {
  valid: boolean;
  binary8: string;
  hex: string;
  asciiHint: string;
} {
  if (!Number.isInteger(value) || value < 0 || value > 255) {
    return { valid: false, binary8: '', hex: '', asciiHint: '' };
  }
  const binary8 = value.toString(2).padStart(8, '0');
  const hex = `0x${value.toString(16).toUpperCase().padStart(2, '0')}`;
  const asciiHint = value >= 32 && value <= 126 ? String.fromCharCode(value) : 'Ký tự điều khiển / không in được';
  return { valid: true, binary8, hex, asciiHint };
}

export function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function decodeBase64Utf8(b64: string): { ok: boolean; value: string } {
  try {
    const cleaned = b64.trim();
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    return { ok: true, value: decoded };
  } catch {
    return { ok: false, value: 'Chuỗi Base64 không hợp lệ (kiểm tra ký tự hoặc dấu đệm =).' };
  }
}

export interface SqlSimRow {
  id: number;
  username: string;
  role: string;
  email: string;
}

const DEMO_SQL_USERS: SqlSimRow[] = [
  { id: 1, username: 'admin', role: 'Administrator', email: 'admin@corp.local' },
  { id: 2, username: 'analyst01', role: 'SOC Analyst', email: 'analyst01@corp.local' },
  { id: 3, username: 'student', role: 'Học viên', email: 'student@corp.local' },
];

export interface SqlSimResult {
  queryRendered: string;
  injected: boolean;
  rows: SqlSimRow[];
  message: string;
  severity: 'safe' | 'vulnerable';
}

export function simulateSqlLogin(userInput: string, mode: 'vulnerable' | 'parameterized'): SqlSimResult {
  const input = userInput;
  if (mode === 'parameterized') {
    const exactMatch = DEMO_SQL_USERS.filter((u) => u.username === input);
    return {
      queryRendered: `cursor.execute("SELECT id, username, role, email FROM users WHERE username = ?", (${JSON.stringify(input)},))`,
      injected: false,
      rows: exactMatch,
      severity: 'safe',
      message:
        exactMatch.length > 0
          ? `Tìm thấy đúng ${exactMatch.length} tài khoản khớp chính xác tên người dùng.`
          : 'Không có tài khoản nào trùng khớp. Prepared Statement coi toàn bộ đầu vào là dữ liệu thuần túy, vô hiệu hóa SQL Injection.',
    };
  }

  const queryRendered = `SELECT id, username, role, email FROM users WHERE username = '${input}'`;
  const normalized = input.toLowerCase().replace(/\s+/g, ' ');
  const isTautology =
    /'\s*or\s*'1'\s*=\s*'1/.test(normalized) ||
    /'\s*or\s*1\s*=\s*1/.test(normalized) ||
    /'\s*or\s*true/.test(normalized) ||
    /admin'\s*--/.test(normalized);

  if (/'\s*or\s*'1'\s*=\s*'1|'\s*or\s*1\s*=\s*1|'\s*or\s*true/.test(normalized)) {
    return {
      queryRendered,
      injected: true,
      rows: DEMO_SQL_USERS,
      severity: 'vulnerable',
      message:
        'BỊ KHAI THÁC! Biểu thức điều kiện luôn ĐÚNG làm lộ toàn bộ bảng users và vượt qua bước đăng nhập.',
    };
  }

  if (/admin'\s*--/.test(normalized)) {
    return {
      queryRendered,
      injected: true,
      rows: [DEMO_SQL_USERS[0]],
      severity: 'vulnerable',
      message:
        'BỊ KHAI THÁC! Dấu -- đã vô hiệu hóa phần kiểm tra mật khẩu phía sau, trả về trực tiếp tài khoản admin.',
    };
  }

  if (/union\s+select/.test(normalized)) {
    return {
      queryRendered,
      injected: true,
      rows: DEMO_SQL_USERS,
      severity: 'vulnerable',
      message:
        'Phát hiện cấu trúc UNION SELECT: kẻ tấn công có thể ghép thêm cột nhạy cảm nếu số cột khớp nhau.',
    };
  }

  const direct = DEMO_SQL_USERS.filter((u) => u.username === input.trim());
  return {
    queryRendered,
    injected: isTautology,
    rows: direct,
    severity: direct.length > 0 ? 'vulnerable' : 'safe',
    message:
      direct.length > 0
        ? `Trả về tài khoản "${direct[0].username}" bằng cách nối chuỗi trực tiếp (vẫn còn lỗ hổng nếu gặp dấu nháy đơn).`
        : input.includes("'")
          ? 'HTTP 500 Internal Server Error — Lỗi cú pháp SQL do dấu nháy đơn chưa được thoát (dấu hiệu điển hình của SQLi).'
          : 'Không tìm thấy tài khoản khớp. Thử nhập: \' OR \'1\'=\'1 để kiểm chứng.',
  };
}

export interface TerminalCommandResult {
  output: string;
  taskCompleted?: string;
}

export function evaluateLinuxCommand(rawCmd: string): TerminalCommandResult {
  const cmd = rawCmd.trim();
  if (!cmd) return { output: '' };

  if (cmd === 'help') {
    return {
      output: [
        'Các lệnh được hỗ trợ trong Lab:',
        '  pwd                                  In thư mục hiện tại',
        '  ls -la /etc/ssh/                     Xem file ẩn và quyền truy cập',
        '  cat /etc/passwd                      Xem danh sách tài khoản hệ thống',
        '  id                                   Xem UID, GID và nhóm hiện tại',
        '  sudo -l                              Kiểm tra quyền sudo',
        '  find / -perm -4000 -type f 2>/dev/null  Tìm file có bit SUID',
        '  ss -tulpn                            Kiểm tra cổng TCP/UDP đang lắng nghe',
        '  grep "Failed password" /var/log/auth.log  Lọc đăng nhập SSH thất bại',
        '  cat /proc/sys/kernel/randomize_va_space   Kiểm tra trạng thái ASLR',
        '  echo $PATH                           Kiểm tra biến môi trường PATH',
        '  clear                                Xóa màn hình terminal',
      ].join('\n'),
    };
  }

  if (cmd === 'pwd') {
    return { output: '/home/analyst01' };
  }

  if (cmd === 'id') {
    return { output: 'uid=1001(analyst01) gid=1001(analyst01) groups=1001(analyst01),27(sudo)' };
  }

  if (cmd.startsWith('ls')) {
    if (cmd.includes('/etc/ssh')) {
      return {
        output: [
          'total 36',
          'drwxr-xr-x 4 root root 4096 Jan 17 09:00 .',
          'drwxr-xr-x 95 root root 4096 Jan 17 09:00 ..',
          '-rw-r--r-- 1 root root 3254 Jan 17 09:00 sshd_config',
          '-rw------- 1 root root  411 Jan 17 09:00 ssh_host_ed25519_key',
          '-rw-r--r-- 1 root root   98 Jan 17 09:00 ssh_host_ed25519_key.pub',
        ].join('\n'),
      };
    }
    return {
      output: [
        'total 24',
        'drwxr-x--- 3 analyst01 analyst01 4096 Jan 23 08:15 .',
        '-rw------- 1 analyst01 analyst01 2489 Jan 23 08:14 id_ed25519',
        '-rw-r--r-- 1 analyst01 analyst01  644 Jan 23 08:12 lab_notes.txt',
        '-rwsr-x--- 1 root      secgroup  1280 Jan 23 08:10 audit_helper',
      ].join('\n'),
    };
  }

  if (cmd.includes('/etc/passwd')) {
    return {
      output: [
        'root:x:0:0:root:/root:/bin/bash',
        'daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin',
        'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin',
        'sshd:x:108:65534::/run/sshd:/usr/sbin/nologin',
        'analyst01:x:1001:1001:SOC Analyst:/home/analyst01:/bin/bash',
        'backdoor_tmp:x:1002:1002::/tmp/.svc:/bin/bash   <-- CẢNH BÁO: tài khoản lạ!',
      ].join('\n'),
      taskCompleted: 'check-passwd',
    };
  }

  if (cmd.includes('/etc/shadow')) {
    return { output: 'cat: /etc/shadow: Permission denied (chỉ tài khoản root có quyền đọc hash mật khẩu)' };
  }

  if (cmd === 'sudo -l') {
    return {
      output: [
        'Matching Defaults entries for analyst01 on kali-lab:',
        '    env_reset, mail_badpass',
        'User analyst01 may run the following commands on kali-lab:',
        '    (ALL : ALL) ALL',
        'Ghi chú Blue Team: Luôn rà soát quyền NOPASSWD bất thường trên /usr/bin/python3 hoặc /usr/bin/vim.',
      ].join('\n'),
    };
  }

  if (cmd.includes('find') && cmd.includes('-4000')) {
    return {
      output: [
        '/usr/bin/passwd',
        '/usr/bin/sudo',
        '/usr/bin/chsh',
        '/usr/local/bin/backup_old   <-- CẢNH BÁO: file SUID tùy chỉnh cần kiểm tra!',
      ].join('\n'),
      taskCompleted: 'find-suid',
    };
  }

  if (cmd.startsWith('ss') && cmd.includes('tulpn')) {
    return {
      output: [
        'Netid  State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port  Process',
        'tcp    LISTEN  0       128     0.0.0.0:22           0.0.0.0:*          users:(("sshd",pid=512))',
        'tcp    LISTEN  0       511     0.0.0.0:80           0.0.0.0:*          users:(("nginx",pid=688))',
        'tcp    LISTEN  0       10      127.0.0.1:9001       0.0.0.0:*          users:(("debug_svc",pid=1442))',
      ].join('\n'),
      taskCompleted: 'check-ports',
    };
  }

  if (cmd.includes('grep') && cmd.includes('auth.log')) {
    return {
      output: [
        'Jan 25 02:14:01 srv sshd[902]: Failed password for root from 203.0.113.45 port 44122 ssh2',
        'Jan 25 02:14:03 srv sshd[902]: Failed password for root from 203.0.113.45 port 44123 ssh2',
        'Jan 25 02:14:05 srv sshd[904]: Failed password for admin from 203.0.113.45 port 44124 ssh2',
        'Jan 25 02:14:07 srv sshd[906]: Failed password for invalid user test from 198.51.100.12 port 51200 ssh2',
        'Jan 25 02:14:11 srv sshd[908]: Failed password for root from 203.0.113.45 port 44125 ssh2',
        '-> Top IP Brute-Force: 203.0.113.45 (4 lần thất bại liên tiếp)',
      ].join('\n'),
      taskCompleted: 'grep-log',
    };
  }

  if (cmd.includes('randomize_va_space')) {
    return {
      output: '2   (ASLR đang bật đầy đủ — địa chỉ Stack, Heap, thư viện được xáo trộn mỗi lần chạy)',
    };
  }

  if (cmd === 'echo $PATH') {
    return { output: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin' };
  }

  if (cmd.startsWith('chmod ')) {
    const mode = cmd.split(/\s+/)[1] || '';
    const parsed = parseOctalChmod(mode);
    if (parsed) {
      return {
        output: `Đã cập nhật mô phỏng quyền thành ${chmodStateToOctal(parsed)} (${chmodStateToSymbolic(parsed)}).`,
      };
    }
    return { output: 'Cú pháp ví dụ: chmod 600 id_ed25519 hoặc chmod 4750 audit_helper' };
  }

  return {
    output: `bash: ${cmd.split(' ')[0]}: lệnh chưa có trong mô phỏng. Gõ "help" để xem danh sách lệnh Lab.`,
  };
}
