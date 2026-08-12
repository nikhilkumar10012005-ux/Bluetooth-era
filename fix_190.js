const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');
content = content.replace('if (typeof playerRef.current.playVideo === "function") if (playerRef.current && typeof playerRef.current.playVideo === "function") playerRef.current.playVideo();', 'if (playerRef.current && typeof playerRef.current.playVideo === "function") playerRef.current.playVideo();');
fs.writeFileSync('app/page.tsx', content);
