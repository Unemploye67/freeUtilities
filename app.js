// Utilities - Full Client-Side Application Logic

// --- Tool Definitions ---
const TOOLS = [
  {
    id: 'doc-converter',
    title: 'Universal Document & File Converter',
    category: 'utility',
    icon: 'file-cog',
    badge: 'PDF / Office',
    desc: 'Convert PDF, Word (.docx), Excel (.xlsx/.csv), and images to any format with zero uploads.',
    instructions: 'Select your conversion mode (Excel to CSV/JSON, Word to PDF/Text, or Images to PDF). Upload your file and convert instantly with complete privacy.'
  },
  {
    id: 'youtube-thumbnail',
    title: 'YouTube Thumbnail Grabber',
    category: 'media',
    icon: 'video',
    badge: 'Popular',
    desc: 'Extract and download full HD, 4K, and high-res YouTube video thumbnails instantly.',
    instructions: 'Paste any YouTube video or Shorts link. We instantly grab the maximum resolution available (1080p, 720p, 480p) so you can preview and download it for free.'
  },
  {
    id: 'image-compressor',
    title: 'Image Compressor & Converter',
    category: 'media',
    icon: 'image',
    badge: 'Fast',
    desc: 'Compress JPG, PNG, and WebP images directly in your browser. Zero quality loss, 100% private.',
    instructions: 'Upload any image file. Adjust the quality slider and select your desired format (WebP, JPG, or PNG). Watch the file size shrink in real-time, then download the compressed file.'
  },
  {
    id: 'qr-generator',
    title: 'QR Code Generator',
    category: 'utility',
    icon: 'qr-code',
    badge: 'High Res',
    desc: 'Generate custom downloadable QR codes for websites, WiFi, text, or business cards.',
    instructions: 'Enter any text or URL below. Select your preferred color and pixel size. The QR code generates instantly for one-click PNG download.'
  },
  {
    id: 'word-counter',
    title: 'Word & Character Counter',
    category: 'text',
    icon: 'file-text',
    badge: 'Real-time',
    desc: 'Live word, character, sentence, paragraph, and reading/speaking time statistics.',
    instructions: 'Paste or type your text. The counter dynamically updates words, characters with/without spaces, sentences, paragraphs, reading speed, and top keyword frequency.'
  },
  {
    id: 'case-converter',
    title: 'Case Converter & Formatter',
    category: 'text',
    icon: 'type',
    badge: 'Productivity',
    desc: 'Convert text to Title Case, UPPERCASE, lowercase, Sentence case, camelCase, and clean extra spaces.',
    instructions: 'Type or paste text into the input box. Click any formatting button (Title Case, UPPERCASE, camelCase, URL slug) to convert and copy instantly.'
  },
  {
    id: 'password-generator',
    title: 'Strong Password Generator',
    category: 'utility',
    icon: 'lock',
    badge: 'Secure',
    desc: 'Create cryptographically strong, unbreakable passwords with custom length and symbols.',
    instructions: 'Use the slider to choose length and toggle options (uppercase, symbols, numbers). Passwords are generated using your browser’s secure cryptography engine.'
  },
  {
    id: 'base64-tool',
    title: 'Base64 Encoder / Decoder',
    category: 'utility',
    icon: 'code',
    badge: 'Dev Tool',
    desc: 'Encode plain text or files to Base64 strings, or decode Base64 data back to readable text.',
    instructions: 'Enter standard text to convert into a Base64 string, or paste a Base64 string to decode it back into plain text with instant one-click copying.'
  },
  {
    id: 'color-converter',
    title: 'Color Palette & HEX/RGB Tool',
    category: 'media',
    icon: 'palette',
    badge: 'Design',
    desc: 'Pick colors, convert between HEX, RGB, and HSL formats, and view generated shade palettes.',
    instructions: 'Pick a color from the color picker or type in any valid HEX value. Easily copy the exact RGB, HSL, or CSS code snippets.'
  },
  {
    id: 'lorem-generator',
    title: 'Lorem Ipsum Generator',
    category: 'text',
    icon: 'align-left',
    badge: 'Popular',
    desc: 'Generate custom paragraphs of dummy placeholder text with one-click copy.',
    instructions: 'Choose how many paragraphs of placeholder text you need, click generate, and copy the text for your designs or mockups.'
  },
  {
    id: 'percentage-calculator',
    title: 'Percentage Calculator',
    category: 'utility',
    icon: 'percent',
    badge: 'Finance',
    desc: 'Quickly calculate percentages, discounts, percentage increases and decreases.',
    instructions: 'Enter values into any of the three percentage formula calculators to get instant, accurate mathematical results.'
  }
];

// --- Static Pages Content (AdSense Approval Essentials) ---
const STATIC_PAGES = {
  about: {
    title: 'About Utilities',
    content: `
      <h2 class="text-3xl font-extrabold mb-4">About Utilities</h2>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        Utilities was built with a simple mission: to provide fast, reliable, and completely free online tools that respect user privacy.
      </p>
      <h3 class="text-xl font-bold mt-6 mb-2">Why Choose Utilities?</h3>
      <ul class="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
        <li><strong>100% Client-Side Privacy:</strong> Your files, images, documents, and text never leave your device. All processing happens right in your web browser.</li>
        <li><strong>No Account Required:</strong> No signups, no subscriptions, and no paywalls. All tools are immediately accessible.</li>
        <li><strong>Blazing Fast:</strong> Zero server latency. Calculations, compressions, and conversions run natively on your machine.</li>
      </ul>
    `
  },
  privacy: {
    title: 'Privacy Policy',
    content: `
      <h2 class="text-3xl font-extrabold mb-4">Privacy Policy</h2>
      <p class="text-sm text-slate-400 mb-6">Last Updated: November 2026</p>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        At Utilities, your privacy is our core priority. This Privacy Policy outlines what information is collected and how it is used.
      </p>
      <h3 class="text-xl font-bold mt-6 mb-2">1. Client-Side Data Processing</h3>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        None of the text, passwords, images, documents, or media you upload to our tools are sent to or stored on our servers. All operations (document conversion, image compression, password generation, word counts, QR code generation) are performed locally inside your web browser.
      </p>
      <h3 class="text-xl font-bold mt-6 mb-2">2. Cookies and Third-Party Advertising</h3>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        We may use third-party advertising partners (such as Google AdSense) to serve ads when you visit our website. These companies may use cookies or web beacons to collect non-personal information (such as your browser type and pages visited) to serve targeted advertisements based on your interests.
      </p>
      <h3 class="text-xl font-bold mt-6 mb-2">3. Google AdSense & DoubleClick Cookie</h3>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        Google, as a third-party vendor, uses cookies to serve ads on this site. Google's use of the DART cookie enables it to serve ads to users based on their visits to this site and other sites on the Internet. Users may opt out of personalized advertising by visiting Google Ad Settings.
      </p>
    `
  },
  terms: {
    title: 'Terms of Service',
    content: `
      <h2 class="text-3xl font-extrabold mb-4">Terms of Service</h2>
      <p class="text-sm text-slate-400 mb-6">Last Updated: November 2026</p>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        By accessing and using Utilities, you agree to comply with and be bound by the following terms and conditions.
      </p>
      <h3 class="text-xl font-bold mt-6 mb-2">Use of Service</h3>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        Utilities provides browser utility tools for informational and personal use. You agree not to use the services for unlawful purposes or to violate intellectual property rights.
      </p>
      <h3 class="text-xl font-bold mt-6 mb-2">Disclaimer of Warranties</h3>
      <p class="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
        All tools and content on Utilities are provided "as is" without warranty of any kind. We do not warrant that the tools will be uninterrupted or error-free.
      </p>
    `
  },
  contact: {
    title: 'Contact Us',
    content: `
      <h2 class="text-3xl font-extrabold mb-4">Contact Us</h2>
      <p class="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
        Have a question, feedback, or a tool suggestion? We would love to hear from you.
      </p>
      <form class="space-y-4 max-w-lg" onsubmit="event.preventDefault(); alert('Thank you! Your message has been received.'); this.reset();">
        <div>
          <label class="block text-xs font-semibold mb-1">Your Name</label>
          <input type="text" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none">
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Email Address</label>
          <input type="email" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none">
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Message / Tool Request</label>
          <textarea rows="4" required class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none"></textarea>
        </div>
        <button type="submit" class="px-6 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition">Send Message</button>
      </form>
    `
  }
};

