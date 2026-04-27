import { motion } from 'framer-motion';
import { CAMPUS_ZONES, STATUS_CONFIG } from '../../data/mockData';

export default function CampusMap() {
  // Simplified zone positions for the schematic campus map
  const zonePositions = {
    entry:       { x: 8,  y: 10, w: 38, h: 35 },
    parking:     { x: 54, y: 10, w: 38, h: 35 },
    dining:      { x: 8,  y: 55, w: 38, h: 35 },
    residential: { x: 54, y: 55, w: 38, h: 35 },
  };

  return (
    <div className="glass-panel-solid rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.04] flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-200">Campus Map</h2>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-2xs text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-safe-light/60" /> Normal
          </span>
          <span className="flex items-center gap-1.5 text-2xs text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-danger-light/60" /> Alert
          </span>
        </div>
      </div>

      <div className="relative p-4" style={{ paddingBottom: '65%' }}>
        {/* Campus boundary */}
        <div className="absolute inset-4 rounded-xl border border-white/[0.04] bg-surface-800/40">
          {/* Road grid lines */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            {/* Horizontal roads */}
            <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="rgba(255,255,255,0.03)" strokeWidth="2" strokeDasharray="6,4" />
            <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.03)" strokeWidth="2" strokeDasharray="6,4" />
            <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="rgba(255,255,255,0.03)" strokeWidth="2" strokeDasharray="6,4" />
            {/* Vertical roads */}
            <line x1="35%" y1="0%" x2="35%" y2="100%" stroke="rgba(255,255,255,0.03)" strokeWidth="2" strokeDasharray="6,4" />
            <line x1="65%" y1="0%" x2="65%" y2="100%" stroke="rgba(255,255,255,0.03)" strokeWidth="2" strokeDasharray="6,4" />
          </svg>

          {/* Zone blocks */}
          {CAMPUS_ZONES.map((zone, i) => {
            const pos = zonePositions[zone.id];
            const config = STATUS_CONFIG[zone.status] || STATUS_CONFIG.normal;
            const isAlert = zone.status !== 'normal';

            return (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                className={`absolute rounded-lg border cursor-pointer transition-all duration-300 group ${
                  isAlert
                    ? `${config.borderClass} ${config.bgClass}`
                    : 'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]'
                } ${isAlert ? config.glowClass : ''}`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: `${pos.w}%`,
                  height: `${pos.h}%`,
                }}
              >
                <div className="flex flex-col items-center justify-center h-full px-1">
                  <p className={`text-2xs font-semibold text-center leading-tight ${
                    isAlert ? config.textClass : 'text-neutral-400'
                  }`}>
                    {zone.name}
                  </p>
                  <p className="text-2xs text-neutral-600 mt-0.5">
                    {zone.cameras} cam{zone.cameras > 1 ? 's' : ''}
                  </p>
                  {isAlert && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className={`mt-1 text-2xs font-medium ${config.textClass}`}
                    >
                      {config.icon} {config.label}
                    </motion.span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
