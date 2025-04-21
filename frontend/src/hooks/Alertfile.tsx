
import classNames from 'classnames';

export type AlertType = 'success' | 'error';

interface AlertProps {
  message: string;
  subMessage?: string;
  type: AlertType;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, subMessage, type, onClose }) => {
  return (
    <div
      className={classNames(
        'flex items-start justify-between p-4 border rounded-md shadow-md w-full max-w-xl mx-auto mt-4',
        {
          'bg-green-100 border-green-400 text-green-800': type === 'success',
          'bg-red-100 border-red-400 text-red-800': type === 'error',
        }
      )}
    >
      <div>
        <p className="font-semibold">{message}</p>
        {subMessage && <p className="text-sm">{subMessage}</p>}
      </div>
      <button onClick={onClose} className="ml-4 mt-1 text-lg font-bold">
        <h1>X</h1>
      </button>
    </div>
  );
};

export default Alert;
