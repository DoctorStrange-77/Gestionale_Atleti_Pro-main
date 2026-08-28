import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { AppWorkspace } from '../../types';
import { Building2, Dumbbell } from 'lucide-react';

export const WorkspaceToggle: React.FC = () => {
  const { workspace, setWorkspace } = useWorkspace();

  const options: { value: AppWorkspace; label: string; icon: React.ReactNode }[] = [
    {
      value: 'gestionale',
      label: 'GESTIONALE',
      icon: <Building2 className="w-3.5 h-3.5" />,
    },
    {
      value: 'coaching',
      label: 'COACHING',
      icon: <Dumbbell className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-0.5">
      {options.map((opt) => {
        const isActive = workspace === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => setWorkspace(opt.value)}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all
              ${isActive
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 shadow-md shadow-amber-500/20'
                : 'text-zinc-400 hover:text-zinc-200'
              }
            `}
            aria-label={`Passa a ${opt.label}`}
          >
            {opt.icon}
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
