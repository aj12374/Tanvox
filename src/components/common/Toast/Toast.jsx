import { useToast } from '../../../app/providers/ToastProvider';
import './Toast.css';

export function Toast() {
  const { message, visible } = useToast();

  return (
    <div
      className={`tanvox-common-toast-toast${visible ? ' tanvox-common-toast-show' : ''}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
