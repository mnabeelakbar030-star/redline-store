import { useEffect } from "react";
import { Icon } from "./Icon";
export function Toast({
  message,
  onClose,
  onView,
}: {
  message: string;
  onClose: () => void;
  onView: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 6000);
    return () => clearTimeout(timer);
  }, [message, onClose]);
  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      {message && (
        <div className="toast">
          <span>✓ {message}</span>
          <button onClick={onView} className="text-link">
            View bag
          </button>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Dismiss notification"
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  );
}
