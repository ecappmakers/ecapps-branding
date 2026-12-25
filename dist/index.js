"use strict";
/**
 * @ecappmakers/branding
 * Centralized Design Tokens, Logos, and Product Branding Registry
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PRODUCT_BRANDING = void 0;
exports.getProductBranding = getProductBranding;
exports.PRODUCT_BRANDING = {
    devsuite: {
        id: 'devsuite',
        name: 'DevSuite',
        shortName: 'DevSuite',
        tagline: 'Tools for developers',
        description: 'Tools for developers, in the browser.',
        brandColor: '#3f6ad8',
        accentColor: '#6610f2',
        heroGradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #6610f2 100%)',
        iconClass: 'pe-7s-tools',
        portalUrl: 'https://devsuite.dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradDevSuite" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3f6ad8"/>
          <stop offset="100%" stop-color="#6610f2"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradDevSuite)"/>
      <path d="M22 28 L34 40 L22 52 M42 52 H54" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`
    },
    pixos: {
        id: 'pixos',
        name: 'PixOS',
        shortName: 'PixOS',
        tagline: 'Photo galleries for clients',
        description: 'Share photo galleries with your clients.',
        brandColor: '#8854d0',
        accentColor: '#a55eea',
        heroGradient: 'linear-gradient(135deg, #2c1654 0%, #4b238c 50%, #8854d0 100%)',
        iconClass: 'pe-7s-photo',
        portalUrl: 'https://dev.pixos.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradPixos" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#8854d0"/>
          <stop offset="100%" stop-color="#a55eea"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradPixos)"/>
      <circle cx="35" cy="35" r="16" stroke="#ffffff" stroke-width="5" fill="none"/>
      <circle cx="43" cy="27" r="3" fill="#ffffff"/>
    </svg>`
    },
    inv8: {
        id: 'inv8',
        name: 'Inv8',
        shortName: 'Inv8',
        tagline: 'Event invitations',
        description: 'Invitations, guest replies and check-in at the door.',
        brandColor: '#e056fd',
        accentColor: '#ff7979',
        heroGradient: 'linear-gradient(135deg, #440a67 0%, #8c1d8c 50%, #e056fd 100%)',
        iconClass: 'pe-7s-ticket',
        portalUrl: 'https://dev.inv8.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradInv8" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e056fd"/>
          <stop offset="100%" stop-color="#ff7979"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradInv8)"/>
      <path d="M26 22 H44 M35 22 V48 M24 48 H46" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
    </svg>`
    },
    pos: {
        id: 'pos',
        name: 'eCapps POS',
        shortName: 'POS',
        tagline: 'The billing counter for your shop',
        description: 'Billing at the counter, with stock shared with your online store.',
        brandColor: '#ff9f43',
        accentColor: '#ee5253',
        heroGradient: 'linear-gradient(135deg, #803000 0%, #c44500 50%, #ff9f43 100%)',
        iconClass: 'pe-7s-shopbag',
        portalUrl: 'https://pos.dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradPos" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff9f43"/>
          <stop offset="100%" stop-color="#ee5253"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradPos)"/>
      <rect x="20" y="24" width="30" height="22" rx="4" stroke="#ffffff" stroke-width="4" fill="none"/>
      <path d="M26 46 H44 M35 46 V54" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    </svg>`
    },
    store: {
        id: 'store',
        name: 'eCapps Store',
        shortName: 'Store',
        tagline: 'Sell online',
        description: 'Sell online, with stock shared with the counter.',
        brandColor: '#10ac84',
        accentColor: '#1dd1a1',
        heroGradient: 'linear-gradient(135deg, #054030 0%, #0a7358 50%, #10ac84 100%)',
        iconClass: 'pe-7s-cart',
        portalUrl: 'https://store.dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradStore" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10ac84"/>
          <stop offset="100%" stop-color="#1dd1a1"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradStore)"/>
      <path d="M22 30 H48 L44 50 H26 Z" stroke="#ffffff" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <path d="M29 30 V25 C29 21 32 18 35 18 C38 18 41 21 41 25 V30" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`
    },
    shlk: {
        id: 'shlk',
        name: 'SHLK',
        shortName: 'SHLK',
        tagline: 'Short links and QR codes',
        description: 'Short links and QR codes.',
        brandColor: '#10ac84',
        accentColor: '#00d2d3',
        heroGradient: 'linear-gradient(135deg, #063d30 0%, #0a6952 50%, #10ac84 100%)',
        iconClass: 'pe-7s-link',
        portalUrl: 'https://dev.shlk.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradShlk" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10ac84"/>
          <stop offset="100%" stop-color="#00d2d3"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradShlk)"/>
      <path d="M28 35 C28 29 33 24 39 24 H44 C50 24 55 29 55 35 C55 41 50 46 44 46 H41" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M42 35 C42 41 37 46 31 46 H26 C20 46 15 41 15 35 C15 29 20 24 26 24 H29" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`
    },
    hr: {
        id: 'hr',
        name: 'eCapps HR',
        shortName: 'HR',
        tagline: 'Attendance, expenses and payroll',
        description: 'Attendance, expenses and payroll for your staff.',
        brandColor: '#4338ca',
        accentColor: '#6366f1',
        heroGradient: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 60%, #6366f1 100%)',
        iconClass: 'pe-7s-users',
        portalUrl: 'https://hr.dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradHr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6366f1"/>
          <stop offset="100%" stop-color="#4338ca"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradHr)"/>
      <path transform="translate(-17.5 -17.5) scale(.972)" fill="#ffffff" fill-rule="evenodd" d="M54,28c-11,0 -20,9 -20,20c0,14 20,33 20,33s20,-19 20,-33c0,-11 -9,-20 -20,-20zM51,58l-9,-9l3.5,-3.5l5.5,5.5l11.5,-11.5l3.5,3.5z"/>
    </svg>`
    },
    'service-delivery': {
        id: 'service-delivery',
        name: 'Service Delivery',
        shortName: 'Service Delivery',
        tagline: 'Deploy and watch your apps and servers',
        description: 'Deploy and watch your apps and servers.',
        brandColor: '#3d4f8a',
        accentColor: '#6c7fc4',
        heroGradient: 'linear-gradient(135deg, #1b2440 0%, #3d4f8a 60%, #6c7fc4 100%)',
        iconClass: 'pe-7s-server',
        portalUrl: 'https://sd.dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradSd" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6c7fc4"/>
          <stop offset="100%" stop-color="#3d4f8a"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradSd)"/>
      <path d="M35 48 V22 M25 32 L35 22 L45 32 M20 52 H50" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`
    },
    masterflow: {
        id: 'masterflow',
        name: 'MasterFlow',
        shortName: 'MasterFlow',
        tagline: 'Run a school or college',
        description: 'Admissions, attendance and exams for schools and colleges.',
        brandColor: '#2e86de',
        accentColor: '#54a0ff',
        heroGradient: 'linear-gradient(135deg, #103b70 0%, #1e5ba8 50%, #2e86de 100%)',
        iconClass: 'pe-7s-network',
        portalUrl: 'https://dev.masterflow.cloud',
        logoSvg: `<svg width="48" height="48" xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72"><defs><linearGradient id="gradMf" gradientUnits="userSpaceOnUse" x1="28.8" y1="18" x2="79.2" y2="90"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d3fbf"/></linearGradient></defs><rect x="18" y="18" width="72" height="72" rx="17" fill="url(#gradMf)"/><g><path d="M40,74 V57.5 L54,66.5 L68,57.5 V74" fill="none" stroke="#ffffff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M54,32 L79,43 L54,54 L29,43 Z" fill="#ffffff" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M54,32 L79,43 L54,54 Z" fill="#dbe7ff" stroke="#dbe7ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M79,46 V58" stroke="#ffc93c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="79" cy="62" r="3.4" fill="#ffc93c"/></g></svg>`
    },
    'friends-electricals': {
        id: 'friends-electricals',
        name: 'Friends Electricals',
        shortName: 'Friends Electricals',
        tagline: 'Electrical supplies',
        description: 'Electrical supplies.',
        brandColor: '#f39c12',
        accentColor: '#e67e22',
        heroGradient: 'linear-gradient(135deg, #663e00 0%, #b36b00 50%, #f39c12 100%)',
        iconClass: 'pe-7s-gleam',
        portalUrl: 'https://dev.friendselectricals.store',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradFe" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f39c12"/>
          <stop offset="100%" stop-color="#e67e22"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradFe)"/>
      <path d="M38 18 L24 38 H36 L32 54 L48 32 H36 Z" fill="#ffffff"/>
    </svg>`
    },
    accounts: {
        id: 'accounts',
        name: 'eCapps Accounts',
        shortName: 'Accounts',
        tagline: 'One account for every eCapps app',
        description: 'One account for every eCapps app.',
        brandColor: '#1e3c72',
        accentColor: '#2a5298',
        heroGradient: 'linear-gradient(135deg, #0d1b2a 0%, #1e3c72 50%, #2a5298 100%)',
        iconClass: 'pe-7s-shield',
        portalUrl: 'https://accounts.dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradAccounts" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e3c72"/>
          <stop offset="100%" stop-color="#2a5298"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradAccounts)"/>
      <path d="M35 18 L48 24 V36 C48 45 35 52 35 52 C35 52 22 45 22 36 V24 Z" stroke="#ffffff" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <circle cx="35" cy="31" r="4" fill="#ffffff"/>
      <path d="M35 35 V41" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`
    },
    ecapps: {
        id: 'ecapps',
        name: 'eCapps',
        shortName: 'eCapps',
        tagline: 'Software for shops, schools and studios',
        description: 'Software for shops, schools and studios.',
        brandColor: '#3f6ad8',
        accentColor: '#16aaff',
        heroGradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #3f6ad8 100%)',
        iconClass: 'pe-7s-key',
        portalUrl: 'https://dev.ecapps.in',
        logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="48" height="48">
      <defs>
        <linearGradient id="gradEcapps" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3f6ad8"/>
          <stop offset="100%" stop-color="#16aaff"/>
        </linearGradient>
      </defs>
      <rect width="70" height="70" rx="16" fill="url(#gradEcapps)"/>
      <path d="M22 28 H48 M22 38 H42 M22 48 H48" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
    </svg>`
    }
};
/**
 * Resolves a ProductBranding object by key, fallback to parent branding.
 */
function getProductBranding(appKey) {
    if (!appKey) {
        return exports.PRODUCT_BRANDING['accounts'];
    }
    const normalized = appKey.trim().toLowerCase().replace(/^(ecapps-|app-)/, '');
    return exports.PRODUCT_BRANDING[normalized]
        || exports.PRODUCT_BRANDING[appKey.trim().toLowerCase()]
        || exports.PRODUCT_BRANDING['accounts'];
}
//# sourceMappingURL=index.js.map