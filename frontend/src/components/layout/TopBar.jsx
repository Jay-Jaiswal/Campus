import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  User,
  ChevronDown,
  Activity,
  AlertTriangle,
  LogOut,
  Settings,
} from 'lucide-react';

export default function TopBar({ alertCount = 3 }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const hasThreats = alertCount > 0;

  return (
    <header className="h-16 glass-panel-solid flex items-center justify-between px-6 sticky top-0 z-20">
      {/* ── System Status ── */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          {hasThreats ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <AlertTriangle className="w-4.5 h-4.5 text-danger-light" />
            </motion.div>
          ) : (
            <Activity className="w-4.5 h-4.5 text-safe-light" />
          )}

          <div>
            <p className={`text-sm font-semibold tracking-tight ${
              hasThreats ? 'text-danger-light' : 'text-safe-light'
            }`}>
              {hasThreats ? `${alertCount} Active Threat${alertCount > 1 ? 's' : ''} Detected` : 'All Systems Active'}
            </p>
            <p className="text-2xs text-neutral-500">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
              {' · '}
              <span className="text-neutral-400">
                {new Date().toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Right Controls ── */}
      <div className="flex items-center gap-2">
        {/* Sound Toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2.5 rounded-lg transition-colors duration-200 ${
            soundEnabled
              ? 'text-neutral-300 hover:text-neutral-100 hover:bg-white/[0.04]'
              : 'text-neutral-600 hover:text-neutral-400 hover:bg-white/[0.04]'
          }`}
          title={soundEnabled ? 'Mute alert sounds' : 'Enable alert sounds'}
        >
          {soundEnabled ? (
            <Volume2 className="w-[18px] h-[18px]" />
          ) : (
            <VolumeX className="w-[18px] h-[18px]" />
          )}
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-white/[0.06] mx-1" />

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/[0.04] transition-colors duration-200"
          >
            <div className="w-8 h-8 rounded-lg bg-info/20 flex items-center justify-center">
              <User className="w-4 h-4 text-info-light" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-medium text-neutral-200">Admin</p>
              <p className="text-2xs text-neutral-500">Security Ops</p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
              userMenuOpen ? 'rotate-180' : ''
            }`} />
          </button>

          <AnimatePresence>
            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setUserMenuOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="absolute right-0 top-full mt-2 w-48 glass-panel-solid rounded-xl py-1.5 z-50"
                >
                  <button className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-neutral-300 hover:text-neutral-100 hover:bg-white/[0.04] transition-colors">
                    <Settings className="w-4 h-4 text-neutral-500" />
                    Preferences
                  </button>
                  <div className="my-1 border-t border-white/[0.04]" />
                  <button className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-neutral-400 hover:text-danger-light hover:bg-danger/5 transition-colors">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
