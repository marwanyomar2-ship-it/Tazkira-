import './styles.css';
import { createClient } from '@supabase/supabase-js';

// Keep the legacy single-file app API while bundling Supabase locally,
// so the application shell does not depend on a CDN to start offline.
(window as any).supabase = { createClient };

// Register the offline application-shell cache for browser/PWA builds.
// Capacitor's Android WebView also keeps its local bundled assets available.
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.warn('Tazkira offline cache registration failed:', error);
    });
  });
}
