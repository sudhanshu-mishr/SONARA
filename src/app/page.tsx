"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AudioLines, Heart, Pause, Play, Repeat2, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import ScrollMorphHero from "@/components/ui/scroll-morph-hero";

type Track = { id: string; title: string; artist: string; album: string; src: string; cover: string };
const tracks: Track[] = [
  {id:"1",title:"Just Give Me a Reason",artist:"P!nk feat. Nate Ruess",album:"The Truth About Love",src:"",cover:"linear-gradient(135deg,#e9a6a4,#a94b65 55%,#321d35)"},
  {id:"2",title:"Sweet Child O' Mine",artist:"Guns N' Roses",album:"Appetite for Destruction",src:"",cover:"linear-gradient(135deg,#f1c56a,#a64037 55%,#24151d)"},
  {id:"3",title:"Paradise City",artist:"Guns N' Roses",album:"Appetite for Destruction",src:"",cover:"linear-gradient(135deg,#f8b45e,#b64e35 52%,#291b32)"},
  {id:"4",title:"Gone, Gone, Gone",artist:"Phillip Phillips",album:"The World from the Side of the Moon",src:"",cover:"linear-gradient(135deg,#e7c58a,#b66e4b 55%,#263b40)"},
  {id:"5",title:"Hey Jude",artist:"The Beatles",album:"Hey Jude",src:"",cover:"linear-gradient(135deg,#e7d6a4,#a9a77c 55%,#35413d)"},
  {id:"6",title:"Here Comes the Sun",artist:"The Beatles",album:"Abbey Road",src:"",cover:"linear-gradient(135deg,#ffe58a,#e9a44c 52%,#5d5c38)"},
  {id:"7",title:"What About Us",artist:"P!nk",album:"Beautiful Trauma",src:"",cover:"linear-gradient(135deg,#e6a2ad,#a65e78 52%,#29233e)"},
  {id:"8",title:"Try",artist:"P!nk",album:"The Truth About Love",src:"",cover:"linear-gradient(135deg,#e99a79,#c34f47 52%,#40213a)"},
  {id:"9",title:"My Way",artist:"Frank Sinatra",album:"My Way",src:"",cover:"linear-gradient(135deg,#c8b99c,#6e6c70 52%,#171b27)"},
  {id:"10",title:"I Want It That Way",artist:"Backstreet Boys",album:"Millennium",src:"",cover:"linear-gradient(135deg,#b7c9dc,#687eaa 52%,#20263e)"},
  {id:"11",title:"Everybody (Backstreet's Back)",artist:"Backstreet Boys",album:"Backstreet's Back",src:"",cover:"linear-gradient(135deg,#b4a0d5,#70578e 52%,#211b36)"},
  {id:"12",title:"Yesterday",artist:"The Beatles",album:"Help!",src:"",cover:"linear-gradient(135deg,#c6c6b9,#777c78 52%,#282d30)"},
  {id:"13",title:"Blowin' in the Wind",artist:"Bob Dylan",album:"The Freewheelin' Bob Dylan",src:"",cover:"linear-gradient(135deg,#c5d0d0,#788b8d 52%,#303a42)"},
  {id:"14",title:"Subterranean Homesick Blues",artist:"Bob Dylan",album:"Bringing It All Back Home",src:"",cover:"linear-gradient(135deg,#d7b17c,#9c6b45 52%,#322d35)"},
  {id:"15",title:"Like a Rolling Stone",artist:"Bob Dylan",album:"Highway 61 Revisited",src:"",cover:"linear-gradient(135deg,#d6a46f,#9d5d4e 52%,#29202c)"},
  {id:"16",title:"Welcome to the Jungle",artist:"Guns N' Roses",album:"Appetite for Destruction",src:"",cover:"linear-gradient(135deg,#a9a45b,#526b42 52%,#171e1c)"},
  {id:"17",title:"The Fate of Ophelia",artist:"Taylor Swift",album:"The Life of a Showgirl",src:"",cover:"linear-gradient(135deg,#c5b9c7,#638f91 52%,#273d4b)"},
  {id:"18",title:"Can't Help Falling in Love",artist:"Elvis Presley",album:"Blue Hawaii",src:"",cover:"linear-gradient(135deg,#9bc8d1,#4d8c9c 52%,#172d42)"},
  {id:"19",title:"Somewhere Only We Know",artist:"Keane",album:"Hopes and Fears",src:"",cover:"linear-gradient(135deg,#d2b19b,#9a5947 52%,#34312f)"},
  {id:"20",title:"End of Beginning",artist:"Djo",album:"DECIDE",src:"",cover:"linear-gradient(135deg,#d8a8a0,#846c8f 52%,#25283e)"},
  {id:"21",title:"Creep",artist:"Radiohead",album:"Pablo Honey",src:"",cover:"linear-gradient(135deg,#b3b4a4,#747b72 52%,#252d31)"},
  {id:"22",title:"No Surprises",artist:"Radiohead",album:"OK Computer",src:"",cover:"linear-gradient(135deg,#9cbec4,#547d91 52%,#1d2937)"},
  {id:"23",title:"The Nights",artist:"Avicii",album:"Stories",src:"",cover:"linear-gradient(135deg,#f7c37a,#e27b54 52%,#513d60)"},
  {id:"24",title:"Waiting for Love",artist:"Avicii",album:"Stories",src:"",cover:"linear-gradient(135deg,#e5bd82,#b96d62 52%,#3e3855)"},
  {id:"25",title:"You're Not Alone",artist:"Michael Jackson",album:"HIStory: Past, Present and Future, Book I",src:"",cover:"linear-gradient(135deg,#a7b9c9,#697a9b 52%,#20243a)"},
  {id:"26",title:"Queen - Radio Ga Ga",artist:"Queen",album:"The Works",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"27",title:"Every Breath You Take",artist:"The Police",album:"Synchronicity",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"28",title:"Faint",artist:"Linkin Park",album:"Meteora",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"29",title:"Forever Young",artist:"Alphaville",album:"Forever Young",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"30",title:"Smells Like Teen Spirit",artist:"Nirvana",album:"Nevermind",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"31",title:"Killer Queen",artist:"Queen",album:"Sheer Heart Attack",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"32",title:"Thunderstruck",artist:"AC/DC",album:"The Razors Edge",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"33",title:"I Want to Break Free",artist:"Queen",album:"The Works",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"34",title:"Take On Me",artist:"a-ha",album:"Hunting High and Low",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"35",title:"7 Years",artist:"Lukas Graham",album:"Lukas Graham",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"36",title:"Billie Jean",artist:"Michael Jackson",album:"Thriller",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"37",title:"Nadaan Parindey",artist:"A.R. Rahman, Mohit Chauhan",album:"Rockstar",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"38",title:"Make You Mine",artist:"PUBLIC",album:"Make You Mine",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"39",title:"They Don't Care About Us",artist:"Michael Jackson",album:"HIStory: Past, Present and Future, Book I",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"40",title:"Night Changes",artist:"One Direction",album:"Four",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"41",title:"As It Was",artist:"Harry Styles",album:"Harry's House",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"42",title:"Someone Like You",artist:"Adele",album:"21",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"43",title:"Viva La Vida",artist:"Coldplay",album:"Viva la Vida or Death and All His Friends",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"44",title:"Running Up That Hill",artist:"Kate Bush",album:"Hounds of Love",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"45",title:"Demons",artist:"Imagine Dragons",album:"Night Visions",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"46",title:"Perfect",artist:"Ed Sheeran",album:"÷ (Divide)",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"47",title:"Memories",artist:"Maroon 5",album:"Jordi",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"48",title:"Sign of the Times",artist:"Harry Styles",album:"Harry Styles",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"49",title:"November Rain",artist:"Guns N' Roses",album:"Use Your Illusion I",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"50",title:"Somebody to Love",artist:"Queen",album:"A Day at the Races",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"51",title:"Knockin' on Heaven's Door",artist:"Guns N' Roses",album:"Use Your Illusion II",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"52",title:"Total Eclipse of the Heart",artist:"Bonnie Tyler",album:"Faster Than the Speed of Night",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"53",title:"What I've Done",artist:"Linkin Park",album:"Minutes to Midnight",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"54",title:"Let It Be",artist:"The Beatles",album:"Let It Be",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"55",title:"We Will Rock You",artist:"Queen",album:"News of the World",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"56",title:"Iris",artist:"Goo Goo Dolls",album:"Dizzy Up the Girl",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
];

// Curated by sound and style; some artists naturally cross genre boundaries.
const sections = [
  { title: "Rock & Alternative", note: "Guitar anthems, classic rock and alternative", ids: ["2","3","5","6","12","16","19","21","22","26","27","28","30","31","32","33","43","45","49","50","51","53","54","55","56"] },
  { title: "Pop & Pop-Rock", note: "Big hooks, heartfelt choruses and pop favourites", ids: ["1","4","7","8","10","11","17","25","29","34","35","36","37","39","40","41","42","44","46","47","48","52"] },
  { title: "Folk & Singer-Songwriter", note: "Stories, words and songs that stay with you", ids: ["13","14","15"] },
  { title: "Electronic & Dance", note: "Melody-driven festival energy", ids: ["23","24"] },
  { title: "Indie Pop", note: "A little nostalgia with a modern edge", ids: ["20","38"] },
  { title: "Timeless Classics", note: "Evergreen voices and old-school romance", ids: ["9","18"] },
]

const formatTime = (seconds: number) => Number.isFinite(seconds) ? Math.floor(seconds/60)+":"+String(Math.floor(seconds%60)).padStart(2,"0") : "0:00";

export default function Home() {
  const [current,setCurrent] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [liked,setLiked] = useState<string[]>(["3","6","12","19"]);
  const [shuffle,setShuffle] = useState(false);
  const [repeat,setRepeat] = useState(false);
  const [progress,setProgress] = useState(0);
  const [duration,setDuration] = useState(0);
  const [volume,setVolume] = useState(72);
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = tracks[current];
  const likedTracks = useMemo(()=>tracks.filter(t=>liked.includes(t.id)),[liked]);

  useEffect(()=>{ if(audioRef.current) audioRef.current.volume=volume/100; },[volume]);
  useEffect(()=>{
    const audio=audioRef.current;
    if(!audio) return;
    if(track.src){audio.src=track.src;if(playing) audio.play().catch(()=>setPlaying(false));}
    else {audio.pause();setProgress(0);setDuration(0);}
  },[current,track.src]);
  useEffect(()=>{const audio=audioRef.current;if(!audio)return;if(playing&&track.src)audio.play().catch(()=>setPlaying(false));else audio.pause();},[playing,track.src]);

  const selectTrack=(id:string)=>{const i=tracks.findIndex(t=>t.id===id);if(i>=0){setCurrent(i);setProgress(0);setPlaying(Boolean(tracks[i].src));}};
  const next=()=>{const i=shuffle?Math.floor(Math.random()*tracks.length):(current+1)%tracks.length;selectTrack(tracks[i].id);};
  const previous=()=>{if(audioRef.current&&audioRef.current.currentTime>3){audioRef.current.currentTime=0;return;}selectTrack(tracks[(current-1+tracks.length)%tracks.length].id);};
  const toggleLike=(id:string)=>setLiked(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);

  return <main className="min-h-screen overflow-hidden pb-32">
    <audio ref={audioRef} onTimeUpdate={e=>setProgress(e.currentTarget.currentTime)} onLoadedMetadata={e=>setDuration(e.currentTarget.duration)} onEnded={()=>repeat?(audioRef.current&&(audioRef.current.currentTime=0,audioRef.current.play())):next()}/>
    <header className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-12">
      <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#d7ff64] text-black"><AudioLines size={18}/></span><span className="text-sm font-extrabold tracking-[.25em]">SONARA</span></div>
      <div className="font-mono text-[9px] uppercase tracking-[.25em] text-zinc-600">A personal collection · Est. 2026</div>
    </header>

    <section className="relative mx-auto max-w-[1440px] px-6 pt-10 text-center md:px-12 md:pt-16">
      <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="mb-5 font-mono text-[10px] uppercase tracking-[.38em] text-[#d7ff64]">A little piece of me</motion.p>
      <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}} className="text-[clamp(3.2rem,9vw,8rem)] font-semibold leading-[.9] tracking-[-.075em]">Sudhanshu's <span className="font-serif italic font-medium text-[#d7ff64]">favourites.</span></motion.h1>
      <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-zinc-500">25 songs. A thousand memories. This is the music I keep coming back to.</p>
    </section>

    <ScrollMorphHero tracks={tracks} onSelect={selectTrack} currentId={track.id}/>

    <section id="songs" className="relative mx-auto max-w-[1160px] px-6 pb-20 pt-6 md:px-12">
      <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-5"><div><p className="mb-2 font-mono text-[9px] uppercase tracking-[.3em] text-[#d7ff64]">The playlist</p><h2 className="text-3xl font-semibold tracking-[-.05em] md:text-4xl">Songs I love<span className="text-[#d7ff64]">.</span></h2></div><span className="font-mono text-[10px] text-zinc-600">{tracks.length.toString().padStart(2,"0")} TRACKS</span></div>
      <div className="space-y-12">
        {sections.map((section)=><div key={section.title}>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-.04em] md:text-2xl">{section.title}<span className="text-[#d7ff64]">.</span></h3>
              <p className="mt-1 text-[11px] text-zinc-600">{section.note}</p>
            </div>
            <span className="shrink-0 font-mono text-[9px] tracking-[.18em] text-zinc-700">{section.ids.length.toString().padStart(2,"0")} TRACKS</span>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {section.ids.map((id)=>{
              const t=tracks.find(item=>item.id===id)!;
              const i=tracks.findIndex(item=>item.id===id);
              return <motion.button layout key={t.id} onClick={()=>selectTrack(t.id)} className={track.id===t.id?"group flex min-w-0 items-center gap-4 rounded-xl border border-[#d7ff64]/25 bg-[#d7ff64]/[.055] p-3 text-left":"group flex min-w-0 items-center gap-4 rounded-xl border border-transparent p-3 text-left transition-colors hover:border-white/10 hover:bg-white/[.025]"}>
                <span className="w-5 shrink-0 text-center font-mono text-[10px] text-zinc-600">{String(i+1).padStart(2,"0")}</span>
                <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg shadow-lg" style={{background:t.cover}}><span className="grid h-full w-full place-items-center bg-black/10 text-white/80"><AudioLines size={17}/></span></span>
                <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold text-zinc-100">{t.title}</span><span className="mt-1 block truncate text-[10px] text-zinc-500">{t.artist}</span></span>
                <span onClick={e=>{e.stopPropagation();toggleLike(t.id);}} className={liked.includes(t.id)?"px-2 text-[#d7ff64]":"px-2 text-zinc-700 transition-colors hover:text-white"}><Heart size={15} fill={liked.includes(t.id)?"currentColor":"none"}/></span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[.05] text-zinc-300 transition-colors group-hover:bg-[#d7ff64] group-hover:text-black">{track.id===t.id&&playing?<Pause size={13}/>:<Play size={13} fill="currentColor"/>}</span>
              </motion.button>;
            })}
          </div>
        </div>)}
      </div>
      {likedTracks.length>0&&<p className="mt-7 text-center font-mono text-[9px] uppercase tracking-[.25em] text-zinc-700">{likedTracks.length} saved to your heart</p>}
    </section>

    <footer className="mx-auto max-w-[1440px] px-6 pb-8 text-center font-mono text-[9px] uppercase tracking-[.25em] text-zinc-700 md:px-12">SONARA · SUDHANSHU'S PERSONAL SOUNDTRACK</footer>

    <motion.div initial={{y:100,opacity:0}} animate={{y:0,opacity:1}} className="glass fixed bottom-4 left-4 right-4 z-40 mx-auto flex max-w-[1000px] items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl md:bottom-6 md:px-6">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{background:track.cover}}><AudioLines size={18}/></span>
      <span className="hidden min-w-0 w-44 sm:block"><span className="block truncate text-xs font-bold">{track.title}</span><span className="mt-1 block truncate text-[10px] text-zinc-500">{track.artist}</span></span>
      <button aria-label="Like current song" onClick={()=>toggleLike(track.id)} className={liked.includes(track.id)?"text-[#d7ff64]":"text-zinc-600 hover:text-white"}><Heart size={15} fill={liked.includes(track.id)?"currentColor":"none"}/></button>
      <div className="flex flex-1 items-center justify-center gap-4">
        <button aria-label="Shuffle" onClick={()=>setShuffle(!shuffle)} className={shuffle?"text-[#d7ff64]":"text-zinc-600"}><Shuffle size={15}/></button>
        <button aria-label="Previous" onClick={previous} className="text-zinc-300 hover:text-white"><SkipBack size={18} fill="currentColor"/></button>
        <button aria-label={playing?"Pause":"Play"} disabled={!track.src} onClick={()=>setPlaying(!playing)} className="grid h-10 w-10 place-items-center rounded-full bg-[#d7ff64] text-black disabled:cursor-not-allowed disabled:opacity-40">{playing?<Pause size={15} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}</button>
        <button aria-label="Next" onClick={next} className="text-zinc-300 hover:text-white"><SkipForward size={18} fill="currentColor"/></button>
        <button aria-label="Repeat" onClick={()=>setRepeat(!repeat)} className={repeat?"text-[#d7ff64]":"text-zinc-600"}><Repeat2 size={15}/></button>
      </div>
      <div className="hidden w-44 items-center gap-3 lg:flex"><span className="font-mono text-[9px] text-zinc-500">{formatTime(progress)}</span><input aria-label="Playback progress" type="range" min="0" max={duration||100} value={Math.min(progress,duration||100)} onChange={e=>{const v=Number(e.target.value);setProgress(v);if(audioRef.current)audioRef.current.currentTime=v;}} className="range h-1 min-w-0 flex-1"/><span className="font-mono text-[9px] text-zinc-500">{formatTime(duration)}</span></div>
      <div className="hidden items-center gap-2 md:flex"><Volume2 size={15} className="text-zinc-500"/><input aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))} className="range w-16"/></div>
    </motion.div>
  </main>;
}