// --- Embedded SVG Icon Dictionary (100% Offline & Bulletproof, No CDN required!) ---
const ICONS = {
  'zap': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  'moon': `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
  'sun': `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
  'search': `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
  'file-cog': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><circle cx="12" cy="15" r="2"></circle><path d="m14.7 13.9.6-.3"></path><path d="m8.7 16.4.6-.3"></path></svg>`,
  'video': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`,
  'image': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
  'qr-code': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`,
  'file-text': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
  'type': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>`,
  'lock': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
  'code': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  'palette': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>`,
  'align-left': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="17" y1="18" x2="3" y2="18"></line></svg>`,
  'percent': `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>`,
  'download': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
  'arrow-right': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
  'arrow-left': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
  'copy': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
  'check': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  'refresh-cw': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`,
  'info': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
  'shield-check': `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`,
  'table': `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="12" y1="3" x2="12" y2="21"></line></svg>`,
  'file-spreadsheet': `<svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M8 13h2"></path><path d="M14 13h2"></path><path d="M8 17h2"></path><path d="M14 17h2"></path></svg>`,
  'upload-cloud': `<svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 16 12 12 8 16"></polyline><line x1="12" y1="12" x2="12" y2="21"></line><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path></svg>`,
  'file-down': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><polyline points="9 15 12 18 15 15"></polyline></svg>`,
  'file-plus-2': `<svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>`,
  'x': `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
  'search-x': `<svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13.5 8.5-5 5"></path><path d="m8.5 8.5 5 5"></path><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>`
};

// --- Clipboard Helper with Fallback ---
function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

function getIcon(name, customClass = '') {
  if (ICONS[name]) {
    if (customClass) {
      return ICONS[name].replace(/class="[^"]*"/, `class="${customClass}"`);
    }
    return ICONS[name];
  }
  return '';
}

// --- Icon Helper (Renders SVG immediately without depending on external CDN) ---
function safeCreateIcons() {
  document.querySelectorAll('[data-lucide]').forEach(el => {
    const iconName = el.getAttribute('data-lucide');
    if (ICONS[iconName]) {
      const wrapper = document.createElement('span');
      wrapper.innerHTML = getIcon(iconName, el.getAttribute('class') || '');
      if (wrapper.firstElementChild) {
        el.replaceWith(wrapper.firstElementChild);
      }
    }
  });

  // Fallback if Lucide script is loaded
  if (typeof window !== 'undefined' && window.lucide && typeof window.lucide.createIcons === 'function') {
    try { window.lucide.createIcons(); } catch (e) {}
  }
}

// --- App State & Initialization ---
function initApp() {
  try { initTheme(); } catch (e) { console.error('Theme error:', e); }
  try { renderCatalog(TOOLS); } catch (e) { console.error('Catalog error:', e); }
  try { setupSearchAndFilters(); } catch (e) { console.error('Filter error:', e); }
  try { handleRouting(); } catch (e) { console.error('Routing error:', e); }

  window.addEventListener('hashchange', handleRouting);

  // Global click delegate to guarantee 100% instant navigation across all browsers
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      const hash = link.getAttribute('href');
      if (hash && hash !== '#') {
        e.preventDefault();
        window.location.hash = hash;
        handleRouting();
      }
    }
  });

  safeCreateIcons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// --- Theme Management ---
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;
  
  const savedTheme = localStorage.getItem('qt_theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function updateThemeUI(isDark) {
    if (isDark) {
      document.documentElement.classList.add('dark');
      themeToggle.innerHTML = getIcon('sun', 'w-5 h-5 text-amber-400');
    } else {
      document.documentElement.classList.remove('dark');
      themeToggle.innerHTML = getIcon('moon', 'w-5 h-5 text-slate-600');
    }
  }

  updateThemeUI(savedTheme === 'dark');

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark') ? false : true;
    localStorage.setItem('qt_theme', isDark ? 'dark' : 'light');
    updateThemeUI(isDark);
  });
}

