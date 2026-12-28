import axios from 'axios'

/**
 * Instance Axios utama untuk komunikasi dengan backend HRM Sakma.
 * Menggunakan cookie/session (Sanctum SPA style):
 * - withCredentials: true
 * - withXSRFToken: true
 * Jangan menyimpan password atau token sensitif di localStorage/sessionStorage.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})
