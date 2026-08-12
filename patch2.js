const fs = require('fs');
const file = 'app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const HARDCODED_SONGS = [
  "Amplifier - Imran Khan",
  "Brown Rang - Yo Yo Honey Singh",
  "Blue Eyes - Yo Yo Honey Singh",
  "Desi Kalakaar - Yo Yo Honey Singh",
  "Lungi Dance - Yo Yo Honey Singh",
  "High Heels - Jaz Dhami",
  "Dope Shope - Yo Yo Honey Singh",
  "Abhi Toh Party Shuru Hui Hai - Badshah",
  "Saturday Saturday - Badshah",
  "Kar Gayi Chull - Badshah",
  "Proper Patola - Diljit Dosanjh",
  "Kala Chashma - Badshah",
  "Baby Doll - Meet Bros",
  "Sunny Sunny - Yo Yo Honey Singh",
  "Char Botal Vodka - Yo Yo Honey Singh",
  "Angreji Beat - Gippy Grewal",
  "Tum Hi Ho - Arijit Singh",
  "Kabira - Arijit Singh",
  "Channa Mereya - Arijit Singh",
  "Balam Pichkari - Vishal Dadlani"
];

const songsArrCode = "const HARDCODED_SONGS = " + JSON.stringify(HARDCODED_SONGS, null, 2) + ";\n\nexport default function Page() {";
content = content.replace("export default function Page() {", songsArrCode);

const oldSongsButton = `<div className="relative">
              <button 
                onClick={() => setShowPlaylistMenu(!showPlaylistMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 hover:bg-white/20 rounded-full text-[10px] md:text-xs text-white transition-colors border border-white/10 backdrop-blur-md shadow-lg"
              >
                <ListMusic size={14} />
                <span>Songs</span>
              </button>
              <AnimatePresence>
                {showPlaylistMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-48 md:w-56 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl flex flex-col gap-1 max-h-64 overflow-y-auto z-50"
                  >
                    <h3 className="text-white/80 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 px-1">Playlist Songs</h3>
                    {playlistTracks.map((trackId, i) => (
                      <div 
                        key={i}
                        onClick={() => {
                          if (playerRef.current?.playVideoAt) {
                            playerRef.current.playVideoAt(i);
                            setIsPlaying(true);
                          }
                        }}
                        className="text-white/60 hover:text-white hover:bg-white/10 p-2 rounded-lg cursor-pointer text-[10px] md:text-xs flex items-center gap-2 transition-colors"
                      >
                        <Music size={12} />
                        Song {i + 1}
                      </div>
                    ))}
                    {playlistTracks.length === 0 && (
                      <div className="text-white/40 text-[10px] text-center italic py-4">Loading songs...</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>`;

content = content.replace(oldSongsButton, "");

const fixedMusicPlayerStart = `<div className="absolute bottom-6 md:bottom-12 w-full max-w-4xl px-4 z-40 left-1/2 -translate-x-1/2">
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.15)] rounded-3xl p-4 md:p-6 flex flex-col gap-4 w-full">`;

const fixedMusicPlayerWithButton = `<div className="absolute bottom-6 md:bottom-12 w-full max-w-4xl px-4 z-40 left-1/2 -translate-x-1/2 flex flex-col gap-3">
          
          {/* Playlist Button (Top Left of player) */}
          <div className="relative self-start">
             <button 
                onClick={() => setShowPlaylistMenu(!showPlaylistMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-black/80 hover:bg-black backdrop-blur-xl rounded-full text-xs md:text-sm text-white transition-colors border border-[#FF0000]/40 shadow-[0_0_15px_rgba(255,0,0,0.2)]"
              >
                <ListMusic size={16} className="text-[#FF4A3D]" />
                <span className="font-bold tracking-wider uppercase text-[10px] md:text-xs text-white/90">View Playlist</span>
              </button>

              <AnimatePresence>
                {showPlaylistMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute bottom-full mb-3 left-0 w-[85vw] md:w-80 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl flex flex-col gap-1 max-h-72 overflow-y-auto z-50 styled-scrollbar"
                  >
                    <div className="sticky top-0 bg-black/95 py-2 px-3 z-10 border-b border-white/10 mb-2 rounded-t-xl flex justify-between items-center">
                      <h3 className="text-white/80 text-[10px] md:text-xs font-bold uppercase tracking-wider">All Songs ({playlistTracks.length})</h3>
                      <button onClick={() => setShowPlaylistMenu(false)} className="text-white/50 hover:text-white transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                    {playlistTracks.map((trackId, i) => (
                      <div 
                        key={i}
                        onClick={() => {
                          if (playerRef.current?.playVideoAt) {
                            playerRef.current.playVideoAt(i);
                            setIsPlaying(true);
                          }
                        }}
                        className="text-white/70 hover:text-white hover:bg-[#FF0000]/20 p-3 rounded-xl cursor-pointer text-xs md:text-sm flex items-center gap-3 transition-colors border border-transparent hover:border-[#FF0000]/30"
                      >
                        <Music size={14} className="text-[#FF4A3D]/70 flex-shrink-0" />
                        <span className="truncate">{HARDCODED_SONGS[i] || \`Desi Hit Track \${i + 1}\`}</span>
                      </div>
                    ))}
                    {playlistTracks.length === 0 && (
                      <div className="text-white/40 text-xs text-center italic py-4">Loading songs...</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
           </div>

          <div className="bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.15)] rounded-3xl p-4 md:p-6 flex flex-col gap-4 w-full">`;

content = content.replace(fixedMusicPlayerStart, fixedMusicPlayerWithButton);

const imgOld = `https://images.unsplash.com/photo-1517231422787-8e68407cd294?q=80&w=600&auto=format&fit=crop`;
const imgNew = `https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop`;

content = content.replace(imgOld, imgNew);

fs.writeFileSync(file, content);
console.log("patched!");
