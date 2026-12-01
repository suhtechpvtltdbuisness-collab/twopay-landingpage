import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/**
 * Accessible modal wrapper backed by the native <dialog> element.
 */
export default function Modal({ isShow, onClose, titleId, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isShow && !dialog.open) {
      dialog.showModal();
    } else if (!isShow && dialog.open) {
      dialog.close();
    }
  }, [isShow]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-0 mt-auto sm:m-auto w-full sm:max-w-md max-w-full rounded-t-3xl sm:rounded-3xl bg-white p-6 sm:p-9 shadow-2xl border border-slate-200/80 modal-mobile sm:modal-desktop"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close modal"
          className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 text-slate-400 hover:text-[#062348] hover:bg-slate-100 p-2 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
