import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, AlertTriangle, Flame, Swords } from 'lucide-react';
import { ALERT_TYPE_CONFIG } from '../../data/mockData';

function formatTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function AlertIcon({ type }) {
  switch (type) {
    case 'fire':
      return <Flame className="w-3.5 h-3.5 text-danger-light" />;
    case 'gun':
    case 'knife':
      return <AlertTriangle className="w-3.5 h-3.5 text-danger-light" />;
    case 'fight':
      return <Swords className="w-3.5 h-3.5 text-warning-light" />;
    default:
      return <AlertTriangle className="w-3.5 h-3.5 text-neutral-400" />;
  }
}

function SeverityDot({ severity }) {
  const colors = {
    critical: 'bg-danger-light',
    high: 'bg-danger',
    medium: 'bg-warning',
    low: 'bg-neutral-500',
  };
  return (
    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors[severity] || colors.low}`} />
  );
}

export default function AlertLog({ alerts = [], maxItems = 20 }) {
  const displayAlerts = alerts.slice(0, maxItems);

  return (
    <div className="glass-panel-solid rounded-xl overflow-hidden h-full flex flex-col">
      {/* ── Header ── */}
      <div className="px-4 py-3 border-b border-white/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-neutral-200">Alert Log</h2>
          <span className="w-5 h-5 rounded-full bg-danger/15 text-danger-light text-2xs font-semibold flex items-center justify-center">
            {alerts.filter(a => !a.acknowledged).length}
          </span>
        </div>
        <button className="text-2xs text-neutral-500 hover:text-neutral-300 transition-colors font-medium">
          View All
        </button>
      </div>

      {/* ── Alert List ── */}
      <div className="flex-1 overflow-y-auto">
        {displayAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <CheckCircle2 className="w-8 h-8 text-safe/30 mb-3" />
            <p className="text-sm text-neutral-500 font-medium">No active alerts</p>
            <p className="text-2xs text-neutral-600 mt-1">All systems operating normally</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {displayAlerts.map((alert, i) => {
              const typeConfig = ALERT_TYPE_CONFIG[alert.type];
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                  className={`px-4 py-3 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors duration-150 ${
                    !alert.acknowledged ? 'bg-white/[0.01]' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className={`mt-0.5 w-7 h-7 rounded-lg ${typeConfig?.bg || 'bg-neutral-800'} flex items-center justify-center flex-shrink-0`}>
                      <AlertIcon type={alert.type} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <SeverityDot severity={alert.severity} />
                        <p className="text-sm font-medium text-neutral-200 truncate">
                          {alert.label}
                        </p>
                      </div>
                      <p className="text-2xs text-neutral-500 mt-0.5 truncate">
                        {alert.cameraName}
                      </p>
                    </div>

                    {/* Meta */}
                    <div className="flex-shrink-0 text-right">
                      <p className="text-2xs text-neutral-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatTime(alert.timestamp)}
                      </p>
                      <p className={`text-2xs font-mono font-medium mt-0.5 ${typeConfig?.color || 'text-neutral-400'}`}>
                        {alert.confidence}%
                      </p>
                    </div>
                  </div>

                  {/* Acknowledge button for unacknowledged alerts */}
                  {!alert.acknowledged && (
                    <div className="mt-2 ml-10">
                      <button className="text-2xs font-medium text-info-light/70 hover:text-info-light transition-colors">
                        Acknowledge →
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
