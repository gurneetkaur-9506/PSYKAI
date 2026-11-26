import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useSynapse } from '../../context/SynapseContext';

export function Toast() {
  const { toast, dismissToast } = useSynapse();

  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />,
    info: <Info className="w-4 h-4 text-[#00D4FF] shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-[#FFB4AB] shrink-0" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1D2330] border border-[#232938] shadow-[0_12px_32px_-4px_rgba(0,0,0,0.6)] text-sm text-[#F1F5F9]"
    >
      {iconMap[toast.tone]}
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="p-1 rounded-md text-[#94A3B8] hover:text-[#F1F5F9] transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
