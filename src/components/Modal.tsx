import { useEffect, type ReactNode } from "react";
import { CloseIcon } from "./icons";

interface Props {
  labelledBy: string;
  onClose: () => void;
  side?: boolean;
  children: ReactNode;
}

// A dialog that closes on Escape, on the close button, or on a click outside it.
export function Modal({ labelledBy, onClose, side = false, children }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={`overlay${side ? " overlay-side" : ""}`} onClick={onClose}>
      <div
        className={side ? "drawer" : "modal"}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close" autoFocus>
          <CloseIcon />
        </button>
        {children}
      </div>
    </div>
  );
}