// --- Render Catalog Grid ---
function renderCatalog(toolsToRender) {
  const grid = document.getElementById('toolsGrid');
  grid.innerHTML = '';

  if (toolsToRender.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-400">
        <i data-lucide="search-x" class="w-12 h-12 mx-auto mb-3 opacity-60"></i>
        <p class="font-medium">No tools found matching your search.</p>
      </div>
    `;
    safeCreateIcons();
    return;
  }

  toolsToRender.forEach(tool => {
    const card = document.createElement('a');
    card.href = `#tool-${tool.id}`;
    card.className = "group relative bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 cursor-pointer";
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
            ${getIcon(tool.icon, 'w-6 h-6')}
          </div>
          <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300">${tool.badge}</span>
        </div>
        <h3 class="font-bold text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          ${tool.title}
        </h3>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
          ${tool.desc}
        </p>
      </div>
      <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
        <span>Open Tool</span>
        ${getIcon('arrow-right', 'w-4 h-4 group-hover:translate-x-1 transition-transform')}
      </div>
    `;
    grid.appendChild(card);
  });

  safeCreateIcons();
}

// --- Search & Category Filtering ---
function setupSearchAndFilters() {
  const searchInput = document.getElementById('toolSearch');
  const catButtons = document.querySelectorAll('.cat-btn');

  let activeCategory = 'all';

  function filterTools() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = TOOLS.filter(tool => {
      const matchesCat = activeCategory === 'all' || tool.category === activeCategory;
      const matchesQuery = tool.title.toLowerCase().includes(query) || 
                           tool.desc.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
    renderCatalog(filtered);
  }

  searchInput.addEventListener('input', filterTools);

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => {
        b.classList.remove('bg-brand-600', 'text-white', 'shadow-sm');
        b.classList.add('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      });
      btn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      activeCategory = btn.dataset.cat;
      filterTools();
    });
  });
}

// --- Router / View Switching ---
function handleRouting() {
  const hash = window.location.hash || '#home';
  const catalogView = document.getElementById('catalogView');
  const toolView = document.getElementById('toolWorkspaceView');
  const staticView = document.getElementById('staticPageView');

  catalogView.classList.add('hidden');
  toolView.classList.add('hidden');
  staticView.classList.add('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (hash.startsWith('#tool-')) {
    const toolId = hash.replace('#tool-', '');
    const tool = TOOLS.find(t => t.id === toolId);
    if (tool) {
      loadTool(tool);
      toolView.classList.remove('hidden');
      return;
    }
  }

  if (['#about', '#privacy', '#terms', '#contact'].includes(hash)) {
    const pageKey = hash.replace('#', '');
    const page = STATIC_PAGES[pageKey];
    if (page) {
      document.getElementById('staticPageContent').innerHTML = page.content;
      staticView.classList.remove('hidden');
      return;
    }
  }

  // Default: Catalog
  catalogView.classList.remove('hidden');
}

// --- Tool Loader & Interactive Implementations ---
function loadTool(tool) {
  document.getElementById('activeToolBadge').innerText = tool.category;
  document.getElementById('toolInstructions').innerText = tool.instructions;
  const container = document.getElementById('toolContainer');

  switch (tool.id) {
    case 'doc-converter':
      renderDocConverterTool(container);
      break;
    case 'youtube-thumbnail':
      renderYouTubeTool(container);
      break;
    case 'image-compressor':
      renderImageCompressorTool(container);
      break;
    case 'qr-generator':
      renderQRCodeTool(container);
      break;
    case 'word-counter':
      renderWordCounterTool(container);
      break;
    case 'case-converter':
      renderCaseConverterTool(container);
      break;
    case 'password-generator':
      renderPasswordGeneratorTool(container);
      break;
    case 'base64-tool':
      renderBase64Tool(container);
      break;
    case 'color-converter':
      renderColorConverterTool(container);
      break;
    case 'lorem-generator':
      renderLoremTool(container);
      break;
    case 'percentage-calculator':
      renderPercentageTool(container);
      break;
    default:
      container.innerHTML = `<p>Tool under construction.</p>`;
  }

  safeCreateIcons();
}

// ==========================================
// TOOL 1: YouTube Thumbnail Downloader
// ==========================================
function renderYouTubeTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="video" class="w-6 h-6 text-red-500"></i> YouTube Thumbnail Grabber
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Download high-definition video thumbnails from YouTube in one click.</p>
      </div>

      <div class="flex flex-col sm:flex-row gap-3">
        <input 
          type="text" 
          id="ytUrl" 
          placeholder="Paste YouTube link (e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ or youtu.be/...)" 
          class="flex-1 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        >
        <button id="fetchYtBtn" class="px-6 py-3 rounded-2xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition flex items-center justify-center gap-2">
          <i data-lucide="download" class="w-4 h-4"></i> Get Thumbnails
        </button>
      </div>

      <div id="ytResult" class="hidden space-y-6 pt-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" id="thumbnailList"></div>
      </div>
    </div>
  `;

  const btn = document.getElementById('fetchYtBtn');
  const input = document.getElementById('ytUrl');

  function fetchThumbnails() {
    const url = input.value.trim();
    const videoId = extractYouTubeID(url);
    if (!videoId) {
      alert('Please enter a valid YouTube video link!');
      return;
    }

    const qualities = [
      { label: 'Maximum Resolution (1080p Full HD)', url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` },
      { label: 'High Quality (720p HD)', url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` },
      { label: 'Medium Quality (480p)', url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` },
      { label: 'Standard (360p)', url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg` }
    ];

    const resultDiv = document.getElementById('ytResult');
    const list = document.getElementById('thumbnailList');
    list.innerHTML = '';

    qualities.forEach(q => {
      const card = document.createElement('div');
      card.className = "bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between space-y-3";
      card.innerHTML = `
        <div>
          <span class="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">${q.label}</span>
          <img src="${q.url}" alt="Thumbnail" class="w-full rounded-xl object-cover aspect-video bg-slate-200 dark:bg-slate-800 shadow-sm" onerror="this.parentElement.parentElement.classList.add('opacity-40'); this.src='https://placehold.co/600x400?text=Quality+Unavailable';">
        </div>
        <a href="${q.url}" target="_blank" download="yt-thumb-${videoId}.jpg" class="w-full py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 text-slate-700 dark:text-slate-200 font-semibold text-xs border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1.5 transition">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> Download Image
        </a>
      `;
      list.appendChild(card);
    });

    resultDiv.classList.remove('hidden');
    safeCreateIcons();
  }

  btn.addEventListener('click', fetchThumbnails);
  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') fetchThumbnails(); });
}

function extractYouTubeID(url) {
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts|live)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

// ==========================================
// TOOL 2: Image Compressor & Converter
// ==========================================
function renderImageCompressorTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="image" class="w-6 h-6 text-brand-500"></i> Image Compressor & Converter
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Client-side compression. Your photos are never sent to any server.</p>
      </div>

      <!-- Upload Dropzone -->
      <div id="dropzone" class="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 text-center cursor-pointer hover:border-brand-500 transition-colors bg-slate-50/50 dark:bg-slate-900/40">
        <input type="file" id="imageInput" accept="image/png, image/jpeg, image/webp" class="hidden">
        <i data-lucide="upload-cloud" class="w-12 h-12 mx-auto text-brand-500 mb-2"></i>
        <p class="font-bold text-sm text-slate-800 dark:text-slate-200">Click or drag & drop an image here</p>
        <p class="text-xs text-slate-400 mt-1">Supports PNG, JPG, WebP</p>
      </div>

      <div id="compressControls" class="hidden space-y-6">
        <!-- Controls -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60">
          <div>
            <div class="flex justify-between text-xs font-bold mb-2">
              <span>Compression Quality</span>
              <span id="qualityVal" class="text-brand-600 dark:text-brand-400">80%</span>
            </div>
            <input type="range" id="qualitySlider" min="0.1" max="1" step="0.05" value="0.8" class="w-full accent-brand-600 cursor-pointer">
          </div>
          <div>
            <label class="block text-xs font-bold mb-2">Output Format</label>
            <select id="formatSelect" class="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-brand-500 outline-none">
              <option value="image/jpeg">JPEG (.jpg)</option>
              <option value="image/webp" selected>WebP (Smallest file size)</option>
              <option value="image/png">PNG (.png)</option>
            </select>
          </div>
        </div>

        <!-- Preview & Stats -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div class="bg-slate-100 dark:bg-slate-900 rounded-2xl p-4 flex items-center justify-center min-h-[220px]">
            <img id="previewImg" class="max-h-56 max-w-full rounded-xl object-contain shadow-sm">
          </div>
          <div class="space-y-4">
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
              <div class="flex justify-between text-xs">
                <span class="text-slate-500">Original Size:</span>
                <span id="origSize" class="font-bold">--</span>
              </div>
              <div class="flex justify-between text-xs">
                <span class="text-slate-500">Compressed Size:</span>
                <span id="compSize" class="font-bold text-emerald-600 dark:text-emerald-400">--</span>
              </div>
              <div class="flex justify-between text-xs">
                <span class="text-slate-500">Space Saved:</span>
                <span id="savedPercent" class="font-bold text-brand-600 dark:text-brand-400">--</span>
              </div>
            </div>

            <button id="downloadImgBtn" class="w-full py-3.5 rounded-2xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20">
              <i data-lucide="download" class="w-4 h-4"></i> Download Compressed Image
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('imageInput');
  const compressControls = document.getElementById('compressControls');
  const qualitySlider = document.getElementById('qualitySlider');
  const qualityVal = document.getElementById('qualityVal');
  const formatSelect = document.getElementById('formatSelect');
  const previewImg = document.getElementById('previewImg');
  const origSizeEl = document.getElementById('origSize');
  const compSizeEl = document.getElementById('compSize');
  const savedPercentEl = document.getElementById('savedPercent');
  const downloadBtn = document.getElementById('downloadImgBtn');

  let currentImage = null;
  let originalFileSize = 0;
  let compressedBlob = null;

  fileInput.addEventListener('click', (e) => e.stopPropagation());
  dropzone.addEventListener('click', (e) => {
    if (e.target !== fileInput) fileInput.click();
  });
  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleFile(e.target.files[0]);
      fileInput.value = '';
    }
  });

  dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('border-brand-500'); });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('border-brand-500'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('border-brand-500');
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  });

  function handleFile(file) {
    if (!file.type.startsWith('image/')) return alert('Please upload an image file.');
    originalFileSize = file.size;
    origSizeEl.innerText = formatBytes(originalFileSize);

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        currentImage = img;
        compressControls.classList.remove('hidden');
        compressImage();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function compressImage() {
    if (!currentImage) return;
    const canvas = document.createElement('canvas');
    canvas.width = currentImage.width;
    canvas.height = currentImage.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(currentImage, 0, 0);

    const quality = parseFloat(qualitySlider.value);
    const format = formatSelect.value;
    qualityVal.innerText = `${Math.round(quality * 100)}%`;

    canvas.toBlob((blob) => {
      if (!blob) return;
      compressedBlob = blob;
      previewImg.src = URL.createObjectURL(blob);
      compSizeEl.innerText = formatBytes(blob.size);

      const saved = Math.max(0, Math.round(((originalFileSize - blob.size) / originalFileSize) * 100));
      savedPercentEl.innerText = `${saved}%`;
    }, format, quality);
  }

  qualitySlider.addEventListener('input', compressImage);
  formatSelect.addEventListener('change', compressImage);

  downloadBtn.addEventListener('click', () => {
    if (!compressedBlob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(compressedBlob);
    const ext = formatSelect.value.split('/')[1];
    a.download = `utilities-compressed.${ext}`;
    a.click();
  });
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ==========================================
// TOOL 3: QR Code Generator
// ==========================================
function renderQRCodeTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="qr-code" class="w-6 h-6 text-brand-500"></i> QR Code Generator
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Instant QR generation for websites, text, or links with high resolution.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <!-- Input form -->
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold mb-1">Enter URL or Text</label>
            <textarea id="qrInput" rows="3" placeholder="https://example.com" class="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none">https://utilities.online</textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold mb-1">QR Color</label>
              <input type="color" id="qrColor" value="#000000" class="w-full h-10 rounded-xl cursor-pointer bg-transparent border-0">
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Background</label>
              <input type="color" id="qrBgColor" value="#ffffff" class="w-full h-10 rounded-xl cursor-pointer bg-transparent border-0">
            </div>
          </div>
        </div>

        <!-- QR Preview -->
        <div class="flex flex-col items-center justify-center space-y-4 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-3xl border border-slate-200 dark:border-slate-700/60">
          <div id="qrcodeBox" class="p-4 bg-white rounded-2xl shadow-sm"></div>
          <button id="downloadQrBtn" class="px-6 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition flex items-center gap-2 shadow-sm">
            <i data-lucide="download" class="w-4 h-4"></i> Download QR (PNG)
          </button>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById('qrInput');
  const qrColor = document.getElementById('qrColor');
  const qrBgColor = document.getElementById('qrBgColor');
  const qrBox = document.getElementById('qrcodeBox');
  const downloadBtn = document.getElementById('downloadQrBtn');

  function updateQR() {
    qrBox.innerHTML = '';
    if (typeof QRCode === 'undefined') {
      qrBox.innerHTML = '<p class="text-xs text-rose-500 p-4 text-center">QR library is unavailable offline. Please check your connection and refresh.</p>';
      return;
    }
    const text = input.value.trim() || 'https://utilities.online';
    new QRCode(qrBox, {
      text: text,
      width: 200,
      height: 200,
      colorDark: qrColor.value,
      colorLight: qrBgColor.value,
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  input.addEventListener('input', updateQR);
  qrColor.addEventListener('input', updateQR);
  qrBgColor.addEventListener('input', updateQR);
  updateQR();

  downloadBtn.addEventListener('click', () => {
    const canvas = qrBox.querySelector('canvas');
    const img = qrBox.querySelector('img');
    const dataUrl = (canvas && canvas.toDataURL('image/png')) || (img && img.src && img.src.startsWith('data:') ? img.src : '');
    if (dataUrl) {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'qrcode.png';
      a.click();
    }
  });
}

// ==========================================
// TOOL 4: Word & Character Counter
// ==========================================
function renderWordCounterTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="file-text" class="w-6 h-6 text-brand-500"></i> Word & Character Counter
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Real-time writing statistics, readability time, and character limits.</p>
      </div>

      <!-- Stat Badges Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-center">
          <span class="text-2xl font-black text-brand-600 dark:text-brand-400" id="statWords">0</span>
          <span class="block text-xs font-semibold text-slate-500 mt-1">Words</span>
        </div>
        <div class="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-center">
          <span class="text-2xl font-black text-slate-900 dark:text-white" id="statChars">0</span>
          <span class="block text-xs font-semibold text-slate-500 mt-1">Characters</span>
        </div>
        <div class="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-center">
          <span class="text-2xl font-black text-slate-900 dark:text-white" id="statSentences">0</span>
          <span class="block text-xs font-semibold text-slate-500 mt-1">Sentences</span>
        </div>
        <div class="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-center">
          <span class="text-2xl font-black text-slate-900 dark:text-white" id="statReading">0 min</span>
          <span class="block text-xs font-semibold text-slate-500 mt-1">Reading Time</span>
        </div>
      </div>

      <!-- Input Textarea -->
      <div class="space-y-2">
        <textarea 
          id="countInput" 
          rows="8" 
          placeholder="Paste or write your text here..." 
          class="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none leading-relaxed"
        ></textarea>
        <div class="flex justify-between items-center text-xs text-slate-500 pt-1">
          <span id="statParagraphs">0 paragraphs</span>
          <button id="clearWordBtn" class="hover:text-red-500 transition">Clear text</button>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById('countInput');
  const statWords = document.getElementById('statWords');
  const statChars = document.getElementById('statChars');
  const statSentences = document.getElementById('statSentences');
  const statReading = document.getElementById('statReading');
  const statParagraphs = document.getElementById('statParagraphs');
  const clearBtn = document.getElementById('clearWordBtn');

  function updateCounts() {
    const text = input.value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const sentences = text.trim() ? (text.match(/[\w|\)][.?!]+(\s|$)/g) || []).length : 0;
    const paragraphs = text.trim() ? text.split(/\n+/).filter(p => p.trim()).length : 0;
    const readingTimeMinutes = Math.ceil(words / 200);

    statWords.innerText = words.toLocaleString();
    statChars.innerText = chars.toLocaleString();
    statSentences.innerText = sentences.toLocaleString();
    statReading.innerText = words > 0 ? `${readingTimeMinutes} min` : '0 min';
    statParagraphs.innerText = `${paragraphs} paragraphs`;
  }

  input.addEventListener('input', updateCounts);
  clearBtn.addEventListener('click', () => { input.value = ''; updateCounts(); });
}

// ==========================================
// TOOL 5: Case Converter & Formatter
// ==========================================
function renderCaseConverterTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="type" class="w-6 h-6 text-brand-500"></i> Case Converter & Formatter
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Transform any text to Title Case, UPPERCASE, lowercase, camelCase, or slug.</p>
      </div>

      <textarea 
        id="caseInput" 
        rows="6" 
        placeholder="Type or paste your text here..." 
        class="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none leading-relaxed"
      ></textarea>

      <!-- Buttons Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <button data-type="upper" class="case-btn py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition">UPPERCASE</button>
        <button data-type="lower" class="case-btn py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition">lowercase</button>
        <button data-type="title" class="case-btn py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition">Title Case</button>
        <button data-type="sentence" class="case-btn py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition">Sentence case</button>
        <button data-type="camel" class="case-btn py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition">camelCase</button>
        <button data-type="slug" class="case-btn py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition">url-slug-format</button>
      </div>

      <div class="flex justify-end pt-2">
        <button id="copyCaseBtn" class="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition flex items-center gap-1.5 shadow-sm">
          <i data-lucide="copy" class="w-4 h-4"></i> Copy Text
        </button>
      </div>
    </div>
  `;

  const input = document.getElementById('caseInput');
  const buttons = document.querySelectorAll('.case-btn');
  const copyBtn = document.getElementById('copyCaseBtn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      let text = input.value;
      if (!text) return;

      switch (type) {
        case 'upper':
          text = text.toUpperCase();
          break;
        case 'lower':
          text = text.toLowerCase();
          break;
        case 'title':
          text = text.toLowerCase().replace(/\b(\w)/g, s => s.toUpperCase());
          break;
        case 'sentence':
          text = text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
          break;
        case 'camel':
          text = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
          break;
        case 'slug':
          text = text.toLowerCase().trim().replace(/[\s\W-]+/g, '-');
          break;
      }
      input.value = text;
    });
  });

  copyBtn.addEventListener('click', () => {
    copyToClipboard(input.value);
    copyBtn.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-300"></i> Copied!`;
    safeCreateIcons();
    setTimeout(() => {
      copyBtn.innerHTML = `<i data-lucide="copy" class="w-4 h-4"></i> Copy Text`;
      safeCreateIcons();
    }, 2000);
  });
}

