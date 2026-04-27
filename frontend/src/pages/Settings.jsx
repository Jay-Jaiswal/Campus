import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Volume2,
  Moon,
  Shield,
  Database,
  Wifi,
  Monitor,
  ChevronRight,
  Check,
} from 'lucide-react';

function ToggleSwitch({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-10 h-[22px] rounded-full transition-colors duration-200 ${
        enabled ? 'bg-info' : 'bg-surface-500'
      }`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow-sm"
      />
    </button>
  );
}

function SettingRow({ icon: Icon, title, description, children }) {
  return (
    <div className="flex items-center justify-between py-4 px-4 hover:bg-white/[0.01] transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-surface-600 flex items-center justify-center flex-shrink-0">
          <Icon className="w-4.5 h-4.5 text-neutral-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-200">{title}</p>
          <p className="text-2xs text-neutral-500 mt-0.5">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function SettingSection({ title, children }) {
  return (
    <div className="glass-panel-solid rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.04]">
        <h2 className="text-sm font-semibold text-neutral-200">{title}</h2>
      </div>
      <div className="divide-y divide-white/[0.03]">
        {children}
      </div>
    </div>
  );
}

export default function Settings() {
  const [settings, setSettings] = useState({
    alertSound: true,
    desktopNotifications: true,
    darkMode: true,
    autoAcknowledge: false,
    highConfidenceOnly: false,
    dataRetention: '90',
  });

  const update = (key, value) => setSettings(prev => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-6 max-w-3xl">
      {/* ── Header ── */}
      <div>
        <h1 className="text-xl font-semibold text-neutral-100 tracking-tight">Settings</h1>
        <p className="text-sm text-neutral-500 mt-0.5">System configuration and preferences</p>
      </div>

      {/* ── Notifications ── */}
      <SettingSection title="Notifications">
        <SettingRow
          icon={Volume2}
          title="Alert Sounds"
          description="Play audio on new threat detection"
        >
          <ToggleSwitch enabled={settings.alertSound} onChange={(v) => update('alertSound', v)} />
        </SettingRow>
        <SettingRow
          icon={Bell}
          title="Desktop Notifications"
          description="Show browser notifications for critical alerts"
        >
          <ToggleSwitch enabled={settings.desktopNotifications} onChange={(v) => update('desktopNotifications', v)} />
        </SettingRow>
        <SettingRow
          icon={Shield}
          title="High Confidence Only"
          description="Only alert on detections above 80% confidence"
        >
          <ToggleSwitch enabled={settings.highConfidenceOnly} onChange={(v) => update('highConfidenceOnly', v)} />
        </SettingRow>
      </SettingSection>

      {/* ── Display ── */}
      <SettingSection title="Display">
        <SettingRow
          icon={Moon}
          title="Dark Mode"
          description="Use dark theme (recommended for monitoring)"
        >
          <ToggleSwitch enabled={settings.darkMode} onChange={(v) => update('darkMode', v)} />
        </SettingRow>
      </SettingSection>

      {/* ── System ── */}
      <SettingSection title="System">
        <SettingRow
          icon={Database}
          title="Data Retention"
          description="How long to keep alert history"
        >
          <select
            value={settings.dataRetention}
            onChange={(e) => update('dataRetention', e.target.value)}
            className="bg-surface-600 border border-white/[0.06] rounded-lg px-3 py-1.5 text-sm text-neutral-200 focus:outline-none focus:border-info/30"
          >
            <option value="30">30 days</option>
            <option value="60">60 days</option>
            <option value="90">90 days</option>
            <option value="180">180 days</option>
            <option value="365">1 year</option>
          </select>
        </SettingRow>
        <SettingRow
          icon={Wifi}
          title="Socket Connection"
          description="Real-time server endpoint"
        >
          <code className="text-2xs font-mono text-neutral-500 bg-surface-600 px-2.5 py-1.5 rounded-lg">
            localhost:3001
          </code>
        </SettingRow>
        <SettingRow
          icon={Monitor}
          title="AI Detection Engine"
          description="YOLOv8 model status and configuration"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-safe-light" />
            <span className="text-xs font-medium text-safe-light">Connected</span>
          </div>
        </SettingRow>
      </SettingSection>

      {/* ── Version ── */}
      <div className="text-center py-4">
        <p className="text-2xs text-neutral-600">
          CampusGuard v1.0.0 · AI Engine: YOLOv8n · Pipeline: OpenCV 4.9
        </p>
      </div>
    </div>
  );
}
