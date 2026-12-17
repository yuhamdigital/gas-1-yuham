import React, { useEffect, useState } from 'react';
import { Check, Flame, RotateCcw } from 'lucide-react';

interface RoutineTask {
  id: string;
  block: 'Manana' | 'Tarde' | 'Cierre';
  title: string;
  detail: string;
  timeEstimate: string;
}

const BUSINESS_ROUTINE_TASKS: RoutineTask[] = [
  {
    id: 'rt-1',
    block: 'Manana',
    title: 'Responder mensajes nuevos en menos de 15 min',
    detail: 'Abre WhatsApp/DMs con tus 4 respuestas rápidas y etiqueta cada lead como Nuevo, Cotizado o Seguimiento.',
    timeEstimate: '15 min',
  },
  {
    id: 'rt-2',
    block: 'Manana',
    title: 'Enviar 5 seguimientos de 24h / 72h',
    detail: 'Revisa quién cotizó hace 1-3 días y escribe con una duda breve o beneficio útil para reactivar la compra.',
    timeEstimate: '10 min',
  },
  {
    id: 'rt-3',
    block: 'Tarde',
    title: 'Publicar 1 pieza de contenido o prueba real',
    detail: 'Usa la rotación Duele / Educa / Prueba en historias, Reel o estado de WhatsApp con enlace directo.',
    timeEstimate: '20 min',
  },
  {
    id: 'rt-4',
    block: 'Tarde',
    title: 'Prospección activa en comunidades o referencias',
    detail: 'Comparte una pieza de valor en grupos de tu ciudad o pide 1 referencia directa a clientes satisfechos.',
    timeEstimate: '15 min',
  },
  {
    id: 'rt-5',
    block: 'Cierre',
    title: 'Registrar conversaciones calificadas y cierres del día',
    detail: 'Anota cuántas personas preguntaron hoy por tu oferta estrella y cuál objeción se repitió más.',
    timeEstimate: '5 min',
  },
];

const LOCAL_ROUTINE_KEY = 'yuham_daily_routine_v1';

export const DailyRoutineView: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_ROUTINE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_ROUTINE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage failure
    }
  }, [checkedIds]);

  const toggleTask = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const completedCount = checkedIds.length;
  const totalCount = BUSINESS_ROUTINE_TASKS.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      <section className="bg-[#161616] border border-[#C8A45C]/35 rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-1 flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              Rutina Diaria de 65 Minutos
            </p>
            <h2 className="font-display font-extrabold text-2xl text-[#F5F0E8]">
              Tu checklist comercial para no improvisar ningún día
            </h2>
            <p className="text-xs sm:text-sm text-[#B8B2A6] mt-1">
              Marca cada bloque al completarlo. La constancia diaria pesa más que trabajar 10 horas un solo lunes.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="font-mono-num text-2xl font-extrabold text-[#C8A45C]">{pct}%</p>
              <p className="text-[11px] text-[#B8B2A6]">
                {completedCount} de {totalCount} bloques
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/10 text-xs font-bold text-[#F5F0E8] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C8A45C]" />
              Reiniciar día
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2.5 w-full bg-[#1F1F1F] rounded-full overflow-hidden my-6">
          <div
            className="h-full bg-[#C8A45C] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="space-y-3">
          {BUSINESS_ROUTINE_TASKS.map((task) => {
            const done = checkedIds.includes(task.id);
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition flex items-start gap-4 cursor-pointer ${
                  done
                    ? 'bg-[#1D1B14] border-[#C8A45C]/50'
                    : 'bg-[#1F1F1F] border-white/10 hover:border-[#C8A45C]/45'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition ${
                    done
                      ? 'bg-[#C8A45C] border-[#C8A45C] text-[#0D0D0D]'
                      : 'border-[#B8B2A6]/40 bg-[#0D0D0D]'
                  }`}
                >
                  {done && <Check className="w-4 h-4 stroke-[3]" />}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono-num uppercase tracking-wider text-[#C8A45C] font-bold">
                      {task.block === 'Manana' ? 'Mañana' : task.block}
                    </span>
                    <span className="text-[11px] font-mono-num text-[#B8B2A6]">
                      ~{task.timeEstimate}
                    </span>
                  </div>
                  <h3
                    className={`font-display font-bold text-base mb-1 ${
                      done ? 'line-through text-[#B8B2A6]' : 'text-[#F5F0E8]'
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B2A6] leading-relaxed">
                    {task.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