// ==========================================
// TOOL 6: Strong Password Generator
// ==========================================
function renderPasswordGeneratorTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="lock" class="w-6 h-6 text-brand-500"></i> Strong Password Generator
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Generated securely using your browser’s crypto engine.</p>
      </div>

      <!-- Generated Password Box -->
      <div class="relative flex items-center">
        <input 
          type="text" 
          id="passDisplay" 
          readonly 
          class="w-full pl-5 pr-28 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-mono text-lg font-bold tracking-wider text-brand-600 dark:text-brand-400 select-all outline-none"
        >
        <button id="copyPassBtn" class="absolute right-2 px-4 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition flex items-center gap-1.5 shadow-sm">
          <i data-lucide="copy" class="w-4 h-4"></i> Copy
        </button>
      </div>

      <!-- Strength meter -->
      <div class="space-y-1">
        <div class="flex justify-between text-xs font-semibold">
          <span>Password Strength</span>
          <span id="strengthText" class="text-emerald-500">Very Strong</span>
        </div>
        <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div id="strengthBar" class="h-full bg-emerald-500 transition-all duration-300 w-full"></div>
        </div>
      </div>

      <!-- Options -->
      <div class="space-y-4 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60">
        <div>
          <div class="flex justify-between text-xs font-bold mb-2">
            <span>Length: <span id="lengthLabel" class="text-brand-600 dark:text-brand-400">16</span> characters</span>
          </div>
          <input type="range" id="passLength" min="8" max="64" value="16" class="w-full accent-brand-600 cursor-pointer">
        </div>

        <div class="grid grid-cols-2 gap-3 pt-2">
          <label class="flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input type="checkbox" id="chkUpper" checked class="w-4 h-4 rounded text-brand-600 accent-brand-600"> Uppercase (A-Z)
          </label>
          <label class="flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input type="checkbox" id="chkLower" checked class="w-4 h-4 rounded text-brand-600 accent-brand-600"> Lowercase (a-z)
          </label>
          <label class="flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input type="checkbox" id="chkNumbers" checked class="w-4 h-4 rounded text-brand-600 accent-brand-600"> Numbers (0-9)
          </label>
          <label class="flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input type="checkbox" id="chkSymbols" checked class="w-4 h-4 rounded text-brand-600 accent-brand-600"> Symbols (!@#$%^&*)
          </label>
        </div>
      </div>

      <button id="regenPassBtn" class="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition flex items-center justify-center gap-2">
        <i data-lucide="refresh-cw" class="w-4 h-4"></i> Generate New Password
      </button>
    </div>
  `;

  const display = document.getElementById('passDisplay');
  const copyBtn = document.getElementById('copyPassBtn');
  const lengthSlider = document.getElementById('passLength');
  const lengthLabel = document.getElementById('lengthLabel');
  const regenBtn = document.getElementById('regenPassBtn');

  function generatePassword() {
    const length = parseInt(lengthSlider.value);
    lengthLabel.innerText = length;

    const useUpper = document.getElementById('chkUpper').checked;
    const useLower = document.getElementById('chkLower').checked;
    const useNumbers = document.getElementById('chkNumbers').checked;
    const useSymbols = document.getElementById('chkSymbols').checked;

    let chars = '';
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (useNumbers) chars += '0123456789';
    if (useSymbols) chars += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz';

    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars[array[i] % chars.length];
    }

    display.value = password;

    // Update strength indicator
    const strengthText = document.getElementById('strengthText');
    const strengthBar = document.getElementById('strengthBar');
    const poolCount = [useUpper, useLower, useNumbers, useSymbols].filter(Boolean).length;
    if (length >= 16 && poolCount >= 3) {
      strengthText.innerText = 'Very Strong';
      strengthText.className = 'text-emerald-500';
      strengthBar.className = 'h-full bg-emerald-500 transition-all duration-300 w-full';
    } else if (length >= 12 && poolCount >= 2) {
      strengthText.innerText = 'Strong';
      strengthText.className = 'text-brand-500';
      strengthBar.className = 'h-full bg-brand-500 transition-all duration-300 w-3/4';
    } else {
      strengthText.innerText = 'Moderate';
      strengthText.className = 'text-amber-500';
      strengthBar.className = 'h-full bg-amber-500 transition-all duration-300 w-1/2';
    }
  }

  lengthSlider.addEventListener('input', generatePassword);
  document.querySelectorAll('#chkUpper, #chkLower, #chkNumbers, #chkSymbols').forEach(c => c.addEventListener('change', generatePassword));
  regenBtn.addEventListener('click', generatePassword);
  generatePassword();

  copyBtn.addEventListener('click', () => {
    copyToClipboard(display.value);
    copyBtn.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-300"></i> Copied`;
    safeCreateIcons();
    setTimeout(() => {
      copyBtn.innerHTML = `<i data-lucide="copy" class="w-4 h-4"></i> Copy`;
      safeCreateIcons();
    }, 2000);
  });
}

