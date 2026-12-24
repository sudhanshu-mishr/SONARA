"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AudioLines, Heart, Pause, Play, Repeat2, Shuffle, SkipBack, SkipForward, Volume2, Youtube, ExternalLink } from "lucide-react";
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
  {id:"57",title:"Phir Kabhi",artist:"Arijit Singh",album:"M.S. Dhoni: The Untold Story",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"58",title:"Dooron Dooron",artist:"Paresh Pahuja",album:"Dooron Dooron",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"59",title:"Tum Tak",artist:"Javed Ali, Kirti Sagathia & Pooja AV",album:"Raanjhanaa",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"60",title:"Abhi Kuch Dino Se",artist:"Mohit Chauhan",album:"Dil Toh Baccha Hai Ji",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"61",title:"Bulleya",artist:"Papon",album:"Sultan",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"62",title:"Tum Se Hi",artist:"Mohit Chauhan",album:"Jab We Met",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"63",title:"Maahi Ve",artist:"A.R. Rahman",album:"Highway",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"64",title:"Meri Kahani",artist:"Atif Aslam",album:"Meri Kahani",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"65",title:"Pehli Mohabbat",artist:"Darshan Raval",album:"India's Raw Star",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"66",title:"BYE",artist:"Aditya Bhardwaj",album:"Single",src:"",cover:"linear-gradient(135deg,#a3b7c5,#5c6178 55%,#202433)"},
  {id:"67",title:"Choo Lo",artist:"The Local Train",album:"Aalas Ka Pedh",src:"",cover:"linear-gradient(135deg,#d0a0a5,#5c6178 55%,#202433)"},
  {id:"68",title:"Voh Dekhnay Mein",artist:"Ali Zafar",album:"London, Paris, New York",src:"",cover:"linear-gradient(135deg,#b6a77c,#5c6178 55%,#202433)"},
  {id:"69",title:"Mitwa",artist:"Shafqat Amanat Ali, Shankar Mahadevan & Caralisa Monteiro",album:"Kabhi Alvida Naa Kehna",src:"",cover:"linear-gradient(135deg,#9babc0,#5c6178 55%,#202433)"},
  {id:"70",title:"Jab Tak",artist:"Armaan Malik",album:"M.S. Dhoni: The Untold Story",src:"",cover:"linear-gradient(135deg,#b6a0c8,#5c6178 55%,#202433)"},
  {id:"71",title:"Jeena Jeena",artist:"Atif Aslam",album:"Badlapur",src:"",cover:"linear-gradient(135deg,#c59a75,#5c6178 55%,#202433)"},
  {id:"72",title:"Call Me Maybe",artist:"Carly Rae Jepsen",album:"Kiss",src:"",cover:"linear-gradient(135deg,#f5a6bd,#bb4779 55%,#381b48)"},
  {id:"73",title:"On the Floor",artist:"Jennifer Lopez feat. Pitbull",album:"Love?",src:"",cover:"linear-gradient(135deg,#e6b76b,#bd5d3f 55%,#351c35)"},
  {id:"74",title:"We Found Love",artist:"Rihanna feat. Calvin Harris",album:"Talk That Talk",src:"",cover:"linear-gradient(135deg,#d9c3a0,#b34c4c 55%,#27223d)"},
  {id:"75",title:"Party Rock Anthem",artist:"LMFAO feat. Lauren Bennett & GoonRock",album:"Sorry for Party Rocking",src:"",cover:"linear-gradient(135deg,#f2c45f,#db633f 55%,#3a1c3c)"},
  {id:"76",title:"Titanium",artist:"David Guetta feat. Sia",album:"Nothing but the Beat",src:"",cover:"linear-gradient(135deg,#9fc7d9,#526b9e 55%,#20243d)"},
  {id:"77",title:"Wake Me Up",artist:"Avicii",album:"True",src:"",cover:"linear-gradient(135deg,#f0c37d,#bb7652 55%,#33304b)"},
  {id:"78",title:"Get Lucky",artist:"Daft Punk feat. Pharrell Williams",album:"Random Access Memories",src:"",cover:"linear-gradient(135deg,#e8c66c,#a66a3c 55%,#27223a)"},
  {id:"79",title:"Uptown Funk",artist:"Mark Ronson feat. Bruno Mars",album:"Uptown Special",src:"",cover:"linear-gradient(135deg,#e89c61,#a83d37 55%,#291c36)"},
  {id:"80",title:"Somebody That I Used to Know",artist:"Gotye feat. Kimbra",album:"Making Mirrors",src:"",cover:"linear-gradient(135deg,#a8b8a0,#5d8273 55%,#1e2937)"},
  {id:"81",title:"Counting Stars",artist:"OneRepublic",album:"Native",src:"",cover:"linear-gradient(135deg,#b7c7a0,#5b8b75 55%,#1f2c3a)"},
  {id:"82",title:"Royals",artist:"Lorde",album:"Pure Heroine",src:"",cover:"linear-gradient(135deg,#b6a4c9,#6d5c8d 55%,#211d37)"},
  {id:"83",title:"Shake It Off",artist:"Taylor Swift",album:"1989",src:"",cover:"linear-gradient(135deg,#e6b4c5,#b96b8d 55%,#2a2340)"},
  {id:"84",title:"Lean On",artist:"Major Lazer & DJ Snake feat. MØ",album:"Peace Is the Mission",src:"",cover:"linear-gradient(135deg,#a2d1c4,#4c9b91 55%,#1b3040)"},
  {id:"85",title:"Closer",artist:"The Chainsmokers feat. Halsey",album:"Collage",src:"",cover:"linear-gradient(135deg,#e3a5a5,#9d667e 55%,#24213a)"},
  {id:"86",title:"Shape of You",artist:"Ed Sheeran",album:"÷ (Divide)",src:"",cover:"linear-gradient(135deg,#e9a77e,#bc6b4c 55%,#30243a)"},
  {id:"87",title:"Despacito",artist:"Luis Fonsi feat. Daddy Yankee",album:"Vida",src:"",cover:"linear-gradient(135deg,#e6b87d,#c56a4a 55%,#3b2440)"},
  {id:"88",title:"Gangnam Style",artist:"PSY",album:"PSY 6 (Six Rules), Part 1",src:"",cover:"linear-gradient(135deg,#a8b6d6,#596d9e 55%,#201e39)"},
  {id:"89",title:"Firework",artist:"Katy Perry",album:"Teenage Dream",src:"",cover:"linear-gradient(135deg,#f4b77b,#d46c5e 55%,#3a2344)"},
  {id:"90",title:"Dynamite",artist:"Taio Cruz",album:"Rokstarr",src:"",cover:"linear-gradient(135deg,#f0c86d,#c87a40 55%,#33233b)"},
  {id:"91",title:"Moves Like Jagger",artist:"Maroon 5 feat. Christina Aguilera",album:"Hands All Over",src:"",cover:"linear-gradient(135deg,#d8a6a6,#9b5366 55%,#292038)"},
  {id:"92",title:"Rather Be",artist:"Clean Bandit feat. Jess Glynne",album:"New Eyes",src:"",cover:"linear-gradient(135deg,#a6d0c3,#5c9b8a 55%,#1e2d3b)"},
  {id:"93",title:"Happy",artist:"Pharrell Williams",album:"G I R L",src:"",cover:"linear-gradient(135deg,#f2d47e,#d68c4c 55%,#3a2b3b)"},
  {id:"94",title:"Starships",artist:"Nicki Minaj",album:"Pink Friday: Roman Reloaded",src:"",cover:"linear-gradient(135deg,#d6a4d5,#8c5d9c 55%,#211d3c)"},
  {id:"95",title:"Price Tag",artist:"Jessie J feat. B.o.B",album:"Who You Are",src:"",cover:"linear-gradient(135deg,#e6c28d,#bd8a5b 55%,#29253b)"},
  {id:"96",title:"Super Bass",artist:"Nicki Minaj",album:"Pink Friday",src:"",cover:"linear-gradient(135deg,#e6a0c2,#b54c88 55%,#291d3d)"},
  {id:"97",title:"Baby",artist:"Justin Bieber feat. Ludacris",album:"My World 2.0",src:"",cover:"linear-gradient(135deg,#b7cce5,#647da8 55%,#20253e)"},
  {id:"98",title:"Sorry",artist:"Justin Bieber",album:"Purpose",src:"",cover:"linear-gradient(135deg,#f0b98b,#bb755e 55%,#34243e)"},
  {id:"99",title:"Love Yourself",artist:"Justin Bieber",album:"Purpose",src:"",cover:"linear-gradient(135deg,#d8c4a3,#9c8b76 55%,#29243a)"},
  {id:"100",title:"What Do You Mean?",artist:"Justin Bieber",album:"Purpose",src:"",cover:"linear-gradient(135deg,#a7c5d4,#607f9c 55%,#20263d)"},
  {id:"101",title:"Beauty and a Beat",artist:"Justin Bieber feat. Nicki Minaj",album:"Believe",src:"",cover:"linear-gradient(135deg,#c3a5dc,#785da6 55%,#211d3b)"},
  {id:"102",title:"Let Me Love You",artist:"DJ Snake feat. Justin Bieber",album:"Encore",src:"",cover:"linear-gradient(135deg,#e4b0a1,#a95f67 55%,#292039)"},
  {id:"103",title:"STAY",artist:"The Kid LAROI & Justin Bieber",album:"F*CK LOVE 3: OVER YOU",src:"",cover:"linear-gradient(135deg,#e0a5a0,#a85d71 55%,#28203d)"},
  {id:"104",title:"Ghost",artist:"Justin Bieber",album:"Justice",src:"",cover:"linear-gradient(135deg,#c4c8d2,#78839c 55%,#24243b)"},
  {id:"105",title:"Peaches",artist:"Justin Bieber feat. Daniel Caesar & Giveon",album:"Justice",src:"",cover:"linear-gradient(135deg,#e8b08c,#c97b6b 55%,#33243e)"},
  {id:"106",title:"I Don't Care",artist:"Ed Sheeran & Justin Bieber",album:"No.6 Collaborations Project",src:"",cover:"linear-gradient(135deg,#e6c47d,#a68c56 55%,#29233a)"},
];

