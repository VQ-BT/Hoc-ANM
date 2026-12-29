import { Send } from 'lucide-react';
import { useState } from 'react';

interface NmapBurpLabProps {
  onTaskDone: (taskId: string) => void;
}

const NMAP_OUTPUTS: Record<string, { cmd: string; output: string }> = {
  sn: {
    cmd: 'sudo nmap -sn 192.168.56.0/24',
    output: [
      'Starting Nmap 7.95 ( https://nmap.org )',
      'Nmap scan report for 192.168.56.5 (DC-Lab)',
      'Host is up (0.0008s latency).',
      'Nmap scan report for 192.168.56.50 (SOC-Wazuh)',
      'Host is up (0.0012s latency).',
      'Nmap scan report for 192.168.56.101 (Target-Web)',
      'Host is up (0.0009s latency).',
      'Nmap done: 256 IP addresses (3 hosts up) scanned in 1.42 seconds',
    ].join('\n'),
  },
  sv: {
    cmd: 'sudo nmap -sS -sV 192.168.56.101',
    output: [
      'PORT     STATE SERVICE VERSION',
      '21/tcp   open  ftp     vsftpd 2.3.4 (CẢNH BÁO: phiên bản rất cũ!)',
      '22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu',
      '80/tcp   open  http    Apache httpd 2.4.52 ((Ubuntu))',
      '443/tcp  open  ssl/http nginx 1.24.0',
      '3306/tcp open  mysql   MySQL 8.0.34 (CẢNH BÁO: nên chặn khỏi LAN chung)',
    ].join('\n'),
  },
  os: {
    cmd: 'sudo nmap -O --script ssl-cert -p 443 192.168.56.101',
    output: [
      'PORT    STATE SERVICE',
      '443/tcp open  https',
      '| ssl-cert: Subject: commonName=lab.corp.local',
      '| Not valid after: 2027-06-30T23:59:59',
      'OS details: Linux 5.15 - 6.1 (Ubuntu 22.04/24.04)',
      'Network Distance: 1 hop',
    ].join('\n'),
  },
};

const PCAP_PACKETS = [
  { no: 1, time: '0.001', src: '192.168.56.10', dst: '192.168.56.101', proto: 'TCP', info: '54322 → 80 [SYN] Seq=0 Win=64240', tag: 'syn', stream: 'Client khởi tạo bắt tay TCP SYN tới cổng 80.' },
  { no: 2, time: '0.002', src: '192.168.56.101', dst: '192.168.56.10', proto: 'TCP', info: '80 → 54322 [SYN, ACK] Seq=0 Ack=1', tag: 'other', stream: 'Server phản hồi SYN+ACK.' },
  { no: 3, time: '0.120', src: '192.168.56.10', dst: '192.168.56.5', proto: 'DNS', info: 'Standard query A lab.corp.local', tag: 'dns', stream: 'DNS Query cổng UDP 53 hỏi IP của lab.corp.local.' },
  { no: 4, time: '0.245', src: '192.168.56.10', dst: '192.168.56.101', proto: 'HTTP', info: 'POST /login HTTP/1.1 (application/x-www-form-urlencoded)', tag: 'http', stream: 'POST /login HTTP/1.1\nHost: 192.168.56.101\nContent-Type: application/x-www-form-urlencoded\n\nusername=admin&password=LabPassword2027!' },
  { no: 5, time: '0.410', src: '192.168.56.10', dst: '192.168.56.101', proto: 'TCP', info: '54329 → 22 [SYN] Seq=0 Win=1024', tag: 'syn', stream: 'Nmap Half-Open Scan (-sS) gửi SYN dò cổng 22.' },
];

