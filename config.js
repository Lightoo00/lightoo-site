// ---- Site configuration ------------------------------------------------------------
// The site reads ALL public repositories of `owner` from GitHub automatically.
// A repository appears as an app once it has a published Release (with .apk / .exe / ...).
window.SITE = {
  owner: 'Lightoo00',
  github: 'https://github.com/Lightoo00',

  // Repositories that are NOT apps (never shown). Case-insensitive. Forks/archived are skipped automatically.
  exclude: ['lightoo-site', 'Lightoo00', 'Lightoo00.github.io'],

  // Look: 'ocean' (dark teal), 'light', or 'sunset' (dark warm). Visitors can switch with the button in the header.
  theme: 'ocean',
  themes: ['ocean', 'light', 'sunset'],

  // false = repos without any Release are hidden. true = show them too.
  showWithoutRelease: false,

  // Optional per-app customization, keyed by REPOSITORY NAME.
  //  - icon: local image path (otherwise the site uses `icon.png` from the repo root, then a colored letter tile)
  //  - name / desc: { ar, en } texts (otherwise the repo name and GitHub description are used)
  overrides: {
    VideoTool: {
      icon: 'img/videotool.png',
      name: { ar: 'VideoTool', en: 'VideoTool' },
      desc: {
        ar: 'قص وضغط وتحويل وتحسين الفيديو والصوت مباشرة على هاتفك.',
        en: 'Trim, compress, convert and enhance video and audio right on your phone.'
      }
    }
  },

  // Set to null to hide the donation section.
  donate: { title: 'Qi Card (كي كارد)', value: '5213 7209 9223 1279' }
};
