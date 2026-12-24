"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AudioLines, Disc3, Heart, Headphones, Library, ListMusic, Pause, Play, Plus, Search, SkipBack, SkipForward, Shuffle, Repeat2, Volume2, X, Music2, Waves } from "lucide-react";

type Track = { id: string; title: string; artist: string; album: string; src: string; cover: string; art: string; duration?: string };
const initialTracks: Track[] = [
  {id:"1",title:"Just Give Me a Reason",artist:"P!nk feat. Nate Ruess",album:"The Truth About Love",src:"",art:"rose",cover:"linear-gradient(135deg,#e9a6a4,#a94b65 55%,#321d35)"},
  {id:"2",title:"Sweet Child O' Mine",artist:"Guns N' Roses",album:"Appetite for Destruction",src:"",art:"rose",cover:"linear-gradient(135deg,#f1c56a,#a64037 55%,#24151d)"},
  {id:"3",title:"Paradise City",artist:"Guns N' Roses",album:"Appetite for Destruction",src:"",art:"city",cover:"linear-gradient(135deg,#f8b45e,#b64e35 52%,#291b32)"},
  {id:"4",title:"Gone, Gone, Gone",artist:"Phillip Phillips",album:"The World from the Side of the Moon",src:"",art:"sun",cover:"linear-gradient(135deg,#e7c58a,#b66e4b 55%,#263b40)"},
  {id:"5",title:"Hey Jude",artist:"The Beatles",album:"Hey Jude",src:"",art:"sun",cover:"linear-gradient(135deg,#e7d6a4,#a9a77c 55%,#35413d)"},
  {id:"6",title:"Here Comes the Sun",artist:"The Beatles",album:"Abbey Road",src:"",art:"sun",cover:"linear-gradient(135deg,#ffe58a,#e9a44c 52%,#5d5c38)"},
  {id:"7",title:"What About Us",artist:"P!nk",album:"Beautiful Trauma",src:"",art:"wave",cover:"linear-gradient(135deg,#e6a2ad,#a65e78 52%,#29233e)"},
  {id:"8",title:"Try",artist:"P!nk",album:"The Truth About Love",src:"",art:"flame",cover:"linear-gradient(135deg,#e99a79,#c34f47 52%,#40213a)"},
  {id:"9",title:"My Way",artist:"Frank Sinatra",album:"My Way",src:"",art:"moon",cover:"linear-gradient(135deg,#c8b99c,#6e6c70 52%,#171b27)"},
  {id:"10",title:"I Want It That Way",artist:"Backstreet Boys",album:"Millennium",src:"",art:"star",cover:"linear-gradient(135deg,#b7c9dc,#687eaa 52%,#20263e)"},
  {id:"11",title:"Everybody (Backstreet's Back)",artist:"Backstreet Boys",album:"Backstreet's Back",src:"",art:"star",cover:"linear-gradient(135deg,#b4a0d5,#70578e 52%,#211b36)"},
  {id:"12",title:"Yesterday",artist:"The Beatles",album:"Help!",src:"",art:"moon",cover:"linear-gradient(135deg,#c6c6b9,#777c78 52%,#282d30)"},
  {id:"13",title:"Blowin' in the Wind",artist:"Bob Dylan",album:"The Freewheelin' Bob Dylan",src:"",art:"wind",cover:"linear-gradient(135deg,#c5d0d0,#788b8d 52%,#303a42)"},
  {id:"14",title:"Subterranean Homesick Blues",artist:"Bob Dylan",album:"Bringing It All Back Home",src:"",art:"wind",cover:"linear-gradient(135deg,#d7b17c,#9c6b45 52%,#322d35)"},
  {id:"15",title:"Like a Rolling Stone",artist:"Bob Dylan",album:"Highway 61 Revisited",src:"",art:"vinyl",cover:"linear-gradient(135deg,#d6a46f,#9d5d4e 52%,#29202c)"},
  {id:"16",title:"Welcome to the Jungle",artist:"Guns N' Roses",album:"Appetite for Destruction",src:"",art:"jungle",cover:"linear-gradient(135deg,#a9a45b,#526b42 52%,#171e1c)"},
  {id:"17",title:"The Fate of Ophelia",artist:"Taylor Swift",album:"The Life of a Showgirl",src:"",art:"flower",cover:"linear-gradient(135deg,#c5b9c7,#638f91 52%,#273d4b)"},
  {id:"18",title:"Can't Help Falling in Love",artist:"Elvis Presley",album:"Blue Hawaii",src:"",art:"heart",cover:"linear-gradient(135deg,#9bc8d1,#4d8c9c 52%,#172d42)"},
  {id:"19",title:"Somewhere Only We Know",artist:"Keane",album:"Hopes and Fears",src:"",art:"leaves",cover:"linear-gradient(135deg,#d2b19b,#9a5947 52%,#34312f)"},
  {id:"20",title:"End of Beginning",artist:"Djo",album:"DECIDE",src:"",art:"city",cover:"linear-gradient(135deg,#d8a8a0,#846c8f 52%,#25283e)"},
  {id:"21",title:"Creep",artist:"Radiohead",album:"Pablo Honey",src:"",art:"eye",cover:"linear-gradient(135deg,#b3b4a4,#747b72 52%,#252d31)"},
  {id:"22",title:"No Surprises",artist:"Radiohead",album:"OK Computer",src:"",art:"star",cover:"linear-gradient(135deg,#9cbec4,#547d91 52%,#1d2937)"},
  {id:"23",title:"The Nights",artist:"Avicii",album:"Stories",src:"",art:"sun",cover:"linear-gradient(135deg,#f7c37a,#e27b54 52%,#513d60)"},
  {id:"24",title:"Waiting for Love",artist:"Avicii",album:"Stories",src:"",art:"heart",cover:"linear-gradient(135deg,#e5bd82,#b96d62 52%,#3e3855)"},
  {id:"25",title:"You're Not Alone",artist:"Michael Jackson",album:"HIStory: Past, Present and Future, Book I",src:"",art:"moon",cover:"linear-gradient(135deg,#a7b9c9,#697a9b 52%,#20243a)"},
];
function CoverArt({track}:{track:Track}){
  const glyph = track.art;
  return <div className="relative h-full w-full overflow-hidden" style={{background:track.cover}}>
    <div className="absolute inset-0 opacity-70">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r="39" fill="none" stroke="rgba(255,255,255,.32)" strokeWidth=".6"/>
        <circle cx="50" cy="50" r="29" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth=".5"/>
        {glyph==="sun"||glyph==="flower"? <><circle cx="50" cy="48" r="18" fill="rgba(255,226,145,.8)"/>{Array.from({length:12},(_,i)=><path key={i} d="M50 8 L50 23" stroke="rgba(255,238,190,.65)" strokeWidth="2" transform={`rotate(${i*30} 50 50)`}/>)}</>:null}
        {glyph==="city"? <><path d="M8 78V45h16v33M28 78V28h19v50M51 78V39h15v39M70 78V18h20v60" fill="rgba(12,16,27,.55)" stroke="rgba(255,255,255,.5)" strokeWidth="1"/><path d="M34 38h4m-4 9h4m-4 9h4m38-28h5m-5 10h5m-5 10h5" stroke="rgba(255,240,180,.8)" strokeWidth="2"/></>:null}
        {glyph==="rose"||glyph==="flower"? <><path d="M50 89 C48 65 54 49 63 32" fill="none" stroke="rgba(210,255,205,.75)" strokeWidth="2"/><path d="M52 70 Q34 54 27 66 Q38 82 52 70" fill="rgba(143,188,137,.75)"/><circle cx="62" cy="30" r="12" fill="rgba(255,214,207,.8)"/><circle cx="54" cy="28" r="8" fill="rgba(255,235,214,.65)"/><circle cx="68" cy="22" r="7" fill="rgba(255,191,194,.8)"/></>:null}
        {glyph==="wave"||glyph==="wind"? <><path d="M-5 42 Q18 20 40 42 T85 42 T130 42M-5 58 Q18 36 40 58 T85 58 T130 58M-5 74 Q18 52 40 74 T85 74 T130 74" fill="none" stroke="rgba(255,255,255,.72)" strokeWidth="2"/><path d="M12 25 Q42 4 72 24" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1"/></>:null}
        {glyph==="flame"? <><path d="M50 88 C14 64 42 45 39 20 C68 40 54 49 66 57 C82 43 75 28 75 28 C105 65 80 89 50 88Z" fill="rgba(255,211,154,.78)"/><path d="M51 80 C37 64 55 54 54 42 C70 59 66 70 51 80Z" fill="rgba(255,245,208,.9)"/></>:null}
        {glyph==="moon"? <><circle cx="55" cy="44" r="23" fill="rgba(255,239,198,.85)"/><circle cx="67" cy="34" r="22" fill="rgba(85,92,119,.8)"/><circle cx="22" cy="24" r="1.5" fill="white"/><circle cx="82" cy="72" r="1.5" fill="white"/></>:null}
        {glyph==="star"? <><path d="M50 16 L57 41 L83 42 L62 57 L70 82 L50 67 L30 82 L38 57 L17 42 L43 41Z" fill="rgba(255,244,205,.72)"/><circle cx="50" cy="50" r="5" fill="rgba(255,255,255,.8)"/></>:null}
        {glyph==="vinyl"? <><circle cx="50" cy="50" r="34" fill="rgba(9,12,20,.7)" stroke="rgba(255,255,255,.5)" strokeWidth="1"/><circle cx="50" cy="50" r="25" fill="none" stroke="rgba(255,255,255,.3)"/><circle cx="50" cy="50" r="14" fill="none" stroke="rgba(255,255,255,.3)"/><circle cx="50" cy="50" r="5" fill="rgba(255,235,178,.9)"/></>:null}
        {glyph==="jungle"? <><path d="M8 90 Q18 50 8 10 M24 90 Q42 52 28 5 M78 95 Q60 50 90 12 M92 95 Q78 58 98 34" stroke="rgba(201,229,151,.8)" strokeWidth="4" fill="none"/><path d="M8 36 Q28 22 32 40 Q15 53 8 36M25 65 Q45 48 48 68 Q32 82 25 65M75 35 Q56 20 54 41 Q68 53 75 35" fill="rgba(196,214,130,.6)"/></>:null}
        {glyph==="heart"? <path d="M50 82 C38 68 12 50 20 31 C27 14 45 20 50 33 C57 18 77 15 84 32 C92 51 66 70 50 82Z" fill="rgba(255,218,214,.78)"/>:null}
        {glyph==="leaves"? <><path d="M22 80 Q20 25 76 17 Q78 69 22 80Z" fill="rgba(217,232,188,.65)"/><path d="M22 80 Q47 51 76 17" stroke="rgba(255,255,255,.75)" strokeWidth="1.4" fill="none"/><path d="M43 58 L38 37 M55 45 L70 48" stroke="rgba(255,255,255,.6)" strokeWidth="1"/></>:null}
        {glyph==="eye"? <><path d="M10 50 Q50 5 90 50 Q50 95 10 50Z" fill="rgba(225,232,217,.55)"/><circle cx="50" cy="50" r="17" fill="rgba(26,42,52,.8)"/><circle cx="50" cy="50" r="7" fill="rgba(220,236,220,.9)"/></>:null}
      </svg>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/10"/>
    <div className="absolute left-2 top-2 font-mono text-[7px] uppercase tracking-[.2em] text-white/80">SONARA /  {track.id.padStart(2,"0")}</div>
    <div className="absolute bottom-2 left-2 right-2"><p className="line-clamp-2 text-[8px] font-extrabold uppercase leading-tight tracking-[.08em] text-white drop-shadow">{track.title}</p><p className="mt-1 truncate text-[6px] uppercase tracking-widest text-white/65">{track.artist}</p></div>
  </div>;
}
const fmt=(n:number)=>{if(!Number.isFinite(n))return "0:00";return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")};

export default function Home(){
  const [tracks,setTracks]=useState<Track[]>(initialTracks);
  const [current,setCurrent]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [query,setQuery]=useState("");
  const [liked,setLiked]=useState<string[]>(["3","6","12","19"]);
  const [shuffle,setShuffle]=useState(false);
  const [repeat,setRepeat]=useState(false);
  const [progress,setProgress]=useState(0);
  const [duration,setDuration]=useState(0);
  const [volume,setVolume]=useState(72);
  const [tab,setTab]=useState("Discover");
  const audioRef=useRef<HTMLAudioElement>(null);
  const fileRef=useRef<HTMLInputElement>(null);
  const track=tracks[current]||tracks[0];
  const filtered=useMemo(()=>tracks.filter(t=>(t.title+" "+t.artist+" "+t.album).toLowerCase().includes(query.toLowerCase())&&(tab!=="Liked"||liked.includes(t.id))),[tracks,query,tab,liked]);

  useEffect(()=>{const a=audioRef.current;if(!a)return;a.volume=volume/100;},[volume]);
  useEffect(()=>{const a=audioRef.current;if(!a)return;if(track?.src){a.src=track.src;if(playing)a.play().catch(()=>setPlaying(false));}else{a.pause();setProgress(0);setDuration(0);}},[current,track?.src]);
  useEffect(()=>{const a=audioRef.current;if(!a)return;if(playing&&track?.src)a.play().catch(()=>setPlaying(false));else a.pause();},[playing]);
  function choose(i:number){setCurrent(i);setProgress(0);setPlaying(Boolean(tracks[i]?.src));}
  function next(){if(!tracks.length)return;const i=shuffle?Math.floor(Math.random()*tracks.length):(current+1)%tracks.length;choose(i);}
  function previous(){const a=audioRef.current;if(a&&a.currentTime>3){a.currentTime=0;return;}choose((current-1+tracks.length)%tracks.length);}
  function addFiles(files:FileList|null){if(!files)return;const added=Array.from(files).filter(f=>f.type.startsWith("audio/")).map((f,i)=>({id:crypto.randomUUID(),title:f.name.replace(/\.[^/.]+$/,""),artist:"Your library",album:"Local files",src:URL.createObjectURL(f),cover:["linear-gradient(135deg,#d7ff64,#4c7656 55%,#171b18)","linear-gradient(135deg,#c7a7ff,#6650a4 55%,#171322)","linear-gradient(135deg,#ffb58e,#a8494e 55%,#271c26)"][i%3],art:"vinyl"}));if(added.length){setTracks(old=>[...old,...added]);setCurrent(tracks.length);setPlaying(true);}}
  function toggleLike(id:string){setLiked(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);}
  return <main className="noise min-h-screen overflow-hidden pb-36">
    <audio ref={audioRef} onTimeUpdate={e=>setProgress(e.currentTarget.currentTime)} onLoadedMetadata={e=>setDuration(e.currentTarget.duration)} onEnded={()=>repeat?(audioRef.current&&(audioRef.current.currentTime=0,audioRef.current.play())):next()} />
    <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[780px]"/>
    <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-12">
      <a href="#" className="flex items-center gap-3 text-lg font-extrabold tracking-[.22em]"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#d7ff64] text-black"><AudioLines size={19}/></span>SONARA<span className="ml-1 text-[9px] font-medium tracking-[.28em] text-zinc-500">SOUND / SPACE</span></a>
      <nav className="hidden items-center gap-9 text-[11px] font-semibold uppercase tracking-[.18em] text-zinc-500 md:flex">{["Discover","Your library","Liked"].map(x=><button key={x} onClick={()=>setTab(x)} className={tab===x?"text-[#d7ff64]":"hover:text-white"}>{x}</button>)}</nav>
      <button onClick={()=>fileRef.current?.click()} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold hover:border-[#d7ff64]/60 hover:text-[#d7ff64]"><Plus size={15}/> Add your music</button>
      <input ref={fileRef} type="file" accept="audio/*" multiple className="hidden" onChange={e=>addFiles(e.target.files)}/>
    </header>
    <section className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-20 pt-12 md:grid-cols-[1.1fr_.9fr] md:px-12 md:pb-28 md:pt-20">
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:[.22,1,.36,1]}} className="relative z-10">
        <div className="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-[#d7ff64]"><span className="h-px w-8 bg-[#d7ff64]"/> Your personal sound universe</div>
        <h1 className="max-w-3xl text-[clamp(4rem,9vw,8.7rem)] font-extrabold leading-[.88] tracking-[-.085em]">Feel the<br/><span className="font-serif font-medium italic tracking-[-.075em] text-[#d7ff64]">frequency.</span></h1>
        <p className="mt-8 max-w-md text-sm leading-7 text-zinc-400 md:text-base">A little space away from everything. Collect the sounds you love, get lost in the details, and find your own rhythm.</p>
        <div className="mt-9 flex flex-wrap items-center gap-4"><button onClick={()=>{if(track?.src)setPlaying(!playing);else fileRef.current?.click();}} className="flex items-center gap-3 rounded-full bg-[#d7ff64] px-7 py-4 text-xs font-extrabold uppercase tracking-widest text-black transition-transform hover:scale-[1.03]"><Play size={15} fill="currentColor"/> {track?.src?"Resume listening":"Add music to begin"}</button><span className="font-mono text-[10px] tracking-widest text-zinc-600">01 — PERSONAL PLAYER</span></div>
      </motion.div>
      <div className="relative mx-auto flex h-[390px] w-full max-w-[500px] items-center justify-center md:h-[530px]">
        <div className="absolute h-[330px] w-[330px] rounded-full border border-white/[.06] md:h-[440px] md:w-[440px]"/><div className="absolute h-[270px] w-[270px] rounded-full border border-white/[.07] md:h-[360px] md:w-[360px]"/>
        <motion.div animate={{rotate:360}} transition={{duration:36,repeat:Infinity,ease:"linear"}} className="relative z-10 grid h-[235px] w-[235px] place-items-center rounded-full border border-white/10 bg-[radial-gradient(circle,#252a25_0%,#101311_57%,#070808_58%)] shadow-[0_0_100px_rgba(215,255,100,.10)] md:h-[310px] md:w-[310px]"><div className="absolute h-[78%] w-[78%] rounded-full border border-white/10"/><div className="absolute h-[58%] w-[58%] rounded-full border border-white/10"/><div className="absolute h-[36%] w-[36%] rounded-full border border-white/10"/><div className="h-7 w-7 rounded-full bg-[#d7ff64] shadow-[0_0_28px_rgba(215,255,100,.45)]"/></motion.div>
        <motion.div className="float-a glass absolute left-0 top-8 z-20 rounded-2xl p-3" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.5}}><div className="cover-art h-20 w-20 rounded-xl"/><p className="mt-2 text-[9px] uppercase tracking-widest text-zinc-500">On repeat</p><p className="text-xs font-bold">After hours</p></motion.div>
        <motion.div className="float-b glass absolute bottom-8 right-0 z-20 rounded-2xl p-4" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:.7}}><div className="mb-3 flex items-center gap-2"><Waves size={14} className="text-[#d7ff64]"/><span className="text-[9px] uppercase tracking-widest text-zinc-400">Now in your orbit</span></div><div className="equalizer flex h-6 items-end gap-1">{Array.from({length:18},(_,i)=><span key={i} style={{height:playing?undefined:4}}/>)}</div></motion.div>
      </div>
    </section>
    <div className="relative overflow-hidden border-y border-white/[.06] py-4"><div className="marquee flex w-max gap-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-[.35em] text-zinc-600">{Array.from({length:4},(_,i)=><span key={i} className="flex items-center gap-8">LISTEN CLOSE <span className="text-[#d7ff64]">✳</span> FIND YOUR FREQUENCY <span className="text-[#d7ff64]">✳</span> STAY A LITTLE LONGER <span className="text-[#d7ff64]">✳</span></span>)}</div></div>
    <section className="relative mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.28em] text-[#d7ff64]">The collection / 001</p><h2 className="text-4xl font-bold tracking-[-.06em] md:text-6xl">Your listening room<span className="text-[#d7ff64]">.</span></h2><p className="mt-3 text-sm text-zinc-500">25 songs in your orbit. Each one has its own illustrated cover.</p></div><div className="relative w-full md:w-64"><Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a track..." className="w-full rounded-full border border-white/10 bg-white/[.03] py-3 pl-11 pr-4 text-xs outline-none placeholder:text-zinc-600 focus:border-[#d7ff64]/50"/></div></div>
      <div className="grid gap-3">{filtered.map((t)=>{const index=tracks.findIndex(x=>x.id===t.id);return <motion.div layout key={t.id} onClick={()=>choose(index)} className={current===index?"flex cursor-pointer items-center gap-4 rounded-2xl border border-[#d7ff64]/25 bg-[#d7ff64]/[.055] p-3":"flex cursor-pointer items-center gap-4 rounded-2xl border border-transparent p-3 transition-colors hover:border-white/10 hover:bg-white/[.025]"}><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl"><CoverArt track={t}/>{current===index&&playing&&<div className="absolute inset-0 grid place-items-center bg-black/35"><AudioLines size={20} className="text-[#d7ff64]"/></div>}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{t.title}</p><p className="mt-1 truncate text-xs text-zinc-500">{t.artist} <span className="px-1 text-zinc-700">·</span> {t.album}</p></div><span className="hidden font-mono text-[10px] text-zinc-600 sm:block">{t.duration||"LOCAL FILE"}</span><button aria-label="Like track" onClick={e=>{e.stopPropagation();toggleLike(t.id)}} className={liked.includes(t.id)?"p-3 text-[#d7ff64]":"p-3 text-zinc-600 hover:text-white"}><Heart size={16} fill={liked.includes(t.id)?"currentColor":"none"}/></button><button aria-label="Play track" onClick={e=>{e.stopPropagation();if(current===index&&t.src)setPlaying(!playing);else choose(index)}} className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-[#d7ff64] hover:text-black">{current===index&&playing?<Pause size={14}/>:<Play size={14} fill="currentColor"/>}</button></motion.div>})}</div>
      <div className="mt-7 flex items-center justify-between border-t border-white/[.07] pt-5 text-[10px] uppercase tracking-[.2em] text-zinc-600"><span>{tracks.length} tracks in your orbit</span><button onClick={()=>fileRef.current?.click()} className="flex items-center gap-2 text-[#d7ff64] hover:text-white"><Plus size={13}/> Import audio</button></div>
    </section>
    <section className="relative mx-auto max-w-[1440px] px-6 pb-24 md:px-12"><div className="glass relative overflow-hidden rounded-[28px] p-8 md:p-12"><div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#d7ff64]/[.07] blur-3xl"/><div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="mb-4 font-mono text-[10px] uppercase tracking-[.28em] text-[#d7ff64]">Make room for sound</p><h3 className="max-w-xl text-3xl font-bold tracking-[-.06em] md:text-5xl">Your music belongs<br/>to <span className="font-serif italic text-[#d7ff64]">your universe.</span></h3></div><p className="max-w-xs text-sm leading-7 text-zinc-500">Import your own audio files. SONARA plays them right here in your browser — no account, no upload, no external music API.</p></div></div></section>
    <footer className="mx-auto flex max-w-[1440px] items-center justify-between px-6 pb-10 text-[9px] uppercase tracking-[.25em] text-zinc-700 md:px-12"><span>© 2026 SONARA / YOUR SOUND, YOUR SPACE</span><span>MADE TO BE FELT.</span></footer>
    <AnimatePresence>{track&&<motion.div initial={{y:100,opacity:0}} animate={{y:0,opacity:1}} exit={{y:100,opacity:0}} className="glass fixed bottom-4 left-4 right-4 z-30 mx-auto flex max-w-[1100px] items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl md:bottom-6 md:px-6"><div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl"><CoverArt track={track}/></div><div className="hidden min-w-0 w-44 sm:block"><p className="truncate text-xs font-bold">{track.title}</p><p className="mt-1 truncate text-[10px] text-zinc-500">{track.artist}</p></div><button onClick={()=>toggleLike(track.id)} className={liked.includes(track.id)?"text-[#d7ff64]":"text-zinc-600 hover:text-white"}><Heart size={15} fill={liked.includes(track.id)?"currentColor":"none"}/></button><div className="flex flex-1 items-center justify-center gap-4"><button onClick={()=>setShuffle(!shuffle)} className={shuffle?"text-[#d7ff64]":"text-zinc-600"}><Shuffle size={15}/></button><button onClick={previous} className="text-zinc-300 hover:text-white"><SkipBack size={18} fill="currentColor"/></button><button onClick={()=>track.src?setPlaying(!playing):fileRef.current?.click()} className="grid h-10 w-10 place-items-center rounded-full bg-[#d7ff64] text-black"><Play size={15} fill="currentColor" className={playing?"hidden":""}/><Pause size={15} fill="currentColor" className={playing?"":"hidden"}/></button><button onClick={next} className="text-zinc-300 hover:text-white"><SkipForward size={18} fill="currentColor"/></button><button onClick={()=>setRepeat(!repeat)} className={repeat?"text-[#d7ff64]":"text-zinc-600"}><Repeat2 size={15}/></button></div><div className="hidden w-44 items-center gap-3 lg:flex"><span className="font-mono text-[9px] text-zinc-500">{fmt(progress)}</span><input aria-label="Playback progress" type="range" min="0" max={duration||100} value={Math.min(progress,duration||100)} onChange={e=>{const v=Number(e.target.value);setProgress(v);if(audioRef.current)audioRef.current.currentTime=v}} className="range h-1 min-w-0 flex-1"/><span className="font-mono text-[9px] text-zinc-500">{fmt(duration)}</span></div><div className="hidden items-center gap-2 md:flex"><Volume2 size={15} className="text-zinc-500"/><input aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))} className="range w-16"/></div></motion.div>}</AnimatePresence>
  </main>;
}
