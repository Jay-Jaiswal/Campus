/**
 * API Service
 * 
 * REST API integration for the Node.js + Express backend.
 * All endpoints return JSON and follow the pattern:
 * { success: boolean, data: any, error?: string }
 * 
 * ── Base URL ──
 * Configure via VITE_API_URL environment variable.
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      // 'Authorization': `Bearer ${getToken()}`,  // Add auth when ready
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`[API] ${endpoint}:`, error.message);
    throw error;
  }
}

/**
 * ── Camera Endpoints ──
 * GET  /api/cameras         → List all cameras with current status
 * GET  /api/cameras/:id     → Single camera details + recent detections
 * POST /api/cameras/:id/ptz → Send PTZ control command
 */
export const cameraAPI = {
  getAll: () => request('/cameras'),
  getById: (id) => request(`/cameras/${id}`),
  sendPTZ: (id, command) => request(`/cameras/${id}/ptz`, {
    method: 'POST',
    body: JSON.stringify(command),
  }),
};

/**
 * ── Alert Endpoints ──
 * GET   /api/alerts            → List alerts (paginated, filterable)
 * GET   /api/alerts/:id        → Single alert with full details
 * PATCH /api/alerts/:id/ack    → Acknowledge an alert
 * GET   /api/alerts/stats      → Alert statistics for dashboard
 */
export const alertAPI = {
  getAll: (params) => request(`/alerts?${new URLSearchParams(params)}`),
  getById: (id) => request(`/alerts/${id}`),
  acknowledge: (id) => request(`/alerts/${id}/ack`, { method: 'PATCH' }),
  getStats: () => request('/alerts/stats'),
};

/**
 * ── Report Endpoints ──
 * GET  /api/reports            → List generated reports
 * POST /api/reports/generate   → Trigger a new report
 * GET  /api/reports/:id/pdf    → Download report PDF
 */
export const reportAPI = {
  getAll: () => request('/reports'),
  generate: (params) => request('/reports/generate', {
    method: 'POST',
    body: JSON.stringify(params),
  }),
  downloadPDF: (id) => `${API_BASE}/reports/${id}/pdf`,
};

/**
 * ── System Endpoints ──
 * GET  /api/system/status    → Overall system health
 * GET  /api/system/config    → System configuration
 * PUT  /api/system/config    → Update configuration
 */
export const systemAPI = {
  getStatus: () => request('/system/status'),
  getConfig: () => request('/system/config'),
  updateConfig: (config) => request('/system/config', {
    method: 'PUT',
    body: JSON.stringify(config),
  }),
};
