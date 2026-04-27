import { motion } from 'framer-motion';
import { MapPin, Maximize2, Eye } from 'lucide-react';
import { STATUS_CONFIG } from '../../data/mockData';

export default function CameraCard({ camera, index = 0 }) {
  const config = STATUS_CONFIG[camera.status] || STATUS_CONFIG.normal;
  const isAlert = camera.status !== 'normal';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative rounded-xl overflow-hidden border transition-all duration-300 ease-out cursor-pointer ${
        isAlert
          ? `${config.borderClass} ${config.glowClass}`
          : 'border-white/[0.04] hover:border-white/[0.08]'
      } hover:shadow-glass-lg`}
    >
      {/* ── Camera Feed Area ── */}
      <div className="relative aspect-video bg-surface-800 overflow-hidden">
        {/* Simulated camera feed with gradient */}
        <div className={`absolute inset-0 ${
          isAlert
            ? 'bg-gradient-to-br from-surface-800 via-surface-700 to-surface-800'
            : 'bg-gradient-to-br from-surface-800 via-surface-700/50 to-surface-800'
        }`}>
          {/* Grid pattern overlay to simulate camera feed texture */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px',
            }}
          />

          {/* Camera icon in center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Eye className={`w-8 h-8 ${isAlert ? 'text-neutral-600' : 'text-neutral-700'}`} />
          </div>

          {/* Alert overlay */}
          {isAlert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`absolute inset-0 ${
                camera.status === 'fire' || camera.status === 'weapon'
                  ? 'bg-danger/[0.06]'
                  : 'bg-warning/[0.06]'
              }`}
            />
          )}
        </div>

        {/* ── Hover Overlay ── */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
          <div className="flex items-center gap-2 w-full">
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm text-xs font-medium text-white/90 hover:bg-white/20 transition-colors">
              <Maximize2 className="w-3 h-3" />
              Expand
            </button>
            {/* Integration point: Stream URL */}
            {/* <a href={camera.streamUrl} ...>Live View</a> */}
          </div>
        </div>

        {/* ── REC indicator ── */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${
            isAlert ? 'bg-danger-light animate-pulse' : 'bg-safe-light'
          }`} />
          <span className="text-2xs font-mono font-medium text-white/60 uppercase tracking-wider">
            Live
          </span>
        </div>

        {/* ── Timestamp ── */}
        <div className="absolute top-3 right-3">
          <span className="text-2xs font-mono text-white/40">
            {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>

        {/* ── Detection Badge (on alert) ── */}
        {isAlert && camera.detection && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-lg ${config.bgClass} backdrop-blur-sm border ${config.borderClass}`}
          >
            <span className="text-xs">{config.icon}</span>
            <span className={`text-2xs font-semibold ${config.textClass}`}>
              {camera.detection.confidence}%
            </span>
          </motion.div>
        )}
      </div>

      {/* ── Card Info ── */}
      <div className={`px-3.5 py-3 bg-surface-700/40 border-t ${
        isAlert ? config.borderClass : 'border-white/[0.03]'
      }`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-neutral-100 truncate">
              {camera.name}
            </h3>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-neutral-600 flex-shrink-0" />
              <p className="text-2xs text-neutral-500 truncate">{camera.location}</p>
            </div>
          </div>

          <div className={`flex-shrink-0 ${config.bgClass} ${config.textClass} px-2 py-0.5 rounded-md text-2xs font-semibold flex items-center gap-1`}>
            <span>{config.icon}</span>
            <span className="hidden sm:inline">{config.label}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
