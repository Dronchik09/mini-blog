'use client';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  isOpen,
  title,
  description,
  confirmLabel = 'Видалити',
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md border border-ink bg-card p-6 shadow-[6px_6px_0px_#141413]">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
          Підтвердження дії
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="cursor-pointer border border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-subtle disabled:opacity-50"
          >
            Скасувати
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="cursor-pointer border border-ink bg-accent px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-card transition-colors hover:bg-accent-hover disabled:opacity-50"
          >
            {isLoading ? 'Видалення...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
