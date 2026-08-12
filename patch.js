const fs = require('fs');
const file = 'app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const target1 = `<button className="text-white hover:scale-110 transition-transform drop-shadow-lg">\n            <PlayCircle size={28} />\n          </button>`;
const replacement1 = `<div className="flex items-center gap-3 relative z-50">
            <div className="relative">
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
            </div>

            <button className="group relative flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 bg-[#FF0000]/90 hover:bg-[#FF0000] rounded-full text-[10px] md:text-xs text-white transition-colors font-bold tracking-wide shadow-[0_0_10px_rgba(255,0,0,0.3)]">
              <span>Pricing</span>
              
              <div className="absolute right-0 top-full mt-2 w-56 p-3 md:p-4 bg-black/90 backdrop-blur-xl border border-[#FF0000]/30 rounded-xl shadow-[0_0_15px_rgba(255,0,0,0.2)] opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity flex flex-col gap-1 text-left z-50">
                <p className="text-[#FF4A3D] text-xs md:text-sm font-bold">1 Month Plan: ₹59</p>
                <p className="text-white/70 text-[10px] md:text-xs leading-tight font-normal">Start adding your playlist or add song in the playlist.</p>
              </div>
            </button>
          </div>`;

const target2 = `<div className="flex items-center gap-3 mt-2">
                     <button onClick={() => setShowPlaylistMenu(!showPlaylistMenu)} className="flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-[10px] md:text-xs text-white transition-colors border border-white/10">
                       <ListPlus size={14} />
                       <span>{showPlaylistMenu ? 'Hide Playlist' : 'Show Playlist'}</span>
                     </button>
                     <button className="flex items-center gap-1.5 px-3 py-1 bg-[#FF0000]/90 hover:bg-[#FF0000] rounded-full text-[10px] md:text-xs text-white transition-colors font-bold tracking-wide shadow-[0_0_10px_rgba(255,0,0,0.3)]">
                       <Bell size={14} fill="currentColor" />
                       <span>Subscribe</span>
                     </button>
                   </div>`;
const replacement2 = `<div className="flex items-center gap-3 mt-2">
                     {/* Buttons moved to top nav */}
                   </div>`;

if (!content.includes(target1)) {
  console.log("target1 not found!");
  process.exit(1);
}
if (!content.includes(target2)) {
  console.log("target2 not found!");
  process.exit(1);
}

content = content.replace(target1, replacement1);
content = content.replace(target2, replacement2);
fs.writeFileSync(file, content);
console.log("Patched successfully");
