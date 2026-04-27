import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Filter,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Flame,
  Swords,
  ChevronDown,
} from 'lucide-react';
import { ALERT_LOG, ALERT_TYPE_CONFIG } from '../data/mockData';

function formatTimestamp(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

const SEVERITY_COLORS = {
  critical: { dot: 'bg-danger-light', text: 'text-danger-light', bg: 'bg-danger/10', label: 'Critical' },
  high:     { dot: 'bg-danger', text: 'text-danger', bg: 'bg-danger/8', label: 'High' },
  medium:   { dot: 'bg-warning', text: 'text-warning-light', bg: 'bg-warning/10', label: 'Medium' },
  low:      { dot: 'bg-neutral-500', text: 'text-neutral-400', bg: 'bg-neutral-500/10', label: 'Low' },
};

export default function Alerts() {
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'acknowledged'
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = ALERT_LOG.filter((alert) => {
    if (filter === 'active' && alert.acknowledged) return false;
    if (filter === 'acknowledged' && !alert.acknowledged) return false;
    if (typeFilter !== 'all' && alert.type !== typeFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        alert.label.toLowerCase().includes(q) ||
        alert.cameraName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div>
        <h1 className="text-xl font-semibold text-neutral-100 tracking-tight">Alerts</h1>
        <p className="text-sm text-neutral-500 mt-0.5">
          {ALERT_LOG.filter(a => !a.acknowledged).length} unacknowledged · {ALERT_LOG.length} total
        </p>
      </div>

      {/* ── Filters Bar ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-600" />
          <input
            type="text"
            placeholder="Search alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-700 border border-white/[0.04] text-sm text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-info/30 transition-colors"
          />
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-700/60 border border-white/[0.04]">
          {['all', 'active', 'acknowledged'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all duration-200 ${
                filter === f
                  ? 'bg-white/[0.08] text-neutral-100'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Type filter */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-700/60 border border-white/[0.04]">
          {['all', 'fire', 'gun', 'knife', 'fight'].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all duration-200 ${
                typeFilter === t
                  ? 'bg-white/[0.08] text-neutral-100'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {t === 'all' ? 'All Types' : t}
            </button>
          ))}
        </div>
      </div>

      {/* ── Alerts Table ── */}
      <div className="glass-panel-solid rounded-xl overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[auto_1fr_120px_100px_100px_100px] gap-4 px-4 py-2.5 border-b border-white/[0.04] text-2xs font-semibold text-neutral-500 uppercase tracking-wider">
          <span className="w-7">Sev.</span>
          <span>Alert</span>
          <span>Camera</span>
          <span>Type</span>
          <span>Confidence</span>
          <span>Time</span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <CheckCircle2 className="w-10 h-10 text-safe/20 mb-3" />
            <p className="text-sm text-neutral-500 font-medium">No alerts match your filters</p>
            <p className="text-2xs text-neutral-600 mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <AnimatePresence>
            {filtered.map((alert, i) => {
              const sev = SEVERITY_COLORS[alert.severity];
              const typeConf = ALERT_TYPE_CONFIG[alert.type];
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`grid grid-cols-[auto_1fr_120px_100px_100px_100px] gap-4 px-4 py-3 border-b border-white/[0.02] items-center hover:bg-white/[0.02] transition-colors ${
                    !alert.acknowledged ? 'bg-white/[0.01]' : ''
                  }`}
                >
                  {/* Severity */}
                  <div className="w-7 flex justify-center">
                    <span className={`w-2 h-2 rounded-full ${sev.dot}`} />
                  </div>

                  {/* Alert label */}
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${
                      alert.acknowledged ? 'text-neutral-400' : 'text-neutral-200'
                    }`}>
                      {alert.label}
                    </p>
                    {!alert.acknowledged && (
                      <span className="text-2xs text-info-light/60 font-medium">Unacknowledged</span>
                    )}
                  </div>

                  {/* Camera */}
                  <span className="text-xs text-neutral-400 truncate">{alert.cameraName}</span>

                  {/* Type */}
                  <span className={`inline-flex items-center gap-1 text-xs font-medium ${typeConf?.color || 'text-neutral-400'}`}>
                    <span>{typeConf?.icon}</span> {typeConf?.label || alert.type}
                  </span>

                  {/* Confidence */}
                  <div>
                    <span className="text-xs font-mono text-neutral-300">{alert.confidence}%</span>
                    <div className="w-full h-1 mt-1 rounded-full bg-surface-500 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          alert.confidence > 80 ? 'bg-danger-light' : alert.confidence > 60 ? 'bg-warning' : 'bg-neutral-500'
                        }`}
                        style={{ width: `${alert.confidence}%` }}
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <span className="text-2xs text-neutral-500 font-mono">
                    {formatTimestamp(alert.timestamp)}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