// Curated by sound and style; some artists naturally cross genre boundaries.
const sections = [
  { title: "Rock & Alternative", note: "Guitar anthems, classic rock and alternative", ids: ["2","3","5","6","12","16","19","21","22","26","27","28","30","31","32","33","43","45","49","50","51","53","54","55","56"] },
  { title: "Pop & Pop-Rock", note: "Big hooks, heartfelt choruses and pop favourites", ids: ["1","4","7","8","10","11","17","25","29","34","35","36","39","40","41","42","44","46","47","48","52"] },
  { title: "Folk & Singer-Songwriter", note: "Stories, words and songs that stay with you", ids: ["13","14","15"] },
  { title: "Electronic & Dance", note: "Melody-driven festival energy", ids: ["23","24"] },
  { title: "Indie Pop", note: "A little nostalgia with a modern edge", ids: ["20","38"] },
  { title: "Hindi Songs", note: "Bollywood favourites, indie Hindi gems and songs close to home", ids: ["37","57","58","59","60","61","62","63","64","65","66","67","68","69","70","71"] },
  { title: "2010s Throwbacks", note: "The pop, dance and radio anthems that defined the decade", ids: ["72","73","74","75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96"] },
  { title: "Justin Bieber Favourites", note: "The biggest Bieber-era hits and streaming favourites", ids: ["97","98","99","100","101","102","103","104","105","106"] },
  { title: "Timeless Classics", note: "Evergreen voices and old-school romance", ids: ["9","18"] },
]

