import { DialogFrame } from "./DialogFrame";
export function Modal({
  title,
  description,
  children,
  onClose,
  onConfirm,
  confirmLabel,
  danger = false,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  confirmLabel: string;
  danger?: boolean;
}) {
  return (
    <DialogFrame title={title} onClose={onClose} dismissOnBackdrop>
      <section className="modal glass-surface">
        <div className="modal-head">
          <div>
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
          <button className="icon-button" aria-label="关闭对话框" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">
          <button className="button secondary" onClick={onClose}>
            取消
          </button>
          <button className={`button ${danger ? "danger" : "primary"}`} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </section>
    </DialogFrame>
  );
}
