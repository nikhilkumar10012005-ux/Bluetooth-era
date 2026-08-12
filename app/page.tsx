"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Pause, SkipForward, SkipBack, Volume2, ListMusic, ListPlus, Bell, 
  Smartphone, Bluetooth, Cable, Usb, Headphones, MessageCircle,
  Battery, Wifi, Folder, Image as ImageIcon, Music, Heart, ThumbsUp, Check, X, Minus, PlayCircle, Users
} from "lucide-react";
import Image from "next/image";

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

const PLAYLISTS = [
  { id: "PLX_rhd9gsJXeJS2JWZwqstGAM-_S8efpA", name: "My Music" },
  { id: "RDvgKdf8ktVtU", name: "Honey Singh Mix" }
];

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

export default function Page() {
  const [bassBoost, setBassBoost] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePlaylist, setActivePlaylist] = useState(PLAYLISTS[0].id);
  const [currentVideoTitle, setCurrentVideoTitle] = useState("Loading...");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentVideoId, setCurrentVideoId] = useState("");
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const [playlistTracks, setPlaylistTracks] = useState<string[]>([]);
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
  }, []);

  const playerRef = useRef<any>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  function startProgressInterval() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        const time = playerRef.current.getCurrentTime();
        setCurrentTime(time);
        const dur = playerRef.current.getDuration();
        if (dur > 0) {
          setProgress((time / dur) * 100);
        }
      }
    }, 1000);
  }

  function stopProgressInterval() {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName("script")[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("youtube-player", {
        height: "0",
        width: "0",
        playerVars: {
          listType: "playlist",
          list: PLAYLISTS[0].id,
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
        },
        events: {
          onReady: (event: any) => {
            setPlayerReady(true);
            setDuration(event.target.getDuration());
            
            const videoData = event.target.getVideoData();
            if (videoData) {
              if (videoData.title) setCurrentVideoTitle(videoData.title);
              if (videoData.video_id) setCurrentVideoId(videoData.video_id);
                if (event.target.getPlaylist) setPlaylistTracks(event.target.getPlaylist() || []);
            } else {
              setCurrentVideoTitle("Brown Rang");
            }
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setDuration(event.target.getDuration());
              const videoData = event.target.getVideoData();
              if (videoData) {
                if (videoData.title) setCurrentVideoTitle(videoData.title);
                if (videoData.video_id) setCurrentVideoId(videoData.video_id);
                if (event.target.getPlaylist) setPlaylistTracks(event.target.getPlaylist() || []);
              }
              startProgressInterval();
            } else {
              setIsPlaying(false);
              stopProgressInterval();
            }
          },
        },
      });
    };

    return () => {
      stopProgressInterval();
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        setBassBoost((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      if (typeof playerRef.current.pauseVideo === "function") playerRef.current.pauseVideo();
    } else {
      if (playerRef.current && typeof playerRef.current.playVideo === "function") playerRef.current.playVideo();
    }
  };

  const nextTrack = () => {
    if (playerRef.current && typeof playerRef.current.nextVideo === "function") playerRef.current.nextVideo();
  };

  const prevTrack = () => {
    if (playerRef.current && typeof playerRef.current.previousVideo === "function") playerRef.current.previousVideo();
  };

  const formatTime = (seconds: number) => {
    if (!seconds) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const scrollToPlayer = () => {
    if (!playerRef.current || !isPlaying) togglePlay();
  };

  useEffect(() => {
    if (playerReady && playerRef.current && playerRef.current.loadPlaylist) {
      playerRef.current.loadPlaylist({
        list: activePlaylist,
        listType: 'playlist',
      });
      setTimeout(() => {
        setIsPlaying(true);
        if (playerRef.current && typeof playerRef.current.playVideo === "function") playerRef.current.playVideo();
      }, 500);
    }
  }, [activePlaylist, playerReady]);

  const handleSeek = (e: React.MouseEvent<any>) => {
    if (!playerRef.current || duration === 0) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - bounds.left) / bounds.width));
    const seekTime = percent * duration;
    playerRef.current.seekTo(seekTime, true);
    setProgress(percent * 100);
    setCurrentTime(seekTime);
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${bassBoost ? 'bass-boost-active scale-[1.01]' : ''}`}>
      <div id="youtube-player" className="hidden"></div>
      
      {/* HERO SECTION (Reference Image Style) */}
      <section className="relative min-h-[100svh] w-full flex flex-col items-center overflow-hidden pb-[250px]">
        {/* Complex Gradient Background */}
        <div className="absolute inset-0 bg-[#0B1536] -z-20"></div>
        
        {/* Red smoke glow at the bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[70vh] bg-gradient-to-t from-[#B8201A] via-[#B8201A]/60 to-transparent -z-10 mix-blend-screen opacity-90"></div>
        
        {/* Radial red glow for center smoke */}
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[120vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,rgba(255,50,30,0.4)_0%,transparent_70%)] -z-10 blur-[80px]"></div>

        {/* Top Navigation */}
        <div className="w-full flex justify-between items-start px-6 pt-6 md:px-12 md:pt-8 absolute top-0 z-50 font-sans text-sm font-medium tracking-wide">
          <div className="flex flex-col gap-1">
            <div className="text-white/90 drop-shadow-md flex items-center gap-1.5">
              <span>{indiaTime || "..."}</span>
              <span className="text-[10px] text-white/50 border border-white/20 px-1 rounded-sm bg-black/20">IST</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-[#FF0000]/20 px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(255,0,0,0.1)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000] animate-pulse shadow-[0_0_5px_#FF0000]"></span>
              <Users size={10} className="text-[#FF4A3D]" />
              <span className="text-[10px] text-white/80 font-bold">{viewerCount} watching</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md border border-white/10 p-1 rounded-full text-white/80 shadow-lg">
            {PLAYLISTS.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => setActivePlaylist(playlist.id)}
                className={`px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-sm transition-all flex items-center ${activePlaylist === playlist.id ? 'bg-white/20 text-white font-bold shadow-md' : 'text-white/50 hover:text-white/80 hover:bg-white/5'}`}
              >
                {activePlaylist === playlist.id && <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80] mr-2"></span>}
                {playlist.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 relative z-50">
            

            <button className="group relative flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 bg-[#FF0000]/90 hover:bg-[#FF0000] rounded-full text-[10px] md:text-xs text-white transition-colors font-bold tracking-wide shadow-[0_0_10px_rgba(255,0,0,0.3)]">
              <span>Pricing</span>
              
              <div className="absolute right-0 top-full mt-2 w-56 p-3 md:p-4 bg-black/90 backdrop-blur-xl border border-[#FF0000]/30 rounded-xl shadow-[0_0_15px_rgba(255,0,0,0.2)] opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity flex flex-col gap-1 text-left z-50">
                <p className="text-[#FF4A3D] text-xs md:text-sm font-bold">1 Month Plan: ₹59</p>
                <p className="text-white/70 text-[10px] md:text-xs leading-tight font-normal">Start adding your playlist or add song in the playlist.</p>
              </div>
            </button>
          </div>
        </div>

        {/* Floating Pills (Left) */}
        <div className="absolute top-[25%] left-4 md:left-12 z-20 hidden md:block">
          <div className="bg-[#122A4F]/60 backdrop-blur-md border border-white/10 rounded-[2rem] p-4 flex items-center gap-4 shadow-xl">
            <Bluetooth size={24} className="text-white/90" />
            <div className="flex flex-col">
              <span className="text-white font-medium text-sm">Bluetooth Transfer</span>
              <span className="text-white/60 text-xs">Sending 87%</span>
            </div>
          </div>
        </div>

        {/* Floating Pills (Right) */}
        <div className="absolute top-[20%] right-4 md:right-12 z-20 flex-col gap-3 items-end hidden md:flex">
          {[
            { icon: <Battery size={16}/>, text: "Battery 12%" },
            { icon: <Wifi size={16}/>, text: "Network EDGE" },
            { icon: <Usb size={16}/>, text: "Memory 2.1 GB Free" },
            { icon: <Music size={16}/>, text: "Songs 999+" },
          ].map((pill, i) => (
            <div key={i} className="bg-[#0B1536]/80 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5 flex items-center gap-3 shadow-lg hover:bg-[#122A4F] transition-colors cursor-default">
              <span className="text-white/70">{pill.icon}</span>
              <span className="text-white/90 text-sm font-medium">{pill.text}</span>
            </div>
          ))}
        </div>

        {/* Main Typography */}
        <div className="z-20 flex flex-col items-center mt-[120px] md:mt-[140px] lg:mt-[8vh] text-center px-4">
          <h1 
            className="text-[clamp(4rem,15vw,12rem)] leading-[0.85] text-[#F2F0E6] uppercase mb-4 drop-shadow-2xl"
            style={{ fontFamily: "var(--font-anton)", textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}
          >
            BLUETOOTH<br/>ERA
          </h1>
          <p className="text-white text-xs md:text-lg tracking-[0.2em] md:tracking-[0.3em] font-medium mb-4 drop-shadow-lg uppercase">
            THE SOUNDTRACK OF OUR YOUTH
          </p>
          <p className="text-[#FF4A3D] text-xs md:text-base font-semibold tracking-wider mb-2 drop-shadow-md">
            JAB HAR PHONE MEIN HONEY SINGH THA,<br className="md:hidden"/> AUR HAR PARTY KA VOLUME FULL THA.
          </p>
          <p className="text-white/90 font-bold tracking-[0.2em] text-xs md:text-sm drop-shadow-md">
            EST. 2011
          </p>
        </div>

        {/* Center Graphic Title (Simulating the 90s ke baad text near bottom) */}
        <div className="absolute bottom-[40%] lg:bottom-[28%] z-20 text-center w-full px-4 drop-shadow-xl hidden md:block">
          <p className="text-white tracking-[0.3em] text-sm lg:text-lg font-medium drop-shadow-md">
            90s KE BAAD, 2010s HUMARA THA.
          </p>
          <p className="text-white tracking-[0.3em] text-sm lg:text-lg font-medium drop-shadow-md">
            YO YO HONEY SINGH ERA.
          </p>
        </div>
        
        {/* Sticky Notes */}
        <div className="absolute top-[50%] md:top-[60%] lg:top-[50%] -translate-y-1/2 left-[2%] md:left-[5%] z-30 hidden md:block">
          <div className="bg-[#D1C39E] w-40 h-40 md:w-48 md:h-48 p-4 md:p-6 shadow-2xl rotate-[-6deg] hover:rotate-0 transition-transform duration-300" style={{ boxShadow: "2px 4px 15px rgba(0,0,0,0.4)"}}>
            <p className="text-[#333] text-lg md:text-xl leading-relaxed whitespace-pre-line" style={{ fontFamily: "var(--font-caveat)"}}>
              College{'\n'}Nights,{'\n'}Loud Music,{'\n'}No Tension!
            </p>
            <div className="mt-2 md:mt-4 text-[#333]">:)</div>
          </div>
        </div>

        <div className="absolute top-[50%] md:top-[60%] lg:top-[50%] -translate-y-1/2 right-[2%] md:right-[5%] z-30 hidden md:block">
          <div className="bg-[#BFA885] w-40 h-40 md:w-48 md:h-48 p-4 md:p-6 shadow-2xl rotate-[8deg] hover:rotate-0 transition-transform duration-300" style={{ boxShadow: "2px 4px 15px rgba(0,0,0,0.4)"}}>
            <p className="text-[#222] text-2xl md:text-3xl leading-snug whitespace-pre-line uppercase" style={{ fontFamily: "var(--font-caveat)"}}>
              BASS{'\n'}THODA{'\n'}AUR{'\n'}BADHA!
            </p>
          </div>
        </div>

        {/* Fixed Music Player (Like Reference) */}
        <div className="fixed bottom-6 md:bottom-12 w-full max-w-4xl px-4 z-40 left-1/2 -translate-x-1/2 flex flex-col gap-3">
          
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
                        <span className="truncate">{HARDCODED_SONGS[i] || `Desi Hit Track ${i + 1}`}</span>
                      </div>
                    ))}
                    {playlistTracks.length === 0 && (
                      <div className="text-white/40 text-xs text-center italic py-4">Loading songs...</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
           </div>

          <div className="bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.15)] rounded-3xl p-4 md:p-6 flex flex-col gap-4 w-full">
            
            {/* Top Row: Info & Controls */}
            <div className="flex items-center justify-between gap-4 w-full">
              
              {/* Cover Art & Track Info */}
              <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                <div className="w-14 h-14 md:w-20 md:h-20 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0 relative shadow-lg">
                  <Image src={currentVideoId ? `https://img.youtube.com/vi/${currentVideoId}/hqdefault.jpg` : "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=200&auto=format&fit=crop"} alt="Album Art" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="text-[#FF4A3D] text-[10px] md:text-xs font-bold tracking-widest flex items-center gap-1 mb-1">
                    {isPlaying && (
                      <div className="flex items-end gap-[2px] h-2 md:h-3">
                        <div className="w-[2px] md:w-[3px] bg-[#FF4A3D] animate-[equalizer_0.8s_infinite] origin-bottom"></div>
                        <div className="w-[2px] md:w-[3px] bg-[#FF4A3D] animate-[equalizer_0.6s_infinite_0.2s] origin-bottom"></div>
                        <div className="w-[2px] md:w-[3px] bg-[#FF4A3D] animate-[equalizer_0.9s_infinite_0.4s] origin-bottom"></div>
                      </div>
                    )}
                    NOW PLAYING
                  </div>
                  <a 
                    href={currentVideoId ? `https://music.youtube.com/watch?v=${currentVideoId}` : "https://music.youtube.com"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white font-bold text-sm md:text-xl truncate hover:underline cursor-pointer"
                  >
                    {currentVideoTitle}
                  </a>
                  <p className="text-white/60 text-[10px] md:text-sm truncate">Yo Yo Honey Singh<br className="hidden md:block"/>2012</p>
                   <div className="flex items-center gap-3 mt-2">
                     {/* Buttons moved to top nav */}
                   </div>
                </div>
              </div>

              {/* Heart (Mobile Hidden) */}
              <button className="text-[#FF4A3D] hover:scale-110 transition-transform hidden md:block">
                <Heart fill="currentColor" size={24} />
              </button>

              {/* Playback Controls */}
              <div className="flex items-center gap-4 md:gap-6 justify-center flex-none shrink-0">
                <button onClick={prevTrack} className="text-white hover:text-[#FF4A3D] transition-colors drop-shadow-md">
                  <SkipBack size={20} fill="currentColor"/>
                </button>
                <button 
                  onClick={togglePlay} 
                  className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </button>
                <button onClick={nextTrack} className="text-white hover:text-[#FF4A3D] transition-colors drop-shadow-md">
                  <SkipForward size={20} fill="currentColor"/>
                </button>
              </div>

              {/* YouTube Branding & Volume */}
              <div className="flex-1 flex justify-end items-center gap-4 hidden md:flex min-w-0">
                <a 
                  href="https://music.youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:scale-105 transition-transform group"
                >
                  <div className="bg-[#FF0000] w-10 h-10 rounded-full text-white flex items-center justify-center border border-white/20 shadow-[0_0_15px_rgba(255,0,0,0.3)] group-hover:shadow-[0_0_25px_rgba(255,0,0,0.6)] transition-shadow">
                    <Play size={18} fill="currentColor" className="ml-1"/>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#FF4A3D] font-bold tracking-wider">PLAYING ON</span>
                    <span className="text-sm text-white font-bold">YouTube Music</span>
                  </div>
                </a>
              </div>

            </div>

            {/* Bottom Row: Progress Bar & Volume Slider */}
            <div className="flex items-center gap-3 md:gap-4 w-full px-1 md:px-2">
              <span className="text-[10px] md:text-xs text-white/50 w-6 md:w-8 text-right">{formatTime(currentTime)}</span>
              
              <div 
                className="flex-1 h-2 md:h-2.5 bg-white/20 rounded-full relative cursor-pointer group"
                onClick={handleSeek}
              >
                <div 
                  className="absolute top-0 left-0 h-full bg-[#FF0000] rounded-full pointer-events-none"
                  style={{ width: `${progress}%` }}
                ></div>
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 bg-[#FF0000] rounded-full shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white pointer-events-none transition-all duration-100 group-hover:scale-125"
                  style={{ left: `calc(${progress}% - 8px)` }}
                ></div>
              </div>

              <span className="text-[10px] md:text-xs text-white/50 w-6 md:w-8">{formatTime(duration)}</span>

              <div className="hidden md:flex items-center gap-2 w-32 ml-4">
                <Volume2 size={18} className="text-white/70" />
                <div className="flex-1 h-1.5 bg-white/20 rounded-full relative cursor-pointer">
                  <div className="absolute top-0 left-0 h-full bg-[#FF0000] rounded-full w-[80%]"></div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-[80%] -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-3 md:mt-4 text-center">
            <p className="text-white/50 text-[8px] md:text-[10px] tracking-[0.1em] md:tracking-[0.2em] uppercase">
              Some songs don&apos;t get old, we just get older. <span className="text-[#FF0000]">♥</span>
            </p>
          </div>
        </div>
      </section>

      {/* MEMORY OBJECTS SECTION (Added images) */}
      <section className="py-24 relative z-10 bg-[#09090B]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" style={{fontFamily: "var(--font-anton)", letterSpacing: "2px"}}>REMEMBER THESE?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "OLD ANDROID PHONE", label: "BATTERY 9%", msg: "Still enough for one more song.", img: "https://images.unsplash.com/photo-1525598912003-663126343e1f?q=80&w=600&auto=format&fit=crop" },
              { title: "BLUETOOTH", label: "VISIBLE TO ALL", msg: "Sending song... 87%", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&auto=format&fit=crop" },
              { title: "AUX CABLE", label: "THE REAL CONNECTOR", msg: "Without this, the party wasn't starting.", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop" },
              { title: "USB DRIVE", label: "SONGS FINAL FINAL 2", msg: "4GB full of memories.", img: "https://images.unsplash.com/photo-1618410320928-25228d811631?q=80&w=600&auto=format&fit=crop" },
              { title: "HEADPHONES", label: "DO NOT DISTURB", msg: "Currently somewhere between 2012 and 2014.", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop" },
              { title: "OLD FACEBOOK", label: "NEW NOTIFICATION", msg: "Someone liked your status.", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop" },
            ].map((obj, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-[#111116] border border-white/10 rounded-2xl overflow-hidden group transition-all duration-300 hover:border-white/30 hover:shadow-[0_10px_40px_rgba(255,255,255,0.05)]"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={obj.img} 
                    alt={obj.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="inline-block px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[10px] text-white/80 font-mono tracking-widest border border-white/10">
                      {obj.label}
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 tracking-wide text-white">{obj.title}</h3>
                  <p className="text-[var(--color-grey-muted)] font-mono text-sm group-hover:text-white/90 transition-colors">
                    {obj.msg}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#09090B] border-t border-white/10 py-12 text-center text-sm text-white/40">
        <div className="mb-4 font-bold tracking-widest text-white/60" style={{fontFamily: "var(--font-anton)"}}>BLUETOOTH ERA</div>
        <p className="text-xs max-w-md mx-auto px-4 opacity-50 font-mono">
          Music is provided through YouTube. All music rights belong to their respective copyright holders.<br/>
          An unofficial nostalgia experience.
        </p>
      </footer>

    </div>
  );
}
