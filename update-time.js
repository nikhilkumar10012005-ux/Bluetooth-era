const fs = require('fs');
const file = 'app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add Users icon
content = content.replace('PlayCircle\n} from "lucide-react";', 'PlayCircle, Users\n} from "lucide-react";');

// Add states
const stateInjection = `  const [playlistTracks, setPlaylistTracks] = useState<string[]>([]);
  const [indiaTime, setIndiaTime] = useState("");
  const [viewerCount, setViewerCount] = useState(142);

  // Time & Viewer Count Effect
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).toLowerCase();
      setIndiaTime(timeString);
    };
    
    updateTime();
    const timeInterval = setInterval(updateTime, 60000); // update every minute

    // Randomize viewers slightly
    const viewerInterval = setInterval(() => {
      setViewerCount(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(10, prev + change);
      });
    }, 5000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(viewerInterval);
    };
  }, []);`;

content = content.replace('  const [playlistTracks, setPlaylistTracks] = useState<string[]>([]);', stateInjection);

// Replace 3:17 am
const timeTarget = `<div className="text-white/90 drop-shadow-md">3:17 am</div>`;
const timeReplacement = `<div className="flex flex-col gap-1">
            <div className="text-white/90 drop-shadow-md flex items-center gap-1.5">
              <span>{indiaTime || "..."}</span>
              <span className="text-[10px] text-white/50 border border-white/20 px-1 rounded-sm bg-black/20">IST</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-[#FF0000]/20 px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(255,0,0,0.1)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000] animate-pulse shadow-[0_0_5px_#FF0000]"></span>
              <Users size={10} className="text-[#FF4A3D]" />
              <span className="text-[10px] text-white/80 font-bold">{viewerCount} watching</span>
            </div>
          </div>`;

content = content.replace(timeTarget, timeReplacement);

fs.writeFileSync(file, content);
console.log("updated");
