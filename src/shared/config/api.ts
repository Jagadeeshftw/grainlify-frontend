/**
 * API Configuration
 * 
 * Change the API_BASE_URL to point to your backend server
 * - Development: http://localhost:8080
 * - Production: Your deployed backend URL
 * - Current: https://ydlg7shgtq.loclx.io (localxpose with HTTPS)
 */

export const API_BASE_URL = 'https://grainlify-production.up.railway.app';

/**
 * Frontend callback URL for OAuth
 * This is where GitHub will redirect after authentication
 */
export const OAUTH_CALLBACK_URL = `${window.location.origin}/auth/callback`;