// ==========================================
// TOOL 7: Base64 Encoder / Decoder
// ==========================================
function renderBase64Tool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="code" class="w-6 h-6 text-brand-500"></i> Base64 Encoder / Decoder
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Convert text strings to Base64 format or decode them back.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-xs font-bold mb-2">Plain Text</label>
          <textarea id="plainInput" rows="7" placeholder="Type plain text here..." class="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none font-mono"></textarea>
          <button id="encodeBtn" class="mt-3 w-full py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition">Encode to Base64 &rarr;</button>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2">Base64 Output</label>
          <textarea id="base64Input" rows="7" placeholder="Paste Base64 string here..." class="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 outline-none font-mono"></textarea>
          <button id="decodeBtn" class="mt-3 w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-300 transition">&larr; Decode to Plain Text</button>
        </div>
      </div>
    </div>
  `;

  const plainInput = document.getElementById('plainInput');
  const base64Input = document.getElementById('base64Input');
  const encodeBtn = document.getElementById('encodeBtn');
  const decodeBtn = document.getElementById('decodeBtn');

  encodeBtn.addEventListener('click', () => {
    try {
      base64Input.value = btoa(unescape(encodeURIComponent(plainInput.value)));
    } catch (e) {
      alert('Error encoding text: ' + e.message);
    }
  });

  decodeBtn.addEventListener('click', () => {
    try {
      plainInput.value = decodeURIComponent(escape(atob(base64Input.value.trim())));
    } catch (e) {
      alert('Invalid Base64 string!');
    }
  });
}

// ==========================================
// TOOL 8: Color Palette & Converter Tool
// ==========================================
function renderColorConverterTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="palette" class="w-6 h-6 text-brand-500"></i> Color Converter & Palette
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Convert HEX, RGB, HSL codes and copy CSS color values with one click.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div class="flex items-center gap-4">
          <input type="color" id="colorPicker" value="#6366f1" class="w-24 h-24 rounded-3xl cursor-pointer border-0 bg-transparent shrink-0">
          <div class="space-y-1.5">
            <label for="colorHexInput" class="text-xs font-bold text-slate-400 block">Current Color (HEX)</label>
            <input type="text" id="colorHexInput" value="#6366F1" maxlength="7" class="w-36 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-lg font-black font-mono uppercase focus:ring-2 focus:ring-brand-500 outline-none">
          </div>
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <span class="text-xs text-slate-500 font-mono">HEX:</span>
            <span id="hexVal" class="text-xs font-bold font-mono">#6366F1</span>
            <button class="copy-code-btn px-2.5 py-1 text-[11px] rounded bg-white dark:bg-slate-800 border text-brand-600 font-semibold" data-target="hexVal">Copy</button>
          </div>
          <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <span class="text-xs text-slate-500 font-mono">RGB:</span>
            <span id="rgbVal" class="text-xs font-bold font-mono">rgb(99, 102, 241)</span>
            <button class="copy-code-btn px-2.5 py-1 text-[11px] rounded bg-white dark:bg-slate-800 border text-brand-600 font-semibold" data-target="rgbVal">Copy</button>
          </div>
          <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <span class="text-xs text-slate-500 font-mono">HSL:</span>
            <span id="hslVal" class="text-xs font-bold font-mono">hsl(239, 84%, 67%)</span>
            <button class="copy-code-btn px-2.5 py-1 text-[11px] rounded bg-white dark:bg-slate-800 border text-brand-600 font-semibold" data-target="hslVal">Copy</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const picker = document.getElementById('colorPicker');
  const hexInput = document.getElementById('colorHexInput');
  const hexVal = document.getElementById('hexVal');
  const rgbVal = document.getElementById('rgbVal');
  const hslVal = document.getElementById('hslVal');

  function updateColor(hex, fromInput = false) {
    if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) return;
    if (!fromInput) hexInput.value = hex.toUpperCase();
    picker.value = hex;
    hexVal.innerText = hex.toUpperCase();

    // Convert to RGB
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    rgbVal.innerText = `rgb(${r}, ${g}, ${b})`;

    // Convert to HSL
    const rNorm = r / 255, gNorm = g / 255, bNorm = b / 255;
    const max = Math.max(rNorm, gNorm, bNorm), min = Math.min(rNorm, gNorm, bNorm);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
        case gNorm: h = (bNorm - rNorm) / d + 2; break;
        case bNorm: h = (rNorm - gNorm) / d + 4; break;
      }
      h /= 6;
    }
    hslVal.innerText = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }

  picker.addEventListener('input', (e) => updateColor(e.target.value));
  hexInput.addEventListener('input', (e) => {
    let val = e.target.value.trim();
    if (!val.startsWith('#')) val = '#' + val;
    if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
      updateColor(val, true);
    }
  });

  document.querySelectorAll('.copy-code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const text = document.getElementById(targetId).innerText;
      copyToClipboard(text);
      btn.innerText = 'Copied!';
      setTimeout(() => btn.innerText = 'Copy', 1500);
    });
  });
}

// ==========================================
// TOOL 9: Lorem Ipsum Generator
// ==========================================
function renderLoremTool(container) {
  const LOREM_PARAGRAPHS = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit.",
    "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede. Mauris et orci. Aenean nec lorem. In porttitor. Donec laoreet nonummy augue. Suspendisse dui purus, scelerisque at, vulputate vitae, pretium mattis, nunc.",
    "Mauris suscipit, ligula sit amet pharetra semper, nibh ante cursus purus, vel sagittis velit mauris vel metus. Fusce a quam. Etiam ut purus mattis mauris sodales aliquam. Curabitur nisi. Quisque malesuada placerat nisl. Nam ipsum risus, rutrum vitae, vestibulum eu, molestie vel, lacus.",
    "Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet. Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh."
  ];

  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="align-left" class="w-6 h-6 text-brand-500"></i> Lorem Ipsum Generator
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Generate placeholder filler text for web design, layouts, and mockups.</p>
      </div>

      <div class="flex flex-wrap items-center gap-4 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60">
        <div>
          <label class="block text-xs font-bold mb-1">Paragraphs (1-10)</label>
          <input type="number" id="loremCount" min="1" max="10" value="3" class="w-24 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold">
        </div>
        <button id="genLoremBtn" class="mt-4 sm:mt-0 px-6 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition flex items-center gap-1.5 shadow-sm">
          <i data-lucide="refresh-cw" class="w-4 h-4"></i> Generate Text
        </button>
        <button id="copyLoremBtn" class="mt-4 sm:mt-0 px-6 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-300 transition flex items-center gap-1.5">
          <i data-lucide="copy" class="w-4 h-4"></i> Copy Text
        </button>
      </div>

      <div id="loremOutput" class="space-y-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      </div>
    </div>
  `;

  const countInput = document.getElementById('loremCount');
  const genBtn = document.getElementById('genLoremBtn');
  const copyBtn = document.getElementById('copyLoremBtn');
  const output = document.getElementById('loremOutput');

  function generate() {
    const count = Math.min(10, Math.max(1, parseInt(countInput.value) || 3));
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `<p>${LOREM_PARAGRAPHS[i % LOREM_PARAGRAPHS.length]}</p>`;
    }
    output.innerHTML = html;
  }

  genBtn.addEventListener('click', generate);
  copyBtn.addEventListener('click', () => {
    const text = Array.from(output.querySelectorAll('p')).map(p => p.innerText).join('\n\n');
    copyToClipboard(text);
    copyBtn.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-500"></i> Copied!`;
    setTimeout(() => {
      copyBtn.innerHTML = `<i data-lucide="copy" class="w-4 h-4"></i> Copy Text`;
      safeCreateIcons();
    }, 1500);
    safeCreateIcons();
  });

  generate();
}

