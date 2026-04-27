/**
 * Socket.IO Service
 * 
 * Integration point for real-time communication with the backend.
 * In production, this connects to the Node.js + Express + Socket.IO server
 * that relays alerts from the Python AI detection layer.
 * 
 * ── Connection Flow ──
 * Python (YOLOv8 + OpenCV) → Node.js (Socket.IO server) → React (this client)
 */

// import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  /**
   * Connect to the Socket.IO server.
   * Call this once on app mount.
   */
  connect() {
    // ── UNCOMMENT FOR PRODUCTION ──
    // this.socket = io(SOCKET_URL, {
    //   transports: ['websocket'],
    //   reconnection: true,
    //   reconnectionDelay: 1000,
    //   reconnectionAttempts: 10,
    // });

    // this.socket.on('connect', () => {
    //   console.log('[Socket] Connected:', this.socket.id);
    // });

    // this.socket.on('disconnect', (reason) => {
    //   console.log('[Socket] Disconnected:', reason);
    // });

    // this.socket.on('connect_error', (error) => {
    //   console.error('[Socket] Connection error:', error.message);
    // });

    console.log(`[SocketService] Ready to connect to ${SOCKET_URL}`);
  }

  /**
   * Subscribe to real-time alert events.
   * 
   * Events emitted by the backend:
   * - 'new-alert'      → { cameraId, type, confidence, timestamp }
   * - 'camera-status'  → { cameraId, status, detection? }
   * - 'system-status'  → { allCameras, activeAlerts, uptime }
   */
  onAlert(callback) {
    // this.socket?.on('new-alert', callback);
    this.listeners.set('new-alert', callback);
  }

  onCameraStatus(callback) {
    // this.socket?.on('camera-status', callback);
    this.listeners.set('camera-status', callback);
  }

  onSystemStatus(callback) {
    // this.socket?.on('system-status', callback);
    this.listeners.set('system-status', callback);
  }

  /**
   * Acknowledge an alert from the dashboard.
   */
  acknowledgeAlert(alertId) {
    // this.socket?.emit('acknowledge-alert', { alertId });
    console.log(`[SocketService] Acknowledge alert: ${alertId}`);
  }

  /**
   * Disconnect cleanly on unmount.
   */
  disconnect() {
    // this.socket?.disconnect();
    console.log('[SocketService] Disconnected');
  }
}

export const socketService = new SocketService();
export default socketService;
