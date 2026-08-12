const fs = require('fs');
const file = 'app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const target = `  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const nextTrack = () => {
    if (playerRef.current) playerRef.current.nextVideo();
  };

  const prevTrack = () => {
    if (playerRef.current) playerRef.current.previousVideo();
  };`;

const replacement = `  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      if (typeof playerRef.current.pauseVideo === "function") playerRef.current.pauseVideo();
    } else {
      if (typeof playerRef.current.playVideo === "function") playerRef.current.playVideo();
    }
  };

  const nextTrack = () => {
    if (playerRef.current && typeof playerRef.current.nextVideo === "function") playerRef.current.nextVideo();
  };

  const prevTrack = () => {
    if (playerRef.current && typeof playerRef.current.previousVideo === "function") playerRef.current.previousVideo();
  };`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync(file, content);
  console.log("Patched successfully!");
} else {
  console.log("Target not found!");
}
