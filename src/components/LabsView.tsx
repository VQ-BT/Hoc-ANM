import { ArrowRight, CheckCircle2, Circle, Server } from 'lucide-react';
import { useCallback, useState } from 'react';
import { LAB_DEFINITIONS } from '../data/curriculum';
import { LabId, UserProgressState } from '../types/curriculum';
import { DataCryptoLab } from './labs/DataCryptoLab';
import { LinuxTerminalLab } from './labs/LinuxTerminalLab';
import { NmapBurpLab } from './labs/NmapBurpLab';
import { SocDfirLab } from './labs/SocDfirLab';
import { SqliCookieLab } from './labs/SqliCookieLab';
import { SubnetOsiLab } from './labs/SubnetOsiLab';

interface LabsViewProps {
  selectedLabId: LabId;
  onSelectLab: (labId: LabId) => void;
  progress: UserProgressState;
  onMarkLabComplete: (labId: LabId) => void;
  onOpenHomeLabGuide: () => void;
}

export function LabsView({
  selectedLabId,
  onSelectLab,
  progress,
  onMarkLabComplete,
  onOpenHomeLabGuide,
}: LabsViewProps) {
  const [completedTasks, setCompletedTasks] = useState<Record<string, string[]>>({});
  const activeLab = LAB_DEFINITIONS.find((l) => l.id === selectedLabId) || LAB_DEFINITIONS[0];
  const activeLabTasks = completedTasks[activeLab.id] || [];
  const isLabDone = progress.completedLabs.includes(activeLab.id);

  const handleTaskDone = useCallback(
    (labId: LabId, taskId: string) => {
      setCompletedTasks((prev) => {
        const current = prev[labId] || [];
        if (current.includes(taskId)) return prev;
        const nextList = [...current, taskId];
        const labDef = LAB_DEFINITIONS.find((l) => l.id === labId);
        if (labDef && nextList.length >= labDef.tasks.length) {
          onMarkLabComplete(labId);
        }
        return { ...prev, [labId]: nextList };
      });
    },
    [onMarkLabComplete],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
          <Server className="h-4 w-4 shrink-0 text-[#0F766E] dark:text-teal-400" aria-hidden="true" />
          <span>
            Muốn dựng máy ảo thật tại nhà (VirtualBox, Kali, Nmap, Burp, Wazuh 5.0.0 + Suricata)?
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenHomeLabGuide}
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#0F766E]/30 bg-teal-50/70 px-3.5 text-xs font-semibold text-[#0F766E] hover:bg-teal-100/70 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Hướng dẫn dựng Home Lab thật (5 bài)</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Lab Selector Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {LAB_DEFINITIONS.map((lab) => {
          const active = lab.id === activeLab.id;
          const done = progress.completedLabs.includes(lab.id);
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => onSelectLab(lab.id)}
              className={`flex min-h-[56px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{lab.shortTitle}</p>
                <p className="mt-0.5 text-[11px] opacity-80 truncate">
                  {lab.moduleTag} · {lab.durationMinutes} phút
                </p>
              </div>
              {done && (
                <CheckCircle2
                  className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-label="Đã hoàn thành"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Lab Header & Task Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
              {activeLab.moduleTag} · {activeLab.durationMinutes} phút · +{activeLab.xpReward} XP
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
              {activeLab.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {activeLab.objective}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onMarkLabComplete(activeLab.id)}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              isLabDone
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{isLabDone ? 'Đã hoàn thành Lab' : 'Xác nhận hoàn thành Lab'}</span>
          </button>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {activeLab.tasks.map((task) => {
            const done = isLabDone || activeLabTasks.includes(task.id);
            return (
              <div
                key={task.id}
                className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <div className="min-w-0">
                  <p className={`font-medium ${done ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-800 dark:text-slate-200'}`}>
                    {task.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    {task.hint}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lab Interactive Canvas */}
      {activeLab.id === 'linux-terminal' && (
        <LinuxTerminalLab
          completedTasks={activeLabTasks}
          onTaskDone={(taskId) => handleTaskDone('linux-terminal', taskId)}
        />
      )}
      {activeLab.id === 'data-crypto' && (
        <DataCryptoLab onTaskDone={(taskId) => handleTaskDone('data-crypto', taskId)} />
      )}
      {activeLab.id === 'subnet-osi' && (
        <SubnetOsiLab onTaskDone={(taskId) => handleTaskDone('subnet-osi', taskId)} />
      )}
      {activeLab.id === 'sqli-cookie' && (
        <SqliCookieLab onTaskDone={(taskId) => handleTaskDone('sqli-cookie', taskId)} />
      )}
      {activeLab.id === 'nmap-burp' && (
        <NmapBurpLab onTaskDone={(taskId) => handleTaskDone('nmap-burp', taskId)} />
      )}
      {activeLab.id === 'soc-dfir' && (
        <SocDfirLab onTaskDone={(taskId) => handleTaskDone('soc-dfir', taskId)} />
      )}
    </div>
  );
}
