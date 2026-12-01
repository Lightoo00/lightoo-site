// ---- Site configuration. Edit this file to add apps or change the donation entry. ----
// Each app's latest download comes straight from its GitHub "Releases" (latest release).
window.SITE = {
  github: 'https://github.com/Lightoo00',
  apps: [
    {
      id: 'videotool',
      repo: 'Lightoo00/VideoTool',
      icon: 'img/videotool.png',
      name: { ar: 'VideoTool', en: 'VideoTool' },
      desc: {
        ar: 'قص وضغط وتحويل وتحسين الفيديو والصوت مباشرة على هاتفك.',
        en: 'Trim, compress, convert and enhance video and audio right on your phone.'
      }
    }
    // To add another app, copy the block above, change id / repo / icon / texts.
    // Its release should contain files such as .apk or .exe.
  ],
  // Set to null to hide the donation section.
  donate: { title: 'Qi Card (كي كارد)', value: '5213 7209 9223 1279' }
};