// ==========================================
// TOOL 10: Percentage Calculator
// ==========================================
function renderPercentageTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="percent" class="w-6 h-6 text-brand-500"></i> Percentage Calculator
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Instant calculations for percentages, discounts, and increases/decreases.</p>
      </div>

      <div class="space-y-6">
        <!-- Formula 1: What is X% of Y? -->
        <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Calculator 1: Percentage of a Number</h3>
          <div class="flex flex-wrap items-center gap-2 text-sm font-medium">
            <span>What is</span>
            <input type="number" id="calc1_x" value="15" class="w-20 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-center">
            <span>% of</span>
            <input type="number" id="calc1_y" value="200" class="w-24 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-center">
            <span>?</span>
            <span class="text-slate-400 font-bold mx-2">=</span>
            <span id="calc1_res" class="text-lg font-black text-brand-600 dark:text-brand-400 px-3 py-1 rounded-xl bg-brand-50 dark:bg-brand-950/40">30</span>
          </div>
        </div>

        <!-- Formula 2: X is what percent of Y? -->
        <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Calculator 2: Find the Percentage</h3>
          <div class="flex flex-wrap items-center gap-2 text-sm font-medium">
            <input type="number" id="calc2_x" value="25" class="w-20 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-center">
            <span>is what % of</span>
            <input type="number" id="calc2_y" value="100" class="w-24 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-center">
            <span>?</span>
            <span class="text-slate-400 font-bold mx-2">=</span>
            <span id="calc2_res" class="text-lg font-black text-brand-600 dark:text-brand-400 px-3 py-1 rounded-xl bg-brand-50 dark:bg-brand-950/40">25%</span>
          </div>
        </div>

        <!-- Formula 3: Increase / Decrease -->
        <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Calculator 3: % Increase or Decrease</h3>
          <div class="flex flex-wrap items-center gap-2 text-sm font-medium">
            <span>From</span>
            <input type="number" id="calc3_x" value="50" class="w-20 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-center">
            <span>to</span>
            <input type="number" id="calc3_y" value="75" class="w-24 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-center">
            <span class="text-slate-400 font-bold mx-2">=</span>
            <span id="calc3_res" class="text-lg font-black text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">+50% Increase</span>
          </div>
        </div>
      </div>
    </div>
  `;

  function calc1() {
    const x = parseFloat(document.getElementById('calc1_x').value) || 0;
    const y = parseFloat(document.getElementById('calc1_y').value) || 0;
    document.getElementById('calc1_res').innerText = ((x / 100) * y).toLocaleString();
  }

  function calc2() {
    const x = parseFloat(document.getElementById('calc2_x').value) || 0;
    const y = parseFloat(document.getElementById('calc2_y').value) || 0;
    if (y === 0) { document.getElementById('calc2_res').innerText = '0%'; return; }
    document.getElementById('calc2_res').innerText = ((x / y) * 100).toFixed(2) + '%';
  }

  function calc3() {
    const x = parseFloat(document.getElementById('calc3_x').value) || 0;
    const y = parseFloat(document.getElementById('calc3_y').value) || 0;
    if (x === 0) { document.getElementById('calc3_res').innerText = '0%'; return; }
    const diff = y - x;
    const percent = ((diff / x) * 100).toFixed(2);
    const label = diff >= 0 ? `+${percent}% Increase` : `${percent}% Decrease`;
    const resEl = document.getElementById('calc3_res');
    resEl.innerText = label;
    if (diff >= 0) {
      resEl.className = "text-lg font-black text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40";
    } else {
      resEl.className = "text-lg font-black text-rose-600 dark:text-rose-400 px-3 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/40";
    }
  }

  document.getElementById('calc1_x').addEventListener('input', calc1);
  document.getElementById('calc1_y').addEventListener('input', calc1);
  document.getElementById('calc2_x').addEventListener('input', calc2);
  document.getElementById('calc2_y').addEventListener('input', calc2);
  document.getElementById('calc3_x').addEventListener('input', calc3);
  document.getElementById('calc3_y').addEventListener('input', calc3);

  calc1(); calc2(); calc3();
}

// ==========================================
// TOOL 11: Universal Document & File Converter
// ==========================================
function renderDocConverterTool(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="border-b border-slate-100 dark:border-slate-700/60 pb-4">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i data-lucide="file-cog" class="w-6 h-6 text-brand-500"></i> Universal Document & File Converter
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Convert between PDF, Word (.docx), Excel (.xlsx, .csv), and Images client-side with complete privacy.</p>
      </div>

      <!-- Conversion Mode Tabs -->
      <div class="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-700 pb-3" id="docConverterTabs">
        <button data-mode="excel" class="doc-tab-btn active px-4 py-2 rounded-xl text-xs font-bold bg-brand-600 text-white shadow-sm transition flex items-center gap-1.5">
          <i data-lucide="table" class="w-3.5 h-3.5"></i> Excel & CSV
        </button>
        <button data-mode="word" class="doc-tab-btn px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-1.5">
          <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Word (.docx) to PDF / Text
        </button>
        <button data-mode="imgpdf" class="doc-tab-btn px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-1.5">
          <i data-lucide="image" class="w-3.5 h-3.5"></i> Images to PDF
        </button>
      </div>

      <!-- TAB 1: EXCEL / CSV CONVERTER -->
      <div id="excelTabContent" class="space-y-6">
        <div id="excelDropzone" class="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 text-center cursor-pointer hover:border-brand-500 transition-colors bg-slate-50/50 dark:bg-slate-900/40">
          <input type="file" id="excelFileInput" accept=".xlsx, .xls, .csv" class="hidden">
          <i data-lucide="file-spreadsheet" class="w-12 h-12 mx-auto text-emerald-500 mb-2"></i>
          <p class="font-bold text-sm text-slate-800 dark:text-slate-200">Click or drag & drop an Excel (.xlsx, .xls) or CSV file</p>
          <p class="text-xs text-slate-400 mt-1">100% private. Converted directly in your browser.</p>
        </div>

        <div id="excelResultSection" class="hidden space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60">
            <div>
              <span id="excelFileName" class="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate max-w-xs">file.xlsx</span>
              <span id="excelMeta" class="text-[11px] text-slate-400">Sheet: Sheet1</span>
            </div>
            <!-- Export Options -->
            <div class="flex flex-wrap gap-2">
              <button id="exportCsvBtn" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> To CSV (.csv)
              </button>
              <button id="exportXlsxBtn" class="px-3.5 py-2 rounded-xl bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> To Excel (.xlsx)
              </button>
              <button id="exportJsonBtn" class="px-3.5 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 text-white font-semibold text-xs hover:bg-slate-900 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> To JSON (.json)
              </button>
              <button id="exportHtmlBtn" class="px-3.5 py-2 rounded-xl bg-amber-600 text-white font-semibold text-xs hover:bg-amber-700 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> To HTML Table
              </button>
            </div>
          </div>

          <!-- Preview Table -->
          <div class="space-y-2">
            <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Spreadsheet Preview (First 15 Rows)</span>
            <div id="excelPreviewContainer" class="max-h-72 overflow-auto rounded-2xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-900 p-2"></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: WORD (.DOCX) CONVERTER -->
      <div id="wordTabContent" class="hidden space-y-6">
        <div id="wordDropzone" class="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 text-center cursor-pointer hover:border-brand-500 transition-colors bg-slate-50/50 dark:bg-slate-900/40">
          <input type="file" id="wordFileInput" accept=".docx" class="hidden">
          <i data-lucide="file-text" class="w-12 h-12 mx-auto text-blue-500 mb-2"></i>
          <p class="font-bold text-sm text-slate-800 dark:text-slate-200">Click or drag & drop a Microsoft Word (.docx) document</p>
          <p class="text-xs text-slate-400 mt-1">Converts locally to PDF, HTML, or Plain Text.</p>
        </div>

        <!-- Quick Direct Text to PDF -->
        <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60 space-y-3">
          <span class="text-xs font-bold text-slate-600 dark:text-slate-400 block">Or Type / Paste Text to Convert to PDF:</span>
          <textarea id="directTextDocInput" rows="3" placeholder="Type or paste any notes or document content here..." class="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none leading-relaxed"></textarea>
          <button id="directTextToPdfBtn" class="px-4 py-2 rounded-xl bg-red-600 text-white font-semibold text-xs hover:bg-red-700 transition flex items-center gap-1.5 shadow-sm">
            <i data-lucide="file-down" class="w-3.5 h-3.5"></i> Download as PDF Document
          </button>
        </div>

        <div id="wordResultSection" class="hidden space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60">
            <div>
              <span id="wordFileName" class="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate max-w-xs">document.docx</span>
              <span id="wordStats" class="text-[11px] text-slate-400">Ready to convert</span>
            </div>
            <!-- Export Options -->
            <div class="flex flex-wrap gap-2">
              <button id="exportWordPdfBtn" class="px-3.5 py-2 rounded-xl bg-red-600 text-white font-semibold text-xs hover:bg-red-700 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Download as PDF
              </button>
              <button id="exportWordTxtBtn" class="px-3.5 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 text-white font-semibold text-xs hover:bg-slate-900 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Plain Text (.txt)
              </button>
              <button id="exportWordHtmlBtn" class="px-3.5 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition flex items-center gap-1 shadow-sm">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Web HTML (.html)
              </button>
            </div>
          </div>

          <!-- Document Preview -->
          <div class="space-y-2">
            <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Document Preview</span>
            <div id="wordPreviewContainer" class="max-h-72 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 text-sm bg-white dark:bg-slate-900 p-6 leading-relaxed text-slate-700 dark:text-slate-300"></div>
          </div>
        </div>
      </div>

      <!-- TAB 3: IMAGES TO PDF CONVERTER -->
      <div id="imgpdfTabContent" class="hidden space-y-6">
        <div id="imgpdfDropzone" class="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 text-center cursor-pointer hover:border-brand-500 transition-colors bg-slate-50/50 dark:bg-slate-900/40">
          <input type="file" id="imgpdfFileInput" accept="image/png, image/jpeg, image/webp" multiple class="hidden">
          <i data-lucide="file-plus-2" class="w-12 h-12 mx-auto text-rose-500 mb-2"></i>
          <p class="font-bold text-sm text-slate-800 dark:text-slate-200">Click or drag & drop images to combine into a PDF</p>
          <p class="text-xs text-slate-400 mt-1">Supports multiple JPG, PNG, and WebP images.</p>
        </div>

        <div id="imgpdfResultSection" class="hidden space-y-4">
          <div class="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60">
            <div>
              <span id="imgpdfCount" class="text-xs font-bold text-slate-800 dark:text-slate-200">0 images selected</span>
              <span class="text-[11px] text-slate-400 block">Each image will be placed on its own PDF page</span>
            </div>
            <button id="generatePdfFromImgsBtn" class="px-5 py-2.5 rounded-xl bg-red-600 text-white font-semibold text-xs hover:bg-red-700 transition flex items-center gap-1.5 shadow-sm">
              <i data-lucide="file-down" class="w-4 h-4"></i> Generate & Download PDF
            </button>
          </div>

          <!-- Thumbnails Preview Grid -->
          <div id="imgpdfThumbnails" class="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"></div>
        </div>
      </div>

    </div>
  `;

  // Tab switching
  const tabButtons = container.querySelectorAll('.doc-tab-btn');
  const excelTab = document.getElementById('excelTabContent');
  const wordTab = document.getElementById('wordTabContent');
  const imgpdfTab = document.getElementById('imgpdfTabContent');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.classList.remove('bg-brand-600', 'text-white', 'shadow-sm');
        b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      });
      btn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');

      excelTab.classList.add('hidden');
      wordTab.classList.add('hidden');
      imgpdfTab.classList.add('hidden');

      const mode = btn.dataset.mode;
      if (mode === 'excel') excelTab.classList.remove('hidden');
      if (mode === 'word') wordTab.classList.remove('hidden');
      if (mode === 'imgpdf') imgpdfTab.classList.remove('hidden');
    });
  });

  // ==========================================
  // 1. EXCEL / CSV ENGINE (SheetJS)
  // ==========================================
  const excelDropzone = document.getElementById('excelDropzone');
  const excelFileInput = document.getElementById('excelFileInput');
  const excelResultSection = document.getElementById('excelResultSection');
  const excelFileName = document.getElementById('excelFileName');
  const excelMeta = document.getElementById('excelMeta');
  const excelPreviewContainer = document.getElementById('excelPreviewContainer');

  let currentWorkbook = null;
  let activeSheetData = null;
  let activeSheetName = '';

  excelFileInput.addEventListener('click', (e) => e.stopPropagation());
  excelDropzone.addEventListener('click', (e) => {
    if (e.target !== excelFileInput) excelFileInput.click();
  });
  excelFileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleExcelFile(e.target.files[0]);
      excelFileInput.value = '';
    }
  });

  excelDropzone.addEventListener('dragover', (e) => { e.preventDefault(); excelDropzone.classList.add('border-brand-500'); });
  excelDropzone.addEventListener('dragleave', () => excelDropzone.classList.remove('border-brand-500'));
  excelDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    excelDropzone.classList.remove('border-brand-500');
    if (e.dataTransfer.files.length) handleExcelFile(e.dataTransfer.files[0]);
  });

  function handleExcelFile(file) {
    if (typeof XLSX === 'undefined') {
      return alert('Excel conversion engine is still loading or blocked. Please check your internet connection and refresh.');
    }
    excelFileName.innerText = file.name;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        currentWorkbook = XLSX.read(data, { type: 'array' });
        activeSheetName = currentWorkbook.SheetNames[0];
        const sheet = currentWorkbook.Sheets[activeSheetName];
        activeSheetData = sheet;

        excelMeta.innerText = `Active Sheet: "${activeSheetName}" (${currentWorkbook.SheetNames.length} total sheets)`;

        // Render preview table
        const htmlTable = XLSX.utils.sheet_to_html(sheet);
        excelPreviewContainer.innerHTML = htmlTable;

        // Apply clean styling to generated HTML table
        const table = excelPreviewContainer.querySelector('table');
        if (table) {
          table.className = "min-w-full divide-y divide-slate-200 dark:divide-slate-700 border border-slate-200 dark:border-slate-700";
          table.querySelectorAll('tr').forEach((tr, i) => {
            if (i > 15) tr.remove(); // limit preview to 15 rows for speed
            tr.className = i % 2 === 0 ? "bg-white dark:bg-slate-900" : "bg-slate-50 dark:bg-slate-800/40";
          });
          table.querySelectorAll('td, th').forEach(cell => {
            cell.className = "px-3 py-1.5 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300";
          });
        }

        excelResultSection.classList.remove('hidden');
      } catch (err) {
        alert('Could not parse Excel/CSV file: ' + err.message);
      }
    };
    reader.readAsArrayBuffer(file);
  }

  // Export handlers
  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    if (!activeSheetData) return;
    const csvContent = XLSX.utils.sheet_to_csv(activeSheetData);
    downloadFileBlob(csvContent, 'converted.csv', 'text/csv');
  });

  document.getElementById('exportXlsxBtn').addEventListener('click', () => {
    if (!currentWorkbook) return;
    XLSX.writeFile(currentWorkbook, 'converted.xlsx');
  });

  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    if (!activeSheetData) return;
    const jsonData = XLSX.utils.sheet_to_json(activeSheetData);
    downloadFileBlob(JSON.stringify(jsonData, null, 2), 'converted.json', 'application/json');
  });

  document.getElementById('exportHtmlBtn').addEventListener('click', () => {
    if (!activeSheetData) return;
    const htmlContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Converted Table</title><style>table{border-collapse:collapse;width:100%;font-family:sans-serif;}th,td{border:1px solid #ddd;padding:8px;}tr:nth-child(even){background:#f9f9f9;}</style></head><body>${XLSX.utils.sheet_to_html(activeSheetData)}</body></html>`;
    downloadFileBlob(htmlContent, 'converted-table.html', 'text/html');
  });

  // ==========================================
  // 2. WORD (.DOCX) ENGINE (Mammoth.js & jsPDF)
  // ==========================================
  const wordDropzone = document.getElementById('wordDropzone');
  const wordFileInput = document.getElementById('wordFileInput');
  const wordResultSection = document.getElementById('wordResultSection');
  const wordFileName = document.getElementById('wordFileName');
  const wordStats = document.getElementById('wordStats');
  const wordPreviewContainer = document.getElementById('wordPreviewContainer');

  let rawWordText = '';
  let wordHtml = '';

  wordFileInput.addEventListener('click', (e) => e.stopPropagation());
  wordDropzone.addEventListener('click', (e) => {
    if (e.target !== wordFileInput) wordFileInput.click();
  });
  wordFileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleWordFile(e.target.files[0]);
      wordFileInput.value = '';
    }
  });

  wordDropzone.addEventListener('dragover', (e) => { e.preventDefault(); wordDropzone.classList.add('border-brand-500'); });
  wordDropzone.addEventListener('dragleave', () => wordDropzone.classList.remove('border-brand-500'));
  wordDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    wordDropzone.classList.remove('border-brand-500');
    if (e.dataTransfer.files.length) handleWordFile(e.dataTransfer.files[0]);
  });

  function handleWordFile(file) {
    if (typeof mammoth === 'undefined') {
      return alert('Word conversion engine is still loading or blocked. Please check your internet connection and refresh.');
    }
    wordFileName.innerText = file.name;
    const reader = new FileReader();
    reader.onload = (e) => {
      const arrayBuffer = e.target.result;
      mammoth.convertToHtml({ arrayBuffer: arrayBuffer })
        .then(result => {
          wordHtml = result.value;
          wordPreviewContainer.innerHTML = wordHtml || '<p class="text-slate-400 italic">No text found in document.</p>';
          return mammoth.extractRawText({ arrayBuffer: arrayBuffer });
        })
        .then(textResult => {
          rawWordText = textResult.value;
          const wordCount = rawWordText.trim() ? rawWordText.trim().split(/\s+/).length : 0;
          wordStats.innerText = `${wordCount.toLocaleString()} words extracted`;
          wordResultSection.classList.remove('hidden');
        })
        .catch(err => alert('Failed to parse Word document: ' + err.message));
    };
    reader.readAsArrayBuffer(file);
  }

  document.getElementById('exportWordTxtBtn').addEventListener('click', () => {
    if (!rawWordText) return;
    downloadFileBlob(rawWordText, 'document-converted.txt', 'text/plain');
  });

  document.getElementById('exportWordHtmlBtn').addEventListener('click', () => {
    if (!wordHtml) return;
    const pageHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Converted Word Document</title><style>body{font-family:sans-serif;max-width:800px;margin:40px auto;line-height:1.6;padding:0 20px;}</style></head><body>${wordHtml}</body></html>`;
    downloadFileBlob(pageHtml, 'document-converted.html', 'text/html');
  });

  document.getElementById('exportWordPdfBtn').addEventListener('click', () => {
    if (!rawWordText) return;
    if (typeof window.jspdf === 'undefined' || !window.jspdf.jsPDF) {
      return alert('PDF engine is still loading. Please check your internet connection and refresh.');
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const splitText = doc.splitTextToSize(rawWordText, 180);
    
    let y = 15;
    splitText.forEach(line => {
      if (y > 280) {
        doc.addPage();
        y = 15;
      }
      doc.text(line, 15, y);
      y += 7;
    });

    doc.save('word-converted.pdf');
  });

  const directTextBtn = document.getElementById('directTextToPdfBtn');
  if (directTextBtn) {
    directTextBtn.addEventListener('click', () => {
      const text = document.getElementById('directTextDocInput').value.trim();
      if (!text) return alert('Please enter or paste some text first.');
      if (typeof window.jspdf === 'undefined' || !window.jspdf.jsPDF) {
        return alert('PDF engine is loading. Please check your internet connection.');
      }
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const splitText = doc.splitTextToSize(text, 180);
      let y = 15;
      splitText.forEach(line => {
        if (y > 280) { doc.addPage(); y = 15; }
        doc.text(line, 15, y);
        y += 7;
      });
      doc.save('converted-document.pdf');
    });
  }

  // ==========================================
  // 3. IMAGES TO PDF ENGINE (jsPDF)
  // ==========================================
  const imgpdfDropzone = document.getElementById('imgpdfDropzone');
  const imgpdfFileInput = document.getElementById('imgpdfFileInput');
  const imgpdfResultSection = document.getElementById('imgpdfResultSection');
  const imgpdfCount = document.getElementById('imgpdfCount');
  const imgpdfThumbnails = document.getElementById('imgpdfThumbnails');
  const generatePdfBtn = document.getElementById('generatePdfFromImgsBtn');

  let uploadedImages = []; // array of { name, dataUrl, width, height }

  imgpdfFileInput.addEventListener('click', (e) => e.stopPropagation());
  imgpdfDropzone.addEventListener('click', (e) => {
    if (e.target !== imgpdfFileInput) imgpdfFileInput.click();
  });
  imgpdfFileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleImagesForPdf(Array.from(e.target.files));
      imgpdfFileInput.value = '';
    }
  });

  imgpdfDropzone.addEventListener('dragover', (e) => { e.preventDefault(); imgpdfDropzone.classList.add('border-brand-500'); });
  imgpdfDropzone.addEventListener('dragleave', () => imgpdfDropzone.classList.remove('border-brand-500'));
  imgpdfDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    imgpdfDropzone.classList.remove('border-brand-500');
    if (e.dataTransfer.files.length) handleImagesForPdf(Array.from(e.dataTransfer.files));
  });

  function handleImagesForPdf(files) {
    const validFiles = files.filter(f => f.type.startsWith('image/'));
    if (!validFiles.length) return alert('Please select image files (PNG, JPG, WebP).');

    let loadedCount = 0;
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          // Normalize PNG/WebP/JPG via canvas to JPEG so jsPDF always renders cleanly
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);

          uploadedImages.push({
            name: file.name,
            dataUrl: jpegDataUrl,
            width: img.width,
            height: img.height
          });
          loadedCount++;
          if (loadedCount === validFiles.length) {
            renderImgThumbnails();
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderImgThumbnails() {
    imgpdfThumbnails.innerHTML = '';
    imgpdfCount.innerText = `${uploadedImages.length} image(s) ready to convert`;

    uploadedImages.forEach((imgObj, idx) => {
      const div = document.createElement('div');
      div.className = "relative group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 aspect-square flex items-center justify-center";
      div.innerHTML = `
        <img src="${imgObj.dataUrl}" class="max-h-full max-w-full object-cover">
        <span class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold">${idx + 1}</span>
        <button class="remove-img-btn absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity" data-idx="${idx}">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      `;
      imgpdfThumbnails.appendChild(div);
    });

    imgpdfThumbnails.querySelectorAll('.remove-img-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.idx);
        uploadedImages.splice(index, 1);
        if (uploadedImages.length === 0) {
          imgpdfResultSection.classList.add('hidden');
        } else {
          renderImgThumbnails();
        }
      });
    });

    imgpdfResultSection.classList.remove('hidden');
    safeCreateIcons();
  }

  generatePdfBtn.addEventListener('click', () => {
    if (!uploadedImages.length) return;
    if (typeof window.jspdf === 'undefined' || !window.jspdf.jsPDF) {
      return alert('PDF engine is still loading. Please check your internet connection and refresh.');
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    uploadedImages.forEach((imgObj, i) => {
      if (i > 0) doc.addPage();

      // Fit image into A4 page maintaining aspect ratio
      const margin = 10;
      const maxWidth = pageWidth - (margin * 2);
      const maxHeight = pageHeight - (margin * 2);

      let w = imgObj.width;
      let h = imgObj.height;
      const ratio = Math.min(maxWidth / w, maxHeight / h);
      const finalW = w * ratio;
      const finalH = h * ratio;

      const posX = margin + (maxWidth - finalW) / 2;
      const posY = margin + (maxHeight - finalH) / 2;

      doc.addImage(imgObj.dataUrl, 'JPEG', posX, posY, finalW, finalH);
    });

    doc.save('images-converted.pdf');
  });

  // Helper download function
  function downloadFileBlob(content, fileName, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName;
    a.click();
  }

  safeCreateIcons();
}

