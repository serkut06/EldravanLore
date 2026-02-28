/**
 * Eldravan DM Panel — Vite Entry Point
 * 
 * Bu dosya Vite tarafından yüklenir ve tüm modülleri import eder.
 * CSS burada import edilir → Vite HMR ile anında güncellenir.
 */

// Swiper CSS (npm'den) — ÖNCELİKLE yüklenir, böylece custom CSS override eder
import 'swiper/css';
import 'swiper/css/bundle';

// Custom CSS (Vite HMR ile anlık güncelleme) — Swiper'dan SONRA yüklenir
import './styles/main.css';
import './styles/regions.css';
import './styles/champions.css';
import './styles/classes.css';

// Panel JS — tüm uygulama mantığı
// Bu dosya şimdilik monolitik, ileride modüllere ayrılacak
import './panel-app.js';
import './home-slider.js';
import './champions.js';
import './classes.js';
import './races.js';
import './regions.js';

console.log('[Eldravan] Vite dev server aktif. HMR etkin.');