const youtubeVideoIds: Record<string,string> = {
  "1":"OpQFFLBMEPI",       // P!nk - Just Give Me a Reason
  "2":"1w7OgIMMRc4",       // Guns N' Roses - Sweet Child O' Mine
  "3":"Rbm6GXllBiw",       // Guns N' Roses - Paradise City
  "4":"oozQ4yV__Vw",       // Phillip Phillips - Gone, Gone, Gone
  "5":"A_MjCqQoLLA",       // The Beatles - Hey Jude
  "6":"KQetemT1sWc",       // The Beatles - Here Comes the Sun
  "7":"ClU3fctbGls",       // P!nk - What About Us
  "8":"yTCDVfMz15M",       // P!nk - Try
  "9":"4cPX42gjzmM",       // Frank Sinatra - My Way (official live performance)
  "10":"4fndeDfaWCg",      // Backstreet Boys - I Want It That Way
  "11":"6M6samPEMpM",      // Backstreet Boys - Everybody
  "12":"NrgmdOz227I",      // The Beatles - Yesterday (Remastered)
  "13":"MMFj8uDubsE",      // Bob Dylan - Blowin' in the Wind
  "14":"MGxjIBEZvx0",      // Bob Dylan - Subterranean Homesick Blues
  "15":"IwOfCgkyEj0",      // Bob Dylan - Like a Rolling Stone
  "16":"o1tj2zJ2Wvg",      // Guns N' Roses - Welcome to the Jungle
  "17":"ko70cExuzZM",      // Taylor Swift - The Fate of Ophelia
  "18":"vGJTaP6anOU",      // Elvis Presley - Can't Help Falling in Love
  "19":"Oextk-If8HQ",      // Keane - Somewhere Only We Know
  "20":"Kf5pXDhx5Vc",      // Djo - End of Beginning
  "21":"XFkzRNyygfk",      // Radiohead - Creep
  "22":"u5CVsCnxyXg",      // Radiohead - No Surprises
  "23":"UtF6Jej8yb4",      // Avicii - The Nights
  "24":"cHHLHGNpCSA",      // Avicii - Waiting for Love
  "25":"pAyKJAtDNCw",      // Michael Jackson - You Are Not Alone
  "26":"azdwsXLmrHE",      // Queen - Radio Ga Ga
  "27":"OMOGaugKpzs",      // The Police - Every Breath You Take
  "28":"LYU-8IFcDPw",      // Linkin Park - Faint
  "29":"oNjQXmoxiQ8",      // Alphaville - Forever Young
  "30":"hTWKbfoikeg",       // Nirvana - Smells Like Teen Spirit
  "31":"2ZBtPf7FOoM",      // Queen - Killer Queen
  "32":"v2AC41dglnM",      // AC/DC - Thunderstruck
  "33":"f4Mc-NYPHaQ",      // Queen - I Want to Break Free
  "34":"djV11Xbc914",      // a-ha - Take On Me
  "35":"LHCob76kigA",      // Lukas Graham - 7 Years
  "36":"Zi_XLOBDo_Yk",      // Michael Jackson - Billie Jean
  "37":"y0G8nzBKMmE",      // A.R. Rahman & Mohit Chauhan - Nadaan Parindey
  "38":"nLnp0tpZ0ok",      // PUBLIC - Make You Mine
  "39":"QNJL6nfu__Q",      // Michael Jackson - They Don't Care About Us
  "40":"syFZfO_wfMQ",      // One Direction - Night Changes
  "41":"H5v3kku4y6Q",      // Harry Styles - As It Was
  "42":"hLQl3WQQoQ0",      // Adele - Someone Like You
  "43":"dvgZkm1xWPE",      // Coldplay - Viva La Vida
  "44":"wp43OdtAAkM",      // Kate Bush - Running Up That Hill
  "45":"mWRsgZuwf_8",      // Imagine Dragons - Demons
  "46":"2Vv-BfVoq4g",      // Ed Sheeran - Perfect
  "47":"SlPhMPnQ58k",      // Maroon 5 - Memories
  "48":"qN4ooNx77u0",      // Harry Styles - Sign of the Times
  "49":"8SbUC-UaAxE",      // Guns N' Roses - November Rain
  "50":"kijpcUv-b8M",      // Queen - Somebody to Love
  "51":"f8OHybVhQwc",      // Guns N' Roses - Knockin' on Heaven's Door
  "52":"lcOxhH8N3Bo",      // Bonnie Tyler - Total Eclipse of the Heart
  "53":"8sgycukafqQ",      // Linkin Park - What I've Done
  "54":"QDYfEBY9NM4",      // The Beatles - Let It Be
  "55":"-tJYN-eG1zk",       // Queen - We Will Rock You
  "56":"NdYWuo9OFAw",      // Goo Goo Dolls - Iris
  "57":"qVHaXD7zHDQ", // Phir Kabhi - Arijit Singh, T-Series official
  "59":"_vFaCY9XaIQ",      // Tum Tak - Raanjhanaa
  "60":"DEatLVqGuTo",       // Abhi Kuch Dino Se - official audio
  "61":"a9Hxkc9YxGE",       // Bulleya - Sultan
  "62":"mt9xg0mmt28",        // Tum Se Hi - Jab We Met
  "63":"s8aAlUynpEY",        // Maahi Ve - Highway
  "66":"DbiRVNeZPnw",        // BYE - Aditya Bhardwaj
  "69":"ru_5PA8cwkE",        // Mitwa - Kabhi Alvida Naa Kehna
  "71":"AsLPGPs5iQk",        // Jeena Jeena - Badlapur
  "72":"fWNaR-rxAic", // Call Me Maybe
  "73":"t4H_Zoh7G5A", // On the Floor
  "74":"tg00YEETFzg", // We Found Love
  "75":"KQ6zr6kCPj8", // Party Rock Anthem
  "76":"JRfuAukYTKg", // Titanium
  "77":"IcrbM1l_BoI", // Wake Me Up
  "78":"5NV6Rdv1a3I", // Get Lucky
  "79":"OPf0YbXqDm0", // Uptown Funk
  "80":"8UVNT4wvIGY", // Somebody That I Used to Know
  "81":"hT_nvWreIhg", // Counting Stars
  "82":"nlcIKh6sBtc", // Royals
  "83":"nfWlot6h_JM", // Shake It Off
  "84":"YqeW9_5kURI", // Lean On
  "85":"PT2_F-1esPk", // Closer
  "86":"JGwWNGJdvx8", // Shape of You
  "87":"kJQP7kiw5Fk", // Despacito
  "88":"9bZkp7q19f0", // Gangnam Style
  "89":"QGJuMBdaqIw", // Firework
  "90":"VUjdi5X6Lk", // Dynamite
  "91":"7CPYoGtI75Q", // Moves Like Jagger
  "92":"m-M1AtrxztU", // Rather Be
  "93":"ZbZSe6N_BXs", // Happy
  "94":"SeIJmciN8mo", // Starships
  "95":"qMxX-QOV9tI", // Price Tag
  "96":"4JipHEz53sU", // Super Bass
  "97":"kffacxfA7G4", // Baby
  "98":"fRh_vgS2dFE", // Sorry
  "99":"oyEuk8j8imI", // Love Yourself
  "100":"DK_0jXPuIr0", // What Do You Mean?
  "101":"Ys7-6_t7OEQ", // Beauty and a Beat
  "102":"euCqAq6BRa4", // Let Me Love You
  "103":"kTJczUoc26U", // STAY
  "104":"Fp8msa5uYsc", // Ghost
  "105":"tQ0yjYUFKAE", // Peaches
  "106":"y83x7MgzWOA", // I Don't Care
  "58":"y_GVDbfaiwQ",        // Dooron Dooron - Paresh Pahuja
  "67":"sFMRqxCexDk",        // Choo Lo - The Local Train
  "68":"M7_iWpkueNw",        // Voh Dekhnay Mein - Ali Zafar
  "70":"K-Ts-NFR62o",        // Jab Tak - M.S. Dhoni
};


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
  const [youtubeOpen,setYoutubeOpen] = useState(false);
  const [ytReady,setYtReady] = useState(false);
  const [youtubeError,setYoutubeError] = useState<number|null>(null);
  const playerRef = useRef<any>(null);
  const playerMountRef = useRef<HTMLDivElement>(null);
  const repeatRef = useRef(repeat);
  const nextRef = useRef<() => void>(()=>{});
  const track = tracks[current];
  const youtubeId = youtubeVideoIds[track.id];
  repeatRef.current = repeat;

  const likedTracks = useMemo(()=>tracks.filter(t=>liked.includes(t.id)),[liked]);

  useEffect(()=>{
    const w=window as any;
    let cancelled=false;
    const setup=()=>{
      if(cancelled||!playerMountRef.current||playerRef.current||!w.YT?.Player)return;
      playerRef.current=new w.YT.Player(playerMountRef.current,{
        width:"100%",height:"100%",videoId:youtubeVideoIds[tracks[current].id]||undefined,
        playerVars:{autoplay:0,controls:1,rel:0,playsinline:1,modestbranding:1},
        events:{
          onReady:()=>setYtReady(true),
          onStateChange:(event:any)=>{
            const state=event.data;
            if(state===1)setPlaying(true);
            else if(state===0||state===2||state===5)setPlaying(false);
            if(state===0){
              if(repeatRef.current){playerRef.current?.seekTo(0,true);playerRef.current?.playVideo();}
              else nextRef.current();
            }
          },
          onError:(event:any)=>{setPlaying(false);setYoutubeError(typeof event?.data==="number"?event.data:-1);setProgress(0);setDuration(0);}
        }
      });
    };
    if(w.YT?.Player) setup();
    else {
      const previousReady=w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady=()=>{if(typeof previousReady==="function")previousReady();setup();};
      if(!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){
        const script=document.createElement("script");
        script.src="https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
      }
    }
    return ()=>{cancelled=true;try{playerRef.current?.destroy();}catch{}playerRef.current=null;};
  },[]);
  useEffect(()=>{
    const player=playerRef.current;
    if(!ytReady||!player)return;
    setYoutubeError(null);
    if(youtubeId){player.loadVideoById(youtubeId);setPlaying(true);setProgress(0);}
    else {player.stopVideo();setPlaying(false);setProgress(0);setDuration(0);}
  },[current,ytReady,youtubeId]);
  useEffect(()=>{
    if(!ytReady)return;
    const timer=window.setInterval(()=>{
      const player=playerRef.current;
      if(!player)return;
      try{
        const now=player.getCurrentTime?.()||0;
        const total=player.getDuration?.()||0;
        setProgress(now);
        setDuration(total);
      }catch{}
    },500);
    return ()=>window.clearInterval(timer);
  },[ytReady]);
  useEffect(()=>{if(!ytReady||!playerRef.current)return;if(playing)playerRef.current.playVideo();else playerRef.current.pauseVideo();},[playing,ytReady]);
  useEffect(()=>{if(ytReady&&playerRef.current)playerRef.current.setVolume(volume);},[volume,ytReady]);

  const selectTrack=(id:string)=>{const i=tracks.findIndex(t=>t.id===id);if(i>=0){setCurrent(i);setYoutubeError(null);setProgress(0);setPlaying(Boolean(youtubeVideoIds[id]));setYoutubeOpen(true);}};
  const next=()=>{const i=shuffle?Math.floor(Math.random()*tracks.length):(current+1)%tracks.length;selectTrack(tracks[i].id);};
  nextRef.current=next;
  const previous=()=>{const player=playerRef.current;try{if(player&&player.getCurrentTime()>3){player.seekTo(0,true);player.playVideo();return;}}catch{}selectTrack(tracks[(current-1+tracks.length)%tracks.length].id);};
  const togglePlayback=()=>{if(!youtubeId||!playerRef.current){setYoutubeOpen(true);return;}setYoutubeOpen(true);if(playing)playerRef.current.pauseVideo();else playerRef.current.playVideo();};
  const seek=(value:number)=>{setProgress(value);playerRef.current?.seekTo(value,true);};
  const toggleLike=(id:string)=>setLiked(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);

  const genreCards = [
    { title: "The Main Mix", subtitle: "All 106 favourites, in one place", count: tracks.length, icon: "✦", tone: "from-sky-500 via-blue-700 to-indigo-950", target: "all" },
    { title: "Rock & Alternative", subtitle: "Guitars, anthems and loud feelings", count: sections[0].ids.length, icon: "⚡", tone: "from-orange-500 via-rose-700 to-zinc-950", target: sections[0].title },
    { title: "Pop & Pop-Rock", subtitle: "Big hooks and unforgettable choruses", count: sections[1].ids.length, icon: "✺", tone: "from-fuchsia-500 via-purple-700 to-indigo-950", target: sections[1].title },
    { title: "Folk & Singer-Songwriter", subtitle: "Stories that stay with you", count: sections[2].ids.length, icon: "☼", tone: "from-amber-300 via-orange-700 to-stone-950", target: sections[2].title },
    { title: "Electronic & Dance", subtitle: "Melody, movement and energy", count: sections[3].ids.length, icon: "◈", tone: "from-cyan-400 via-blue-700 to-violet-950", target: sections[3].title },
    { title: "Indie Pop", subtitle: "A little nostalgia, a modern edge", count: sections[4].ids.length, icon: "☾", tone: "from-emerald-400 via-teal-700 to-slate-950", target: sections[4].title },
    { title: "Timeless Classics", subtitle: "Evergreen voices and old-school romance", count: sections[6].ids.length, icon: "♬", tone: "from-yellow-300 via-amber-700 to-stone-950", target: sections[6].title },
    { title: "Hindi Songs", subtitle: "Bollywood favourites and Hindi indie gems", count: sections[5].ids.length, icon: "♫", tone: "from-amber-400 via-rose-700 to-red-950", target: sections[5].title },
    { title: "2010s Throwbacks", subtitle: "The decade's biggest pop and dance anthems", count: sections[7].ids.length, icon: "✧", tone: "from-pink-400 via-purple-700 to-indigo-950", target: sections[7].title },
    { title: "Justin Bieber Favourites", subtitle: "Bieber's biggest hits and fan favourites", count: sections[8].ids.length, icon: "♥", tone: "from-sky-400 via-blue-700 to-slate-950", target: sections[8].title },
  ];
  const jumpToGenre = (target: string) => {
    const el = document.getElementById(target === "all" ? "songs" : "genre-" + target);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return <main className="min-h-screen overflow-hidden bg-black pb-32 text-white">

    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1680px] items-center justify-between gap-5 px-5 md:px-8">
        <a href="#" className="flex shrink-0 items-center gap-2.5 text-[25px] font-black tracking-[-.09em]"><span className="grid h-8 w-8 place-items-center rounded-md bg-white text-black"><AudioLines size={19}/></span>SONARA</a>
        <nav className="hidden items-center gap-7 text-[11px] font-bold text-zinc-300 lg:flex">
          <a href="#mixes" className="transition hover:text-white">Discover</a><a href="#songs" className="transition hover:text-white">All Songs</a><a href="#genre-Rock & Alternative" className="transition hover:text-white">Rock</a><a href="#genre-Pop & Pop-Rock" className="transition hover:text-white">Pop</a><a href="#about" className="transition hover:text-white">About</a>
        </nav>
        <div className="flex items-center gap-2"><span className="hidden rounded-full border border-white/15 px-3 py-2 font-mono text-[9px] uppercase tracking-widest text-zinc-400 sm:inline-flex">Personal radio</span><a href="#songs" className="rounded-md bg-white px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-black transition hover:bg-[#d7ff64]">Explore songs</a></div>
      </div>
    </header>

    <section className="mx-auto max-w-[1680px] px-5 pb-7 pt-10 md:px-8 md:pt-14">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.3em] text-[#d7ff64]">A personal soundtrack · Sudhanshu’s favourites</p><h1 className="font-serif text-[clamp(2.8rem,6vw,5.8rem)] leading-[.98] tracking-[-.055em]">Sudhanshu’s favs.<br/><span className="italic text-zinc-400">If you’re seeing this,</span></h1><p className="mt-4 text-sm text-zinc-400">you’re one of them too.</p></div>
        <div className="flex items-center gap-5 pb-1"><div><p className="font-mono text-3xl font-bold">{tracks.length}</p><p className="mt-1 text-[9px] uppercase tracking-[.2em] text-zinc-500">Favourite songs</p></div><div className="h-10 w-px bg-white/15"/><div><p className="font-mono text-3xl font-bold">{sections.length}</p><p className="mt-1 text-[9px] uppercase tracking-[.2em] text-zinc-500">Genres</p></div></div>
      </div>
    </section>

    <section id="mixes" className="mx-auto max-w-[1680px] px-5 pb-12 md:px-8">
      <div className="mb-4 flex items-end justify-between"><div><p className="mb-1 font-mono text-[9px] uppercase tracking-[.24em] text-zinc-500">Tune into a mood</p><h2 className="text-xl font-extrabold tracking-tight md:text-2xl">Your channels</h2></div><span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">Swipe to explore →</span></div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]">
        {genreCards.map((card,index)=><button key={card.title} onClick={()=>jumpToGenre(card.target)} className="group relative h-[290px] min-w-[245px] max-w-[340px] flex-1 snap-start overflow-hidden rounded-lg border border-white/10 text-left sm:h-[340px] sm:min-w-[290px]">
          <div className={`absolute inset-0 bg-gradient-to-br ${card.tone} transition duration-500 group-hover:scale-105`}/>
          <div className="absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(circle at 20% 25%,rgba(255,255,255,.8) 0 1px,transparent 2px),radial-gradient(circle at 75% 60%,rgba(255,255,255,.6) 0 1px,transparent 2px)",backgroundSize:"42px 42px,67px 67px"}}/>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/5"/>
          <div className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1.5 font-mono text-[9px] font-bold tracking-wider text-white"><span className="mr-1.5 text-red-500">●</span>{String(card.count).padStart(2,"0")} TRACKS</div>
          <div className="absolute inset-x-0 top-8 flex h-[58%] items-center justify-center"><span className="select-none text-[112px] font-black leading-none text-white/85 drop-shadow-[0_12px_28px_rgba(0,0,0,.35)] transition duration-500 group-hover:scale-110 group-hover:-rotate-6">{card.icon}</span></div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4"><div><p className="text-xl font-extrabold tracking-tight">{card.title}</p><p className="mt-1 max-w-[230px] text-[10px] text-white/70">{card.subtitle}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:scale-110"><Play size={15} fill="currentColor"/></span></div>
        </button>)}
      </div>
    </section>

    <section className="mx-auto max-w-[1680px] px-5 pb-12 md:px-8">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#111018] px-6 py-8 md:px-10 md:py-10">
        <div className="absolute inset-0 opacity-50" style={{backgroundImage:"radial-gradient(ellipse at 78% 50%,rgba(130,93,210,.35),transparent 42%),linear-gradient(120deg,transparent 45%,rgba(255,255,255,.035))"}}/>
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><p className="font-mono text-[9px] uppercase tracking-[.28em] text-[#d7ff64]">The collection</p><h2 className="mt-2 font-serif text-3xl italic md:text-4xl">One playlist. Many worlds.</h2><p className="mt-2 max-w-xl text-xs leading-6 text-zinc-400">From loud guitar riffs to quiet classics, this is a living collection of music that means something to me.</p></div><button onClick={()=>jumpToGenre("all")} className="w-fit rounded-md border border-white/25 px-5 py-3 text-[10px] font-bold uppercase tracking-widest transition hover:border-[#d7ff64] hover:text-[#d7ff64]">Browse all {tracks.length} songs ↗</button></div>
      </div>
    </section>

    <section id="songs" className="mx-auto max-w-[1440px] scroll-mt-24 px-5 pb-20 pt-3 md:px-8">
      <div className="mb-8 flex items-end justify-between border-b border-white/15 pb-5"><div><p className="mb-2 font-mono text-[9px] uppercase tracking-[.3em] text-[#d7ff64]">The complete collection</p><h2 className="text-3xl font-extrabold tracking-[-.05em] md:text-4xl">All the favourites<span className="text-[#d7ff64]">.</span></h2></div><span className="font-mono text-[10px] text-zinc-500">{tracks.length.toString().padStart(2,"0")} TRACKS</span></div>
      <div className="space-y-12">
        {sections.map(section=><div key={section.title} id={"genre-"+section.title} className="scroll-mt-24">
          <div className="mb-4 flex items-end justify-between gap-4"><div><h3 className="text-xl font-extrabold tracking-tight md:text-2xl">{section.title}</h3><p className="mt-1 text-[11px] text-zinc-500">{section.note}</p></div><span className="shrink-0 font-mono text-[9px] tracking-[.18em] text-zinc-600">{section.ids.length.toString().padStart(2,"0")} TRACKS</span></div>
          <div className="grid gap-1 md:grid-cols-2">
            {section.ids.map(id=>{const t=tracks.find(item=>item.id===id)!;const i=tracks.findIndex(item=>item.id===id);return <motion.button layout key={t.id} onClick={()=>selectTrack(t.id)} className={track.id===t.id?"group flex min-w-0 items-center gap-4 rounded-md border border-[#d7ff64]/30 bg-[#d7ff64]/[.07] p-3 text-left":"group flex min-w-0 items-center gap-4 rounded-md border border-transparent p-3 text-left transition hover:border-white/10 hover:bg-white/[.035]"}>
              <span className="w-5 shrink-0 text-center font-mono text-[10px] text-zinc-600">{String(i+1).padStart(2,"0")}</span><span className="h-12 w-12 shrink-0 overflow-hidden rounded-md shadow-lg" style={{background:t.cover}}><span className="grid h-full w-full place-items-center bg-black/10 text-white/85"><AudioLines size={17}/></span></span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold text-zinc-100">{t.title}</span><span className="mt-1 block truncate text-[10px] text-zinc-500">{t.artist}</span></span><span onClick={e=>{e.stopPropagation();toggleLike(t.id);}} className={liked.includes(t.id)?"px-2 text-[#d7ff64]":"px-2 text-zinc-700 transition-colors hover:text-white"}><Heart size={15} fill={liked.includes(t.id)?"currentColor":"none"}/></span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[.07] text-zinc-300 transition group-hover:bg-white group-hover:text-black">{track.id===t.id&&playing?<Pause size={13}/>:<Play size={13} fill="currentColor"/>}</span>
            </motion.button>})}
          </div>
        </div>)}
      </div>
      {likedTracks.length>0&&<p className="mt-7 text-center font-mono text-[9px] uppercase tracking-[.25em] text-zinc-600">{likedTracks.length} saved to your heart</p>}
    </section>

    <section className="relative mx-auto mt-12 min-h-[390px] max-w-[1680px] overflow-hidden border-t border-white/10 bg-[#202020] px-6 py-12 md:px-12 md:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_50%,rgba(211,0,132,.55),transparent_35%),radial-gradient(ellipse_at_72%_80%,rgba(88,30,210,.6),transparent_34%)]"/>
      <div className="relative z-10 max-w-2xl"><p className="font-mono text-[10px] uppercase tracking-[.3em] text-pink-300">Pass it on · SONARA</p><h2 className="mt-5 text-5xl font-black leading-[.98] tracking-[-.055em] md:text-7xl">Music connects people.</h2><p className="mt-2 text-3xl font-light text-zinc-200 md:text-5xl">One song to another.</p><a href="#mixes" className="mt-8 inline-flex items-center gap-3 text-sm font-extrabold uppercase tracking-wide hover:text-pink-300"><ExternalLink size={22}/> Explore the channels</a></div>
      <div className="pointer-events-none absolute -bottom-10 right-[4%] text-[230px] leading-none drop-shadow-[0_20px_45px_rgba(0,0,0,.4)] md:right-[12%] md:text-[330px]" aria-label="Colorful cat illustration">🐈‍⬛</div>
      <div className="pointer-events-none absolute bottom-10 right-[34%] rotate-12 text-7xl text-yellow-300">✦</div><div className="pointer-events-none absolute right-[8%] top-12 -rotate-12 text-7xl text-pink-300">♫</div>
    </section>
    <footer id="about" className="mx-auto max-w-[1680px] border-t border-white/10 px-5 py-8 text-center md:px-8"><p className="font-mono text-[9px] uppercase tracking-[.25em] text-zinc-600">SONARA · Sudhanshu's personal soundtrack · Made for the love of music</p></footer>
    <div className={youtubeOpen?"fixed bottom-[92px] right-4 z-50 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-white/15 bg-[#111] p-3 shadow-2xl transition-opacity":"pointer-events-none fixed bottom-[92px] right-4 z-50 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-white/15 bg-[#111] p-3 opacity-0 shadow-2xl"}>
      <div className="mb-2 flex items-center justify-between"><div><p className="text-xs font-bold">{track.title}</p><p className="text-[10px] text-zinc-500">{track.artist}</p></div><button onClick={()=>setYoutubeOpen(false)} className="text-xs text-zinc-400">HIDE ×</button></div>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black"><div ref={playerMountRef} className={youtubeError!==null?"pointer-events-none h-full w-full opacity-0":"h-full w-full"}/>{youtubeError!==null&&<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#171717] px-5 text-center"><p className="text-sm font-semibold text-white">This video is unavailable</p><p className="max-w-[270px] text-[11px] leading-relaxed text-zinc-400">{youtubeError===100?"The YouTube upload was removed, made private, or is no longer available.":youtubeError===101||youtubeError===150?"The video owner has disabled playback on external websites.":youtubeError===153?"YouTube could not verify the embedding page.":youtubeError===2?"The saved YouTube video ID is invalid.":youtubeError===5?"YouTube's embedded player could not play this video.":"YouTube couldn't play this upload right now."} This is a video-specific issue, not a SONARA account problem.</p><button onClick={next} className="mt-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-black hover:bg-zinc-200">Play next song</button></div>}</div>
      {!youtubeId&&<p className="mt-2 text-xs text-zinc-400">An embedded video hasn't been matched to this song yet.</p>}
    </div>
    <motion.div initial={{y:100,opacity:0}} animate={{y:0,opacity:1}} className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/15 bg-black px-3 py-3 shadow-[0_-12px_45px_rgba(0,0,0,.55)] md:px-6">
      <div className="mx-auto flex max-w-[1680px] items-center gap-3 md:gap-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-sm" style={{background:track.cover}}><AudioLines size={19}/></span>
        <span className="min-w-0 w-36 sm:w-52"><span className="block truncate text-xs font-extrabold">{track.title}</span><span className="mt-1 block truncate text-[10px] text-zinc-500">{track.artist}</span></span>
        <button aria-label="Like current song" onClick={()=>toggleLike(track.id)} className={liked.includes(track.id)?"text-pink-400":"text-zinc-500 hover:text-white"}><Heart size={19} fill={liked.includes(track.id)?"currentColor":"none"}/></button>
        <div className="flex flex-1 items-center justify-center gap-4"><button aria-label="Previous" onClick={previous} className="text-zinc-300 hover:text-white"><SkipBack size={19} fill="currentColor"/></button><button aria-label={playing?"Pause":"Play"} onClick={togglePlayback} className="grid h-11 w-11 place-items-center rounded-full bg-white text-black transition hover:scale-105">{playing?<Pause size={17} fill="currentColor"/>:<Play size={17} fill="currentColor"/>}</button><button aria-label="Next" onClick={next} className="text-zinc-300 hover:text-white"><SkipForward size={19} fill="currentColor"/></button></div>
        <button aria-label="Show or hide video" onClick={()=>setYoutubeOpen(v=>!v)} className="text-zinc-400 hover:text-white"><Youtube size={21}/></button>
      </div>
      <div className="mx-auto mt-2 flex max-w-[1680px] items-center gap-3 px-1">
        <span className="w-9 text-right font-mono text-[9px] text-zinc-500">{formatTime(progress)}</span>
        <input aria-label="Seek song" type="range" min={0} max={Math.max(duration,1)} step={1} value={Math.min(progress,duration||0)} onChange={e=>seek(Number(e.target.value))} className="h-1 min-w-0 flex-1 cursor-pointer accent-white" />
        <span className="w-9 font-mono text-[9px] text-zinc-500">{formatTime(duration)}</span>
      </div>
    </motion.div>
  </main>;
}
