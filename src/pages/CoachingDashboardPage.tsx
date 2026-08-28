import React from 'react';
import {
  Users,
  Dumbbell,
  AlertCircle,
  Activity,
} from 'lucide-react';

export const CoachingDashboardPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-zinc-100">
          COACHING DASHBOARD
        </h2>
        <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-xl leading-relaxed">
          Gestione tecnica degli atleti e della programmazione.
        </p>
      </div>

      {/* Placeholder KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Atleti Attivi */}
        <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl flex flex-col items-start gap-3 transition-all hover:border-zinc-700">
          <div className="flex items-center gap-2.5 w-full justify-between">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
              Atleti Attivi
            </span>
            <Users className="w-4 h-4 text-blue-400 shrink-0" />
          </div>
          <span className="text-2xl font-black text-zinc-200">--</span>
        </div>

        {/* Programmi Attivi */}
        <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl flex flex-col items-start gap-3 transition-all hover:border-zinc-700">
          <div className="flex items-center gap-2.5 w-full justify-between">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
              Programmi Attivi
            </span>
            <Dumbbell className="w-4 h-4 text-green-400 shrink-0" />
          </div>
          <span className="text-2xl font-black text-zinc-200">--</span>
        </div>

        {/* Atleti Senza Programma */}
        <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl flex flex-col items-start gap-3 transition-all hover:border-zinc-700">
          <div className="flex items-center gap-2.5 w-full justify-between">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
              Atleti Senza Programma
            </span>
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          </div>
          <span className="text-2xl font-black text-zinc-200">--</span>
        </div>

        {/* Attività da Controllare */}
        <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl flex flex-col items-start gap-3 transition-all hover:border-zinc-700">
          <div className="flex items-center gap-2.5 w-full justify-between">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
              Attività da Controllare
            </span>
            <Activity className="w-4 h-4 text-amber-400 shrink-0" />
          </div>
          <span className="text-2xl font-black text-zinc-200">Da configurare</span>
        </div>
      </div>

      {/* Empty placeholder area */}
      <div className="p-8 bg-zinc-900/60 border border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center gap-3 text-zinc-500">
        <Dumbbell className="w-10 h-10 text-zinc-700" />
        <p className="text-sm font-medium">
          Le funzionalità Coaching saranno implementate nelle prossime fasi.
        </p>
      </div>
    </div>
  );
};