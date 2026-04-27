import { motion } from 'framer-motion';

export default function StatCard({ label, value, icon: Icon, trend, color = 'info' }) {
  const colorMap = {
    info: { icon: 'text-info-light', bg: 'bg-info/10', border: 'border-info/10' },
    danger: { icon: 'text-danger-light', bg: 'bg-danger/10', border: 'border-danger/10' },
    warning: { icon: 'text-warning-light', bg: 'bg-warning/10', border: 'border-warning/10' },
    safe: { icon: 'text-safe-light', bg: 'bg-safe/10', border: 'border-safe/10' },
  };

  const c = colorMap[color] || colorMap.info;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`glass-panel-solid rounded-xl p-4 card-hover border ${c.border}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="metric-label mb-1.5">{label}</p>
          <p className="metric-value text-neutral-100">{value}</p>
          {trend && (
            <p className={`text-2xs font-medium mt-1 ${
              trend.startsWith('+') ? 'text-safe-light' : trend.startsWith('-') ? 'text-danger-light' : 'text-neutral-500'
            }`}>
              {trend}
            </p>
          )}
        </div>
        <div className={`w-10 h-10 rounded-lg ${c.bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${c.icon}`} />
        </div>
      </div>
    </motion.div>
  );
}
