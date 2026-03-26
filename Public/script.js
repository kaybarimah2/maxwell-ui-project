// ── Particles ──
(function spawnParticles() {
  const container = document.getElementById('particles');
  const colors = ['#6339ff','#00d2ff','#a855f7','#00ff88'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      bottom: 0;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${8+Math.random()*12}s;
      animation-delay:${Math.random()*10}s;
      filter: blur(${size > 4 ? 1 : 0}px);
    `;
    container.appendChild(p);
  }
})();

const defaultConfig = {
  student_name: 'Maxwell',
  tagline: 'Innovating the future through technology',
  about_text: 'Passionate about building intelligent systems and solving real-world problems through engineering and innovation. Turning ideas into impact, one line of code at a time.',
  tiktok_url: 'https://www.tiktok.com/@doncyris_?_r=1&_t=ZS-950xMfQ1u7B',
  instagram_url: 'https://www.instagram.com/maxx.z_y?igsh=Z3Zhanl5YmxwanBv',
  linkedin_url: 'https://www.linkedin.com/in/maxwell-owusu-ansah-765ab1359?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  background_color: '#020818',
  surface_color: 'rgba(255,255,255,0.04)',
  text_color: '#f1f5f9',
  accent_color: '#6339ff',
  cyan_color: '#00d2ff',
  font_family: 'DM Sans',
  font_size: 14
};

window.elementSdk.init({
  defaultConfig,
  onConfigChange: async (config) => {
    const name = config.student_name || defaultConfig.student_name;
    const nameEl = document.getElementById('student-name');
    const initialsEl = document.getElementById('avatar-initials');
    if (nameEl) nameEl.textContent = name;
    if (initialsEl) initialsEl.textContent = name.charAt(0).toUpperCase();

    const tagEl = document.getElementById('tagline');
    if (tagEl) tagEl.textContent = config.tagline || defaultConfig.tagline;

    const aboutEl = document.getElementById('about-text');
    if (aboutEl) aboutEl.textContent = config.about_text || defaultConfig.about_text;

    const ttLink = document.getElementById('tiktok-link');
    if (ttLink && config.tiktok_url && config.tiktok_url !== '#') ttLink.href = config.tiktok_url;

    const igLink = document.getElementById('instagram-link');
    if (igLink && config.instagram_url && config.instagram_url !== '#') igLink.href = config.instagram_url;

    const liLink = document.getElementById('linkedin-link');
    if (liLink && config.linkedin_url && config.linkedin_url !== '#') liLink.href = config.linkedin_url;

    // Colors
    document.body.style.background = config.background_color || defaultConfig.background_color;
    document.querySelector('.page-wrapper').style.background = 'transparent';

    const cards = document.querySelectorAll('.social-card');
    cards.forEach(c => c.style.background = config.surface_color || defaultConfig.surface_color);

    const aboutCard = document.querySelector('.about-card');
    if (aboutCard) aboutCard.style.background = config.surface_color || defaultConfig.surface_color;

    // Font
    const ff = config.font_family || defaultConfig.font_family;
    const fs = config.font_size || defaultConfig.font_size;
    document.body.style.fontFamily = `'${ff}', 'DM Sans', sans-serif`;
    if (aboutEl) aboutEl.style.fontSize = `${fs}px`;
    if (tagEl) tagEl.style.fontSize = `${fs}px`;
  },
  mapToCapabilities: (config) => ({
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (v) => { config.background_color = v; window.elementSdk.setConfig({ background_color: v }); }
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (v) => { config.surface_color = v; window.elementSdk.setConfig({ surface_color: v }); }
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (v) => { config.text_color = v; window.elementSdk.setConfig({ text_color: v }); }
      },
      {
        get: () => config.accent_color || defaultConfig.accent_color,
        set: (v) => { config.accent_color = v; window.elementSdk.setConfig({ accent_color: v }); }
      },
      {
        get: () => config.cyan_color || defaultConfig.cyan_color,
        set: (v) => { config.cyan_color = v; window.elementSdk.setConfig({ cyan_color: v }); }
      }
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || defaultConfig.font_family,
      set: (v) => { config.font_family = v; window.elementSdk.setConfig({ font_family: v }); }
    },
    fontSizeable: {
      get: () => config.font_size || defaultConfig.font_size,
      set: (v) => { config.font_size = v; window.elementSdk.setConfig({ font_size: v }); }
    }
  }),
  mapToEditPanelValues: (config) => new Map([
    ['student_name', config.student_name || defaultConfig.student_name],
    ['tagline', config.tagline || defaultConfig.tagline],
    ['about_text', config.about_text || defaultConfig.about_text],
    ['tiktok_url', config.tiktok_url || defaultConfig.tiktok_url],
    ['instagram_url', config.instagram_url || defaultConfig.instagram_url],
    ['linkedin_url', config.linkedin_url || defaultConfig.linkedin_url]
  ])
});