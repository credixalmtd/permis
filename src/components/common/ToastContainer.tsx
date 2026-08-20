import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(t => {
        let Icon = Info;
        let border = 'border-blue-500 bg-white text-slate-800';
        let iconColor = 'text-blue-500';

        if (t.type === 'success') {
          Icon = CheckCircle2;
          border = 'border-emerald-500 bg-white text-slate-800';
          iconColor = 'text-emerald-500';
        } else if (t.type === 'error') {
          Icon = AlertCircle;
          border = 'border-rose-500 bg-white text-slate-800';
          iconColor = 'text-rose-500';
        } else if (t.type === 'warning') {
          Icon = AlertTriangle;
          border = 'border-amber-500 bg-white text-slate-800';
          iconColor = 'text-amber-500';
        }

        return (
          <div
            key={t.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-xl border-l-4 ${border} flex items-start gap-3 bg-white/95 backdrop-blur-xs transition-all animate-in slide-in-from-right-4 fade-in duration-200`}
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900 leading-snug">{t.title}</h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{t.message}</p>
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
