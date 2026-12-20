import { ConfirmDialogState } from '../types';
import { X } from 'lucide-react';

interface ConfirmModalProps {
  dialog: ConfirmDialogState | null;
  isBusy: boolean;
  onClose: () => void;
}

export function ConfirmModal({ dialog, isBusy, onClose }: ConfirmModalProps) {
  if (!dialog?.open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
          <h3
            id="confirm-dialog-title"
            className="text-lg font-semibold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {dialog.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            aria-label="Close confirmation dialog"
            className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>{dialog.description}</p>
          {dialog.details && dialog.details.length > 0 && (
            <ul className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 space-y-1.5 text-xs text-slate-700">
              {dialog.details.map((line, i) => (
                <li key={i} className="leading-snug">
                  {line}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={async () => {
              await dialog.onConfirm();
            }}
            disabled={isBusy}
            className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-60 ${
              dialog.tone === 'danger'
                ? 'bg-[#b91c1c] hover:bg-[#991b1b]'
                : 'bg-[#0f172a] hover:bg-[#1e293b]'
            }`}
          >
            {isBusy ? 'Processing…' : dialog.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
