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
      className="m-0 mt-auto sm:m-auto w-full sm:max-w-xl max-w-full rounded-t-3xl sm:rounded-3xl bg-white p-6 sm:p-10 shadow-2xl border-0 modal-mobile sm:modal-desktop"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close modal"
          className="absolute -top-2 -right-2 sm:-top-6 sm:-right-6 text-gray-500 hover:text-black p-1 rounded-lg transition-colors"
        >
          <X size={22} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
