import { ArrowRight, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { calculateSubnet } from '../../utils/cyberTools';

interface SubnetOsiLabProps {
  onTaskDone: (taskId: string) => void;
}

const OSI_LAYERS = [
  { num: 7, name: 'Application', pdu: 'Data', devices: 'Trình duyệt, Web Server, DNS, SSH', header: 'HTTP / DNS / SSH Payload' },
  { num: 6, name: 'Presentation', pdu: 'Data', devices: 'TLS Engine, Encoder', header: 'Mã hóa TLS, nén gzip, UTF-8' },
  { num: 5, name: 'Session', pdu: 'Data', devices: 'API / Session Manager', header: 'Quản lý phiên kết nối' },
  { num: 4, name: 'Transport', pdu: 'Segment / Datagram', devices: 'TCP/UDP Stack, L4 Firewall', header: 'TCP/UDP Header (Port, Flags)' },
  { num: 3, name: 'Network', pdu: 'Packet', devices: 'Router, L3 Switch', header: 'IPv4/IPv6 Header (Src/Dst IP)' },
  { num: 2, name: 'Data Link', pdu: 'Frame', devices: 'Switch, NIC Bridge', header: 'Ethernet II (MAC + CRC Trailer)' },
  { num: 1, name: 'Physical', pdu: 'Bit', devices: 'Cáp đồng/quang, Wi-Fi, Hub', header: 'Chuỗi tín hiệu 0/1' },
];

const TCP_NORMAL_STEPS = [
  { step: 1, from: 'Client', to: 'Server', flag: 'SYN', desc: 'Client gửi cờ SYN (seq=100) xin thiết lập kết nối.' },
  { step: 2, from: 'Server', to: 'Client', flag: 'SYN + ACK', desc: 'Server đồng ý, gửi SYN+ACK (seq=300, ack=101).' },
  { step: 3, from: 'Client', to: 'Server', flag: 'ACK', desc: 'Client xác nhận ACK (ack=301). Kết nối ESTABLISHED!' },
];

const TCP_FLOOD_STEPS = [
  { step: 1, from: 'Botnet (IP giả)', to: 'Server', flag: 'SYN × 100.000', desc: 'Hàng loạt gói SYN giả mạo nguồn dội thẳng vào cổng 80/443.' },
  { step: 2, from: 'Server', to: 'IP giả (mất hút)', flag: 'SYN + ACK (treo)', desc: 'Server mở hàng nghìn kết nối Half-Open chờ bước 3.' },
  { step: 3, from: 'Server', to: 'Tự nghẽn', flag: 'QUEUE FULL', desc: 'Cạn bộ nhớ bảng kết nối, người dùng thật không thể truy cập!' },
];

export function SubnetOsiLab({ onTaskDone }: SubnetOsiLabProps) {
  const [cidrInput, setCidrInput] = useState('10.10.20.0/25');
  const [selectedLayer, setSelectedLayer] = useState(4);
  const [tcpMode, setTcpMode] = useState<'normal' | 'flood'>('normal');
  const [tcpStep, setTcpStep] = useState(0);

  const result = calculateSubnet(cidrInput);
  const activeLayer = OSI_LAYERS.find((l) => l.num === selectedLayer) || OSI_LAYERS[3];
  const steps = tcpMode === 'normal' ? TCP_NORMAL_STEPS : TCP_FLOOD_STEPS;

  const handleCalculate = () => {
    if (result.valid) {
      onTaskDone('calc-cidr');
    }
  };

  return (
    <div className="space-y-6">
      {/* CIDR Subnet Calculator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Máy tính Chia mạng con CIDR (Subnetting)
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Bài tập giáo trình (Môn 4): tính dải IP khả dụng và Broadcast của <strong>10.10.20.0/25</strong>
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <input
            type="text"
            value={cidrInput}
            onChange={(e) => setCidrInput(e.target.value)}
            aria-label="Nhập địa chỉ CIDR"
            placeholder="Ví dụ: 10.10.20.0/25"
            className="min-h-[44px] min-w-[200px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 font-mono text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            type="button"
            onClick={handleCalculate}
            className="min-h-[44px] rounded-xl bg-[#1D4ED8] px-5 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kiểm tra kết quả
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {['10.10.20.0/25', '192.168.1.0/24', '192.168.56.0/26', '172.16.0.0/30'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setCidrInput(preset);
                onTaskDone('calc-cidr');
              }}
              className="min-h-[34px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-[11px] text-slate-700 hover:border-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {preset}
            </button>
          ))}
        </div>

        {!result.valid ? (
          <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
            {result.error}
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Địa chỉ Mạng (Network)', val: result.networkAddress },
                { label: 'Subnet Mask', val: result.subnetMask },
                { label: 'Địa chỉ Broadcast', val: result.broadcastAddress },
                { label: 'Dải IP khả dụng', val: `${result.firstUsable} – ${result.lastUsable}` },
                { label: 'Số Host dùng được', val: `${result.usableHosts} máy (${result.hostBits} bit host)` },
                { label: 'Wildcard Mask', val: result.wildcardMask },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                    {item.val}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-700 overflow-x-auto dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <p>IP Binary:   {result.binaryIp}</p>
              <p>Mask Binary: {result.binaryMask}</p>
            </div>
          </div>
        )}
      </div>

      {/* OSI 7-Layer Encapsulation Explorer */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Mô hình OSI 7 tầng & Đóng gói (Encapsulation)
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            {OSI_LAYERS.map((layer) => {
              const active = layer.num === selectedLayer;
              return (
                <button
                  key={layer.num}
                  type="button"
                  onClick={() => {
                    setSelectedLayer(layer.num);
                    onTaskDone('inspect-osi');
                  }}
                  className={`flex min-h-[42px] w-full items-center justify-between rounded-xl border px-3.5 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-bold dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                  }`}
                >
                  <span>
                    L{layer.num} · {layer.name}
                  </span>
                  <span className="font-mono text-[11px]">{layer.pdu}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
              Tầng {activeLayer.num} — {activeLayer.name}
            </p>
            <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
              Đơn vị dữ liệu (PDU): {activeLayer.pdu}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>Header gắn thêm:</strong> {activeLayer.header}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>Thiết bị / Giao thức tiêu biểu:</strong> {activeLayer.devices}
            </p>
          </div>
        </div>
      </div>

      {/* TCP 3-Way Handshake vs SYN Flood */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Mô phỏng Bắt tay 3 bước TCP vs Tấn công SYN Flood
            </h3>
          </div>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => {
                setTcpMode('normal');
                setTcpStep(0);
              }}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                tcpMode === 'normal'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              TCP chuẩn
            </button>
            <button
              type="button"
              onClick={() => {
                setTcpMode('flood');
                setTcpStep(0);
              }}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                tcpMode === 'flood'
                  ? 'bg-white text-rose-700 shadow-xs dark:bg-slate-900 dark:text-rose-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              SYN Flood (DoS)
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {steps.map((s, idx) => {
            const visible = idx < tcpStep;
            return (
              <div
                key={s.step}
                className={`rounded-xl border p-3.5 transition-all ${
                  visible
                    ? tcpMode === 'normal'
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                      : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                    : 'border-slate-200 bg-slate-50/40 opacity-50 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                  <span>Bước {s.step}:</span>
                  <span>{s.from}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{s.to}</span>
                  <span className="font-mono text-[#1D4ED8] dark:text-blue-400">[{s.flag}]</span>
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTcpStep((prev) => (prev < 3 ? prev + 1 : 3));
              onTaskDone('run-handshake');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-xs font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tcpStep === 0 ? 'Bắt đầu bắt tay' : tcpStep < 3 ? 'Bước tiếp theo' : 'Đã hoàn tất 3 bước'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTcpStep(0)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chạy lại</span>
          </button>
        </div>
      </div>
    </div>
  );
}
