import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Activity,
  Gauge,
  Map,
  Grid3X3,
} from 'lucide-react';
import CameraCard from '../components/cards/CameraCard';
import StatCard from '../components/cards/StatCard';
import AlertLog from '../components/alerts/AlertLog';
import CampusMap from '../components/map/CampusMap';
import { CAMERA_FEEDS, ALERT_LOG, DASHBOARD_STATS } from '../data/mockData';

export default function Dashboard() {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-neutral-100 tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            Real-time campus security overview
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-700/60 border border-white/[0.04]">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
              viewMode === 'grid'
                ? 'bg-white/[0.08] text-neutral-100'
                : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            Grid
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
              viewMode === 'map'
                ? 'bg-white/[0.08] text-neutral-100'
                : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            Map
          </button>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Cameras"
          value={`${DASHBOARD_STATS.activeCameras}/${DASHBOARD_STATS.totalCameras}`}
          icon={Camera}
          color="info"
        />
        <StatCard
          label="Active Alerts"
          value={DASHBOARD_STATS.activeAlerts}
          icon={AlertTriangle}
          trend="+2 this hour"
          color="danger"
        />
        <StatCard
          label="Avg. Response"
          value={DASHBOARD_STATS.avgResponseTime}
          icon={Clock}
          color="warning"
        />
        <StatCard
          label="Detection Accuracy"
          value={DASHBOARD_STATS.detectionAccuracy}
          icon={Gauge}
          color="safe"
        />
      </div>

      {/* ── Main Content ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
        {/* Left: Camera Grid or Map */}
        <div>
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {CAMERA_FEEDS.map((camera, i) => (
                <CameraCard key={camera.id} camera={camera} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <CampusMap />
            </motion.div>
          )}
        </div>

        {/* Right: Alert Log */}
        <div className="xl:h-[calc(100vh-280px)]">
          <AlertLog alerts={ALERT_LOG} />
        </div>
      </div>
    </div>
  );
}
