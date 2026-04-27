import { motion } from 'framer-motion';
import {
  FileBarChart,
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
} from 'lucide-react';

const REPORTS = [
  {
    id: 'rpt-001',
    title: 'Weekly Security Summary',
    period: 'Apr 7 – Apr 13, 2026',
    generated: 'Apr 14, 2026 · 06:00 AM',
    alerts: 23,
    resolved: 21,
    avgResponse: '1m 12s',
    trend: 'down',
  },
  {
    id: 'rpt-002',
    title: 'Monthly Incident Report',
    period: 'March 2026',
    generated: 'Apr 1, 2026 · 06:00 AM',
    alerts: 87,
    resolved: 84,
    avgResponse: '1m 34s',
    trend: 'up',
  },
  {
    id: 'rpt-003',
    title: 'Weekly Security Summary',
    period: 'Mar 31 – Apr 6, 2026',
    generated: 'Apr 7, 2026 · 06:00 AM',
    alerts: 19,
    resolved: 19,
    avgResponse: '58s',
    trend: 'down',
  },
  {
    id: 'rpt-004',
    title: 'Quarterly Analysis',
    period: 'Q1 2026',
    generated: 'Apr 2, 2026 · 08:00 AM',
    alerts: 312,
    resolved: 298,
    avgResponse: '1m 45s',
    trend: 'stable',
  },
];

function TrendIcon({ trend }) {
  if (trend === 'up') return <TrendingUp className="w-3.5 h-3.5 text-danger-light" />;
  if (trend === 'down') return <TrendingDown className="w-3.5 h-3.5 text-safe-light" />;
  return <Minus className="w-3.5 h-3.5 text-neutral-500" />;
}

export default function Reports() {
  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-neutral-100 tracking-tight">Reports</h1>
          <p className="text-sm text-neutral-500 mt-0.5">Automated security reports and analytics</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-info/10 text-info-light text-sm font-medium hover:bg-info/20 transition-colors border border-info/10">
          <FileBarChart className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* ── Quick Stats ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel-solid rounded-xl p-4">
          <p className="metric-label">This Week</p>
          <p className="metric-value text-neutral-100 mt-1">12</p>
          <p className="text-2xs text-safe-light font-medium mt-1">↓ 32% vs last week</p>
        </div>
        <div className="glass-panel-solid rounded-xl p-4">
          <p className="metric-label">Resolution Rate</p>
          <p className="metric-value text-neutral-100 mt-1">96.2%</p>
          <p className="text-2xs text-safe-light font-medium mt-1">↑ 1.4% improvement</p>
        </div>
        <div className="glass-panel-solid rounded-xl p-4">
          <p className="metric-label">False Positive Rate</p>
          <p className="metric-value text-neutral-100 mt-1">3.1%</p>
          <p className="text-2xs text-safe-light font-medium mt-1">↓ 0.8% reduction</p>
        </div>
      </div>

      {/* ── Report List ── */}
      <div className="glass-panel-solid rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-white/[0.04]">
          <h2 className="text-sm font-semibold text-neutral-200">Generated Reports</h2>
        </div>

        <div className="divide-y divide-white/[0.03]">
          {REPORTS.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="px-4 py-4 hover:bg-white/[0.02] transition-colors flex items-center gap-4"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-info/8 border border-info/10 flex items-center justify-center flex-shrink-0">
                <FileBarChart className="w-5 h-5 text-info-light/60" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200">{report.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-2xs text-neutral-500">
                    <Calendar className="w-3 h-3" /> {report.period}
                  </span>
                  <span className="flex items-center gap-1 text-2xs text-neutral-600">
                    <Clock className="w-3 h-3" /> {report.generated}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="hidden sm:flex items-center gap-6 flex-shrink-0">
                <div className="text-center">
                  <p className="text-sm font-semibold text-neutral-200">{report.alerts}</p>
                  <p className="text-2xs text-neutral-600">Alerts</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-safe-light">{report.resolved}</p>
                  <p className="text-2xs text-neutral-600">Resolved</p>
                </div>
                <div className="flex items-center gap-1">
                  <TrendIcon trend={report.trend} />
                </div>
              </div>

              {/* Download */}
              <button className="p-2.5 rounded-lg text-neutral-500 hover:text-neutral-200 hover:bg-white/[0.04] transition-colors flex-shrink-0">
                <Download className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