export function NmapBurpLab({ onTaskDone }: NmapBurpLabProps) {
  const [nmapProfile, setNmapProfile] = useState<'sn' | 'sv' | 'os'>('sv');
  const [nmapRan, setNmapRan] = useState(false);
  const [wiresharkFilter, setWiresharkFilter] = useState<'all' | 'http' | 'syn' | 'dns'>('all');
  const [selectedPacketNo, setSelectedPacketNo] = useState<number>(4);

  // Burp Repeater IDOR Simulator
  const [invoiceId, setInvoiceId] = useState('88412');
  const [apiMode, setApiMode] = useState<'vulnerable' | 'patched'>('vulnerable');
  const [repeaterResponse, setRepeaterResponse] = useState<string>('');

  const filteredPackets = PCAP_PACKETS.filter((p) =>
    wiresharkFilter === 'all' ? true : p.tag === wiresharkFilter,
  );
  const activePacket = PCAP_PACKETS.find((p) => p.no === selectedPacketNo) || PCAP_PACKETS[3];

  const handleSendRepeater = () => {
    const id = invoiceId.trim();
    if (id !== '88412') onTaskDone('test-idor');

    if (id === '88412') {
      setRepeaterResponse(
        `HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "invoice_id": "88412",\n  "owner": "user_a (tài khoản của bạn)",\n  "amount": "1.250.000 VND",\n  "status": "PAID"\n}`,
      );
      return;
    }

    if (apiMode === 'vulnerable') {
      setRepeaterResponse(
        `HTTP/1.1 200 OK  <-- LỖ HỔNG IDOR / BOLA (API1:2023 / A01:2025)\nContent-Type: application/json\n\n{\n  "invoice_id": "${id}",\n  "owner": "khach_hang_khac@corp.local",\n  "amount": "48.900.000 VND",\n  "status": "SENSITIVE_DATA_LEAKED"\n}`,
      );
    } else {
      setRepeaterResponse(
        `HTTP/1.1 403 Forbidden  <-- ĐÃ VÁ LỖI\nContent-Type: application/json\n\n{\n  "error": "Bạn không có quyền truy cập hóa đơn này (WHERE id = ? AND owner_id = jwt.user_id)."\n}`,
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Nmap Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Mô phỏng Quét Mạng Nmap (Mục tiêu Lab: 192.168.56.101)
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              { id: 'sn', label: 'Ping Scan (-sn)' },
              { id: 'sv', label: 'SYN + Version (-sS -sV)' },
              { id: 'os', label: 'OS & SSL Cert (-O --script)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setNmapProfile(item.id);
                setNmapRan(true);
                onTaskDone('run-nmap');
              }}
              className={`min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold cursor-pointer ${
                nmapProfile === item.id && nmapRan
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-slate-800 bg-[#0B1220] p-4 font-mono text-xs text-slate-100">
          <p className="text-sky-400">$ {NMAP_OUTPUTS[nmapProfile].cmd}</p>
          <pre className="mt-2 whitespace-pre-wrap leading-relaxed text-slate-200">
            {nmapRan
              ? NMAP_OUTPUTS[nmapProfile].output
              : 'Chọn một chế độ quét ở trên để chạy Nmap mô phỏng trên dải mạng Host-Only.'}
          </pre>
        </div>
      </div>

      {/* Wireshark Display Filter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Phân tích Gói tin Wireshark (Display Filter & Follow TCP Stream)
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'Tất cả gói' },
              { id: 'http', label: 'http contains "password"' },
              { id: 'syn', label: 'tcp.flags.syn == 1' },
              { id: 'dns', label: 'dns' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setWiresharkFilter(f.id);
                if (f.id !== 'all') onTaskDone('filter-pcap');
              }}
              className={`min-h-[38px] rounded-lg border px-3 font-mono text-xs cursor-pointer ${
                wiresharkFilter === f.id
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-semibold dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2">No</th>
                <th className="px-3 py-2">Source</th>
                <th className="px-3 py-2">Destination</th>
                <th className="px-3 py-2">Proto</th>
                <th className="px-3 py-2">Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredPackets.map((p) => (
                <tr
                  key={p.no}
                  onClick={() => setSelectedPacketNo(p.no)}
                  className={`cursor-pointer ${
                    selectedPacketNo === p.no
                      ? 'bg-[#EFF6FF] dark:bg-blue-950/50'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="px-3 py-2">{p.no}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.src}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{p.dst}</td>
                  <td className="px-3 py-2 font-semibold">{p.proto}</td>
                  <td className="px-3 py-2">{p.info}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 rounded-xl border border-slate-800 bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
          <p className="text-[11px] text-slate-400">Follow TCP Stream — Gói #{activePacket.no}</p>
          <pre className="mt-1.5 whitespace-pre-wrap break-all">{activePacket.stream}</pre>
        </div>
      </div>

      {/* Burp Repeater IDOR/BOLA Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Burp Suite Repeater — Kiểm thử IDOR / BOLA (Case Study 7)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Thử đổi tham số <code>id=88412</code> thành <code>88413</code> rồi nhấn Gửi Request
            </p>
          </div>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setApiMode('vulnerable')}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                apiMode === 'vulnerable'
                  ? 'bg-white text-rose-700 shadow-xs dark:bg-slate-900 dark:text-rose-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Thiếu AuthZ
            </button>
            <button
              type="button"
              onClick={() => setApiMode('patched')}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                apiMode === 'patched'
                  ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Đã kiểm tra quyền
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="flex min-h-[44px] flex-1 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
            <span className="text-slate-500 shrink-0">GET /api/v2/invoices?id=</span>
            <input
              type="text"
              value={invoiceId}
              onChange={(e) => setInvoiceId(e.target.value)}
              aria-label="Tham số invoice id"
              className="min-w-[60px] flex-1 bg-transparent font-bold text-[#1D4ED8] focus:outline-none dark:text-blue-400"
            />
            <span className="hidden sm:inline text-slate-500 shrink-0">HTTP/1.1</span>
          </div>
          <button
            type="button"
            onClick={handleSendRepeater}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Gửi Request</span>
          </button>
        </div>

        {repeaterResponse && (
          <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-100">
            {repeaterResponse}
          </pre>
        )}
      </div>
    </div>
  );
}
