import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AlertBanner({ alert, onDismiss }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (alert) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onDismiss?.();
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [alert, onDismiss]);

  const isFire = alert?.type === 'fire';
  const isWeapon = alert?.type === 'gun' || alert?.type === 'knife';

  return (
    <AnimatePresence>
      {visible && alert && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg mx-auto ${
            isFire || isWeapon
              ? 'bg-danger/95 border-danger-light/20'
              : 'bg-warning/95 border-warning-light/20'
          } backdrop-blur-xl border rounded-xl shadow-2xl`}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
              isFire || isWeapon ? 'bg-white/15' : 'bg-white/15'
            }`}>
              {isFire ? (
                <Flame className="w-5 h-5 text-white" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-white" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white">
                {alert.label || 'Threat Detected'}
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                {alert.cameraName} · Confidence: {alert.confidence}%
              </p>
            </div>

            <button
              onClick={() => {
                setVisible(false);
                onDismiss?.();
              }}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4 text-white/60" />
            </button>
          </div>

          {/* Progress bar */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 8, ease: 'linear' }}
            className={`h-0.5 origin-left ${
              isFire || isWeapon ? 'bg-white/30' : 'bg-white/30'
            }`}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
