import { AlertPanelProps } from '../types';

export const AlertPanel = ({ alerts, onClose }: AlertPanelProps) => {
  return (
    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 backdrop-blur-sm">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-red-500/20">
            <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-red-400">Alerts</h3>
            <ul className="space-y-1 mt-1">
              {alerts.map((alert, index) => (
                <li key={index} className="text-xs text-red-300">
                  {alert}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-red-500/20 transition-colors text-red-400"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};
