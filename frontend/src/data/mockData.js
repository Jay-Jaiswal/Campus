// ── Camera Feed Data ──
export const CAMERA_FEEDS = [
  {
    id: 'cam-001',
    name: 'Main Gate',
    location: 'North Entrance',
    status: 'normal',
    streamUrl: '/streams/cam-001',
    zone: 'entry',
    lat: 28.6139,
    lng: 77.2090,
    lastActivity: '2 min ago',
  },
  {
    id: 'cam-002',
    name: 'Parking Lot A',
    location: 'West Wing Parking',
    status: 'fire',
    streamUrl: '/streams/cam-002',
    zone: 'parking',
    lat: 28.6132,
    lng: 77.2082,
    lastActivity: 'Just now',
    detection: {
      type: 'fire',
      confidence: 94.2,
      timestamp: new Date().toISOString(),
    },
  },
  {
    id: 'cam-003',
    name: 'Cafeteria',
    location: 'Student Center, Ground Floor',
    status: 'weapon',
    streamUrl: '/streams/cam-003',
    zone: 'dining',
    lat: 28.6142,
    lng: 77.2088,
    lastActivity: 'Just now',
    detection: {
      type: 'knife',
      confidence: 87.6,
      timestamp: new Date().toISOString(),
    },
  },
  {
    id: 'cam-004',
    name: 'Hostel B Gate',
    location: 'South Hostel Complex',
    status: 'fight',
    streamUrl: '/streams/cam-004',
    zone: 'residential',
    lat: 28.6135,
    lng: 77.2098,
    lastActivity: 'Just now',
    detection: {
      type: 'fight',
      confidence: 91.3,
      timestamp: new Date().toISOString(),
    },
  },
];

// ── Alert Log Data ──
const now = new Date();
const minutesAgo = (m) => new Date(now.getTime() - m * 60000).toISOString();

export const ALERT_LOG = [
  {
    id: 'alert-001',
    cameraId: 'cam-002',
    cameraName: 'Parking Lot A',
    type: 'fire',
    label: 'Fire Detected',
    confidence: 94.2,
    timestamp: minutesAgo(0),
    severity: 'critical',
    acknowledged: false,
  },
  {
    id: 'alert-002',
    cameraId: 'cam-003',
    cameraName: 'Cafeteria',
    type: 'knife',
    label: 'Knife Detected',
    confidence: 87.6,
    timestamp: minutesAgo(1),
    severity: 'critical',
    acknowledged: false,
  },
  {
    id: 'alert-003',
    cameraId: 'cam-004',
    cameraName: 'Hostel B Gate',
    type: 'fight',
    label: 'Fight Detected',
    confidence: 91.3,
    timestamp: minutesAgo(2),
    severity: 'high',
    acknowledged: false,
  },
  {
    id: 'alert-004',
    cameraId: 'cam-001',
    cameraName: 'Main Gate',
    type: 'fire',
    label: 'Smoke Detected',
    confidence: 65.4,
    timestamp: minutesAgo(45),
    severity: 'medium',
    acknowledged: true,
  },
  {
    id: 'alert-005',
    cameraId: 'cam-003',
    cameraName: 'Cafeteria',
    type: 'fight',
    label: 'Crowd Disturbance',
    confidence: 58.9,
    timestamp: minutesAgo(120),
    severity: 'low',
    acknowledged: true,
  },
];

// ── Dashboard Statistics ──
export const DASHBOARD_STATS = {
  totalCameras: 4,
  activeCameras: 4,
  offlineCameras: 0,
  activeAlerts: 3,
  resolvedToday: 2,
  avgResponseTime: '1m 24s',
  systemUptime: '99.97%',
  detectionAccuracy: '96.8%',
};

// ── Zone definitions for campus map ──
export const CAMPUS_ZONES = [
  { id: 'entry', name: 'Entry Points', cameras: 1, status: 'normal' },
  { id: 'parking', name: 'Parking Areas', cameras: 1, status: 'fire' },
  { id: 'dining', name: 'Dining Area', cameras: 1, status: 'weapon' },
  { id: 'residential', name: 'Residential', cameras: 1, status: 'fight' },
];

// ── Status helpers ──
export const STATUS_CONFIG = {
  normal: {
    label: 'Normal',
    icon: '✓',
    color: 'safe',
    bgClass: 'bg-safe/10',
    textClass: 'text-safe-light',
    borderClass: 'border-safe/20',
    glowClass: '',
  },
  fire: {
    label: 'Fire Detected',
    icon: '🔥',
    color: 'danger',
    bgClass: 'bg-danger/10',
    textClass: 'text-danger-light',
    borderClass: 'border-danger/30',
    glowClass: 'animate-pulse-danger',
  },
  weapon: {
    label: 'Weapon Detected',
    icon: '⚠',
    color: 'danger',
    bgClass: 'bg-danger/10',
    textClass: 'text-danger-light',
    borderClass: 'border-danger/30',
    glowClass: 'animate-pulse-danger',
  },
  fight: {
    label: 'Fight Detected',
    icon: '⚠',
    color: 'warning',
    bgClass: 'bg-warning/10',
    textClass: 'text-warning-light',
    borderClass: 'border-warning/30',
    glowClass: 'animate-pulse-warning',
  },
};

export const ALERT_TYPE_CONFIG = {
  fire: { label: 'Fire', icon: '🔥', color: 'text-danger-light', bg: 'bg-danger/10' },
  gun: { label: 'Firearm', icon: '⚠', color: 'text-danger-light', bg: 'bg-danger/10' },
  knife: { label: 'Knife', icon: '⚠', color: 'text-danger-light', bg: 'bg-danger/10' },
  fight: { label: 'Fight', icon: '👊', color: 'text-warning-light', bg: 'bg-warning/10' },
};
