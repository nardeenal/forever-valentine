import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Heart, Radio, ChevronDown, Globe, Feather, Music, Play, Pause, SkipForward, SkipBack, ExternalLink, Film } from "lucide-react";

const loveLetters = [
  {
    country: "Saudi Arabia",
    city: "Medina",
    year: "1948",
    author: "Nour to her beloved",
    excerpt: "The call to prayer echoes across Al-Madinah at dusk, and in every note I hear your name. The date palms sway as if whispering secrets only we understand. I pressed a jasmine petal into this letter \u2014 smell it, and you will find me there.",
    language: "Arabic",
    original: "\u0623\u0646\u062a \u0646\u0648\u0631 \u062d\u064a\u0627\u062a\u064a",
  },
  {
    country: "Turkey",
    city: "Istanbul",
    year: "1953",
    author: "Mehmet to his moonlight",
    excerpt: "The Bosphorus carried your scent tonight \u2014 somewhere between the spice bazaar and the sea. I stood on the Galata Bridge and whispered your name to both continents, so that Europe and Asia would both know you are mine.",
    language: "Turkish",
    original: "Sen benim her\u015feyimsin",
  },
  {
    country: "Palestine",
    city: "Jerusalem",
    year: "1946",
    author: "Mariam to her heart",
    excerpt: "The olive trees on the hillside have stood for centuries, and still they bend toward the sun the way I bend toward you. In the old city walls, I carved our initials where only the stones will remember \u2014 but the stones remember forever.",
    language: "Arabic",
    original: "\u062d\u0628\u064a\u0628\u064a \u0625\u0644\u0649 \u0627\u0644\u0623\u0628\u062f",
  },
  {
    country: "France",
    city: "Paris",
    year: "1924",
    author: "Marguerite to Henri",
    excerpt: "Mon cher, the rain on Rue de Rivoli reminds me of the tears I shed the day you left. Every cobblestone holds the echo of your footsteps, and I wait, as Paris waits for spring.",
    language: "French",
    original: "Mon amour est infini",
  },
  {
    country: "Japan",
    city: "Kyoto",
    year: "1952",
    author: "Yuki to Haruki",
    excerpt: "The cherry blossoms fell like confetti the morning you held my hand by the temple. I pressed one between the pages of your favorite book. It still carries the scent of that April.",
    language: "Japanese",
    original: "Anata wa watashi no subete",
  },
  {
    country: "Brazil",
    city: "Rio de Janeiro",
    year: "1967",
    author: "Isabella to Rafael",
    excerpt: "The samba drums beat in the rhythm of my heart when I think of you. Under the Cristo, I whispered your name and the wind carried it across the bay like a prayer.",
    language: "Portuguese",
    original: "Meu cora\u00e7\u00e3o \u00e9 seu",
  },
  {
    country: "India",
    city: "Jaipur",
    year: "1945",
    author: "Priya to Arjun",
    excerpt: "The jasmine garlands in the market still smell like the evening you placed one around my neck. Every sunset over the Pink City paints the sky in the color of your promise.",
    language: "Hindi",
    original: "Tum meri zindagi ho",
  },
  {
    country: "Italy",
    city: "Florence",
    year: "1938",
    author: "Giulia to Marco",
    excerpt: "From the Ponte Vecchio, I watched the Arno carry my letter downstream. It held three words in every language I know, and all of them meant you. Ti amer\u00f2 per sempre.",
    language: "Italian",
    original: "Sei la mia anima",
  },
  {
    country: "Argentina",
    city: "Buenos Aires",
    year: "1959",
    author: "Valentina to Santiago",
    excerpt: "The tango we danced at La Boca was not just a dance \u2014 it was a conversation between two souls who had been searching for each other across lifetimes. Your hands knew mine already.",
    language: "Spanish",
    original: "Eres mi todo",
  },
  {
    country: "Greece",
    city: "Santorini",
    year: "1933",
    author: "Elena to Dimitri",
    excerpt: "The Aegean is the exact shade of blue that fills me when I hear your voice. I sit on the white steps of Oia, watching the sun disappear into the sea, thinking only of your return.",
    language: "Greek",
    original: "S'agap\u00f3 gia p\u00e1nta",
  },
];

const loveSongs = [
  { title: "La Vie en Rose", artist: "\u00c9dith Piaf", year: "1947", country: "France", youtubeId: "3Ba_WoSZXvw" },
  { title: "At Last", artist: "Etta James", year: "1960", country: "USA", youtubeId: "S-cbOl96RFM" },
  { title: "B\u00e9same Mucho", artist: "Andrea Bocelli", year: "1940", country: "Mexico", youtubeId: "KXDhMIhQXEA" },
  { title: "Ne Me Quitte Pas", artist: "Jacques Brel", year: "1959", country: "Belgium", youtubeId: "a0Bmq5KzheE" },
  { title: "Unchained Melody", artist: "The Righteous Brothers", year: "1965", country: "USA", youtubeId: "qiiyq2xrSI0" },
  { title: "Can\u2019t Help Falling in Love", artist: "Elvis Presley", year: "1961", country: "USA", youtubeId: "vGJTaP6anOU" },
  { title: "Something", artist: "The Beatles", year: "1969", country: "England", youtubeId: "UelDrZ1aFeY" },
  { title: "Seni Seviyorum", artist: "Tarkan", year: "2006", country: "Turkey", youtubeId: "HVL7Y-MBa6I" },
  { title: "Ahwak", artist: "Abdel Halim Hafez", year: "1957", country: "Egypt", youtubeId: "yOjKSPqzqY4" },
  { title: "Make You Feel My Love", artist: "Adele", year: "2008", country: "England", youtubeId: "0put0_a--Ns" },
  { title: "All of Me", artist: "John Legend", year: "2013", country: "USA", youtubeId: "450p7goxZqg" },
  { title: "Wicked Game", artist: "Chris Isaak", year: "1989", country: "USA", youtubeId: "dlJew-Dw87I" },
  { title: "Je T\u2019aime... Moi Non Plus", artist: "Serge Gainsbourg", year: "1969", country: "France", youtubeId: "k3Fa4lOQfbA" },
  { title: "No One", artist: "Alicia Keys", year: "2007", country: "USA", youtubeId: "rywUS-ohqeE" },
  { title: "Enta Omri", artist: "Umm Kulthum", year: "1964", country: "Egypt", youtubeId: "XPGHpBOt5sE" },
  { title: "Sway", artist: "Dean Martin", year: "1954", country: "USA", youtubeId: "bD0aRoMf9UA" },
];

const vintageVideos = [
  {
    title: "The Art of Slow Dancing",
    description: "Couples swaying in a timeless embrace, the world disappearing around them.",
    youtubeId: "E0gMB3yh4gQ",
  },
  {
    title: "Love in Black & White",
    description: "Stolen glances, tender kisses, and the quiet language of love from a golden era.",
    youtubeId: "Y3l2gx78J_E",
  },
  {
    title: "A Vintage Romance",
    description: "Hand-holding walks, gift-giving rituals, and the sweetness of courtship.",
    youtubeId: "1bGOgY1CmiU",
  },
];

const editorialPhrases = [
  "You are every tune, N.",
  "Every love poem was a rehearsal for your name.",
  "The world loved in a thousand tongues, and all of them were saying you.",
  "M found N, and the universe finally made sense.",
  "You are the postscript in every love letter ever written.",
  "Before I met you, love was just a word. Now it is an address.",
  "From Turkey to Medina, the heart always knew the way.",
];

function Monogram() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay: 0.8 }}
      className="inline-flex items-center gap-2"
    >
      <span className="font-serif text-2xl sm:text-3xl text-white/80 italic">M</span>
      <span className="text-red-500/60 font-serif text-lg">&</span>
      <span className="font-serif text-2xl sm:text-3xl text-white/80 italic">N</span>
    </motion.div>
  );
}

function LetterCard({ letter, index }: { letter: typeof loveLetters[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotate: isEven ? -1 : 1 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: isEven ? -0.5 : 0.5 } : {}}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
      data-testid={`letter-card-${index}`}
    >
      <div className={`border p-6 sm:p-8 md:p-10 relative overflow-visible ${
        letter.country === "Saudi Arabia" || letter.country === "Turkey" || letter.country === "Palestine"
          ? "border-red-600/25 bg-red-950/5"
          : "border-white/10"
      }`}>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent" />

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-red-500/80">
            {letter.country}
          </span>
          <span className="w-px h-3 bg-white/20" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
            {letter.city}, {letter.year}
          </span>
          {(letter.country === "Saudi Arabia" || letter.country === "Turkey" || letter.country === "Palestine") && (
            <span className="font-mono text-[8px] tracking-[0.2em] text-red-400/40 ml-auto">
              M &hearts; N
            </span>
          )}
        </div>

        <p className="font-serif text-base sm:text-lg md:text-xl leading-relaxed text-white/80 mb-6 italic">
          &ldquo;{letter.excerpt}&rdquo;
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40">
            {letter.author}
          </span>
          <span className="font-serif text-sm italic text-red-400/60">
            {letter.original}
          </span>
        </div>

        <div className="absolute -top-3 -right-3 w-6 h-6 border border-red-600/30 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
    </motion.div>
  );
}

function SongRow({ song, index, isPlaying, onPlay }: {
  song: typeof loveSongs[0];
  index: number;
  isPlaying: boolean;
  onPlay: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={`flex items-center gap-4 py-3 border-b border-white/5 group cursor-pointer transition-colors duration-300 ${
        isPlaying ? "bg-red-950/20 border-red-600/10" : ""
      }`}
      onClick={onPlay}
      data-testid={`song-row-${index}`}
    >
      <span className="font-mono text-[10px] text-white/20 w-6 text-right flex-shrink-0">
        {isPlaying ? (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="flex items-center justify-end"
          >
            <div className="w-2 h-2 rounded-full bg-red-500" />
          </motion.div>
        ) : (
          String(index + 1).padStart(2, "0")
        )}
      </span>
      <div className="flex-shrink-0 w-6 flex items-center justify-center">
        {isPlaying ? (
          <Pause className="w-3 h-3 text-red-400" />
        ) : (
          <Play className="w-3 h-3 text-white/30 group-hover:text-red-400 transition-colors" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <span className={`font-serif text-sm sm:text-base transition-colors duration-300 ${
          isPlaying ? "text-red-400" : "text-white/80 group-hover:text-red-400"
        }`}>
          {song.title}
        </span>
      </div>
      <span className="font-mono text-[10px] text-white/30 hidden sm:block flex-shrink-0">
        {song.artist}
      </span>
      <span className="font-mono text-[10px] text-white/15 hidden sm:block flex-shrink-0">
        {song.country}
      </span>
      <span className="font-mono text-[10px] text-white/15 flex-shrink-0">
        {song.year}
      </span>
    </motion.div>
  );
}

function FloatingText({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.15, 0] }}
      transition={{ duration: 8, delay, repeat: Infinity, repeatDelay: 4 }}
      className="absolute font-serif italic text-white/10 pointer-events-none select-none whitespace-nowrap"
      style={{
        top: `${15 + Math.random() * 70}%`,
        left: `${5 + Math.random() * 85}%`,
        fontSize: `${14 + Math.random() * 18}px`,
        transform: `rotate(${-5 + Math.random() * 10}deg)`,
      }}
    >
      {text}
    </motion.div>
  );
}

function VideoCard({ video, index }: { video: typeof vintageVideos[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.2 }}
      className="relative"
      data-testid={`video-card-${index}`}
    >
      <div className="border border-white/10 overflow-hidden">
        <div className="relative aspect-video bg-black">
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title={video.title}
            />
          ) : (
            <div
              className="absolute inset-0 cursor-pointer group"
              onClick={() => setPlaying(true)}
            >
              <img
                src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-80 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center bg-black/30 backdrop-blur-sm"
                >
                  <Play className="w-6 h-6 text-white/80 ml-1" />
                </motion.div>
              </div>
            </div>
          )}
        </div>
        <div className="p-4 sm:p-6">
          <h3 className="font-serif text-lg sm:text-xl text-white/80 mb-2">{video.title}</h3>
          <p className="font-mono text-[10px] text-white/30 leading-relaxed">{video.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [currentSong, setCurrentSong] = useState<number | null>(null);
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);

  const finalInView = useInView(finalRef, { once: true, margin: "-200px" });

  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.06], [1, 0.96]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPhrase((p) => (p + 1) % editorialPhrases.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (finalInView) {
      const timeout = setTimeout(() => setRevealed(true), 1500);
      return () => clearTimeout(timeout);
    }
  }, [finalInView]);

  const handlePlaySong = useCallback((index: number) => {
    if (currentSong === index) {
      setCurrentSong(null);
      setIsPlayerVisible(false);
    } else {
      setCurrentSong(index);
      setIsPlayerVisible(true);
    }
  }, [currentSong]);

  const handleNextSong = useCallback(() => {
    setCurrentSong((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % loveSongs.length;
    });
  }, []);

  const handlePrevSong = useCallback(() => {
    setCurrentSong((prev) => {
      if (prev === null) return loveSongs.length - 1;
      return (prev - 1 + loveSongs.length) % loveSongs.length;
    });
  }, []);

  const floatingWords = [
    "amour", "love", "amore", "liebe", "amor", "a\u015fk",
    "\u062d\u0628", "cinta", "ishq", "eros", "sarang", "pyar",
    "M & N", "mahal", "k\u00e4rlek", "sevgi",
  ];

  return (
    <div ref={containerRef} className="relative bg-[#0a0a0a] min-h-screen" data-testid="home-page">
      {/* Floating ambient words */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {floatingWords.map((word, i) => (
          <FloatingText key={word} text={word} delay={i * 1.5} />
        ))}
      </div>

      {/* ==================== YOUTUBE AUDIO PLAYER (hidden, for seamless music) ==================== */}
      {currentSong !== null && (
        <div className="fixed -left-[9999px] -top-[9999px] w-0 h-0 overflow-hidden" aria-hidden="true">
          <iframe
            key={currentSong}
            src={`https://www.youtube.com/embed/${loveSongs[currentSong].youtubeId}?autoplay=1&loop=0&rel=0`}
            allow="autoplay; encrypted-media"
            title="Now Playing"
            width="1"
            height="1"
          />
        </div>
      )}

      {/* ==================== STICKY MUSIC PLAYER BAR ==================== */}
      <AnimatePresence>
        {isPlayerVisible && currentSong !== null && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-t border-white/5"
            data-testid="music-player"
          >
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevSong}
                  className="p-1 text-white/40 hover:text-white/80 transition-colors"
                  data-testid="button-prev-song"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handlePlaySong(currentSong)}
                  className="p-2 text-red-400 hover:text-red-300 transition-colors"
                  data-testid="button-pause-song"
                >
                  <Pause className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSong}
                  className="p-1 text-white/40 hover:text-white/80 transition-colors"
                  data-testid="button-next-song"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-serif text-sm text-white/80 truncate">
                  {loveSongs[currentSong].title}
                </div>
                <div className="font-mono text-[9px] text-white/30 truncate">
                  {loveSongs[currentSong].artist} &middot; {loveSongs[currentSong].country}, {loveSongs[currentSong].year}
                </div>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [3, 6 + Math.random() * 10, 3] }}
                    transition={{
                      duration: 0.6 + Math.random() * 0.4,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className="w-[2px] bg-red-500/50 rounded-full"
                    style={{ minHeight: 3 }}
                  />
                ))}
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${loveSongs[currentSong].youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-white/20 hover:text-white/50 transition-colors"
                data-testid="link-youtube"
              >
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== HERO SECTION ==================== */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
        data-testid="section-hero"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-800/8 rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="relative z-10 text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="mb-6"
          >
            <Monogram />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="mb-8"
          >
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.5em] uppercase text-red-500/60">
              Volume I &mdash; An Eternal Edition
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight leading-[0.9] mb-6"
          >
            <span className="block text-white">Forever</span>
            <span className="block text-red-500 italic">Valentine</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto my-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.6 }}
            className="font-serif text-base sm:text-lg md:text-xl text-white/50 italic max-w-xl mx-auto leading-relaxed"
          >
            A love letter from every corner of the world.
            <br />
            From Istanbul to Al-Madinah, and every heartbeat in between.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-white/20 mx-auto" />
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="absolute top-6 left-6 sm:top-10 sm:left-10">
          <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/15">
            Est. The Day M Met N
          </div>
        </div>
        <div className="absolute top-6 right-6 sm:top-10 sm:right-10">
          <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/15">
            Issue No. &infin;
          </div>
        </div>
        <div className="absolute bottom-10 left-6 sm:left-10">
          <div className="font-mono text-[9px] tracking-[0.2em] text-white/10">
            All the love in the world, printed for you alone.
          </div>
        </div>
        <div className="absolute bottom-10 right-6 sm:right-10">
          <div className="font-mono text-[9px] tracking-[0.2em] text-red-500/10">
            M &hearts; N
          </div>
        </div>
      </motion.section>

      {/* ==================== EDITORIAL DIVIDER ==================== */}
      <section className="relative py-20 px-4" data-testid="section-divider-1">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center gap-4 justify-center mb-8">
            <div className="h-px w-16 bg-red-600/30" />
            <Feather className="w-4 h-4 text-red-500/40" />
            <div className="h-px w-16 bg-red-600/30" />
          </div>
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-white/60 italic leading-relaxed">
            &ldquo;Love has been written in every language,<br />
            spoken in every accent,<br />
            and it always sounds like <span className="text-red-400">you</span>.&rdquo;
          </p>
          <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/15 mt-8">
            From the shores of the Mediterranean to the minarets of Medina
          </p>
        </div>
      </section>

      {/* ==================== LOVE LETTERS SECTION ==================== */}
      <section className="relative py-20 sm:py-32 px-4" data-testid="section-letters">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 sm:mb-24">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Globe className="w-4 h-4 text-red-500/60" />
              <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/60">
                Love Letters from the World
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[0.95]">
                Dispatches<br />
                <span className="italic text-red-400/80">from the Heart</span>
              </h2>
              <p className="font-mono text-[10px] tracking-wide text-white/25 max-w-xs leading-relaxed pb-2">
                Love letters discovered across continents and centuries. From ancient olive groves to moonlit minarets. Each one proof that the heart speaks one universal language.
              </p>
            </div>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-white/10 via-red-600/20 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {loveLetters.map((letter, i) => (
              <LetterCard key={i} letter={letter} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== EDITORIAL QUOTE BREAK ==================== */}
      <section className="relative py-24 sm:py-32 px-4 overflow-hidden" data-testid="section-quote">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-white/5" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-white/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/5 rounded-full blur-[200px]" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="font-serif text-[120px] sm:text-[200px] text-red-600/5 leading-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            &ldquo;
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentPhrase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
              className="relative z-10 font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white/70 italic leading-snug"
            >
              {editorialPhrases[currentPhrase]}
            </motion.p>
          </AnimatePresence>
        </div>
      </section>

      {/* ==================== RADIO / MUSIC SECTION ==================== */}
      <section className="relative py-20 sm:py-32 px-4" data-testid="section-radio">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 sm:mb-20">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Radio className="w-4 h-4 text-red-500/60" />
              <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/60">
                The Love Frequency
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[0.95] mb-6">
              Radio<br />
              <span className="italic text-red-400/80">Valentine</span>
            </h2>
            <p className="font-mono text-[10px] text-white/25 tracking-wide max-w-md mb-6">
              Click any song to play. Love songs from France, Turkey, Egypt, the Americas, and beyond &mdash; because love speaks every language.
            </p>
            <div className="h-px w-full bg-gradient-to-r from-white/10 via-red-600/20 to-transparent mb-8" />

            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex items-center gap-1">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: currentSong !== null ? [4, 8 + Math.random() * 20, 4] : [4, 4, 4] }}
                    transition={{
                      duration: 0.8 + Math.random() * 0.6,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }}
                    className="w-[2px] bg-red-500/60 rounded-full"
                    style={{ minHeight: 4 }}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-red-500/40 tracking-wider">
                {currentSong !== null ? "NOW PLAYING" : "SELECT A SONG"}
              </span>
              {currentSong !== null && (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-red-500"
                />
              )}
            </div>
          </div>

          <div className="mb-12">
            {loveSongs.map((song, i) => (
              <SongRow
                key={i}
                song={song}
                index={i}
                isPlaying={currentSong === i}
                onPlay={() => handlePlaySong(i)}
              />
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="text-center"
            >
              <p className="font-serif text-lg sm:text-xl md:text-2xl text-white/50 italic leading-relaxed mb-4">
                &ldquo;Because every love song has you in it,
              </p>
              <p className="font-serif text-lg sm:text-xl md:text-2xl text-white/50 italic leading-relaxed mb-2">
                because all the tunes resemble you.&rdquo;
              </p>
              <p className="font-mono text-[9px] text-red-500/20 tracking-[0.3em] uppercase mt-4 mb-8">
                &mdash; M, to N, always
              </p>
              <div className="flex items-center gap-3 justify-center">
                <div className="h-px w-8 bg-red-600/30" />
                <Music className="w-3 h-3 text-red-500/30" />
                <div className="h-px w-8 bg-red-600/30" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== VINTAGE VIDEO SECTION ==================== */}
      <section className="relative py-20 sm:py-32 px-4" data-testid="section-videos">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 sm:mb-20">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Film className="w-4 h-4 text-red-500/60" />
              <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/60">
                Cinema of the Heart
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[0.95] mb-6">
              Reels of<br />
              <span className="italic text-red-400/80">Romance</span>
            </h2>
            <p className="font-mono text-[10px] text-white/25 tracking-wide max-w-md mb-6">
              Love as it was captured in a gentler time. Slow dances, stolen kisses, hand-holding, and the tender gestures that never go out of style.
            </p>
            <div className="h-px w-full bg-gradient-to-r from-white/10 via-red-600/20 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {vintageVideos.map((video, i) => (
              <VideoCard key={i} video={video} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="text-center mt-12 pt-8 border-t border-white/5"
          >
            <p className="font-serif text-lg sm:text-xl text-white/30 italic">
              Some gestures are timeless &mdash; like the way M reaches for N&rsquo;s hand.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== EVERY DAY IS LOVE SECTION ==================== */}
      <section className="relative py-24 sm:py-40 px-4" data-testid="section-everyday">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                number: "365",
                label: "Days of loving you",
                sub: "Every sunrise is a love letter",
              },
              {
                number: "8,760",
                label: "Hours you fill my thoughts",
                sub: "Not a single one wasted",
              },
              {
                number: "\u221E",
                label: "Reasons you are the one",
                sub: "And counting, always counting",
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="text-center"
                data-testid={`stat-${i}`}
              >
                <div className="font-serif text-5xl sm:text-6xl md:text-7xl text-red-500/60 mb-4">
                  {stat.number}
                </div>
                <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/60 mb-2">
                  {stat.label}
                </div>
                <div className="font-serif text-sm italic text-white/25">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== M & N PERSONAL SECTION ==================== */}
      <section className="relative py-24 sm:py-32 px-4" data-testid="section-mn">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-900/5 rounded-full blur-[200px]" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          >
            <div className="font-serif text-7xl sm:text-8xl md:text-9xl text-white/5 leading-none mb-8 select-none">
              M&amp;N
            </div>
            <div className="space-y-4">
              <p className="font-serif text-xl sm:text-2xl md:text-3xl text-white/60 italic leading-relaxed">
                Two letters. Two cities. Two hearts
                <br />
                that crossed continents to find each other.
              </p>
              <div className="flex items-center gap-6 justify-center mt-8">
                <div className="text-center">
                  <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-red-500/40 mb-1">From</div>
                  <div className="font-serif text-lg sm:text-xl text-white/40 italic">Istanbul</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-px w-8 bg-red-600/20" />
                  <Heart className="w-3 h-3 text-red-500/30 fill-red-500/30" />
                  <div className="h-px w-8 bg-red-600/20" />
                </div>
                <div className="text-center">
                  <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-red-500/40 mb-1">To</div>
                  <div className="font-serif text-lg sm:text-xl text-white/40 italic">Al-Madinah</div>
                </div>
              </div>
              <p className="font-mono text-[9px] text-white/15 tracking-[0.3em] uppercase mt-8">
                Where Turkey meets Arabia, love wrote its finest chapter
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== WORLDWIDE LOVE TICKER ==================== */}
      <section className="relative py-12 overflow-hidden" data-testid="section-ticker">
        <div className="border-y border-white/5 py-4">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-8">
                {[
                  "Je t'aime", "Ti amo", "Ich liebe dich", "Te quiero",
                  "Seni seviyorum", "\u0623\u062d\u0628\u0643", "Eu te amo",
                  "\u611b\u3057\u3066\u308B", "\u6211\u7231\u4f60", "Saranghae",
                  "S'agap\u00f3", "Kocham ci\u0119",
                  "Nakupenda", "Mahal kita", "M & N",
                ].map((phrase, i) => (
                  <span key={`${setIndex}-${i}`} className="flex items-center gap-8">
                    <span className={`font-serif text-lg sm:text-xl italic ${
                      phrase === "M & N" ? "text-red-500/30" : "text-white/15"
                    }`}>{phrase}</span>
                    <Heart className="w-2.5 h-2.5 text-red-600/20 fill-red-600/20 flex-shrink-0" />
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== FINAL QUESTION SECTION ==================== */}
      <section
        ref={finalRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-32"
        data-testid="section-final"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-red-900/8 rounded-full blur-[200px]" />
          <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-red-800/6 rounded-full blur-[180px]" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-red-500/40 mb-12">
              The question that echoes from Istanbul to Medina
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1 }}
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light text-white leading-[0.95] mb-4">
              Will you be
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1.5 }}
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light leading-[0.95] mb-4">
              my <span className="italic text-red-500">forever</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 2 }}
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light text-white leading-[0.95]">
              Valentine?
            </h2>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 2.8 }}
            className="w-48 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto my-12"
          />

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5 }}
                className="space-y-8"
              >
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Heart className="w-10 h-10 text-red-500 mx-auto fill-red-500/80" />
                </motion.div>

                <p className="font-serif text-lg sm:text-xl text-white/40 italic max-w-md mx-auto">
                  Every love letter, every song, every whisper from Istanbul to Al-Madinah &mdash; they were all leading here. To this moment. To us.
                </p>

                <div className="mt-6">
                  <Monogram />
                  <p className="font-mono text-[9px] text-red-500/25 tracking-[0.4em] uppercase mt-4">
                    Forever &amp; always, across every border
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className={`relative py-16 px-4 border-t border-white/5 ${isPlayerVisible ? "pb-28" : ""}`} data-testid="footer">
        <div className="max-w-4xl mx-auto text-center">
          <div className="font-serif text-2xl sm:text-3xl italic text-white/20 mb-4">
            Forever & Always
          </div>
          <div className="font-serif text-lg italic text-red-500/15 mb-8">
            M & N
          </div>
          <div className="flex items-center gap-3 justify-center mb-8">
            <div className="h-px w-12 bg-red-600/20" />
            <Heart className="w-3 h-3 text-red-600/30 fill-red-600/30" />
            <div className="h-px w-12 bg-red-600/20" />
          </div>
          <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/15">
            Written with love, in every language, for you alone.
          </p>
        </div>
      </footer>

      {/* ==================== SIDE EDITORIAL MARKERS ==================== */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-white/10" />
        <span className="font-mono text-[8px] tracking-[0.3em] text-white/15 rotate-[-90deg] whitespace-nowrap">
          M &hearts; N
        </span>
        <div className="w-px h-16 bg-white/10" />
      </div>

      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-red-600/10" />
        <span className="font-mono text-[8px] tracking-[0.3em] text-red-500/15 rotate-90 whitespace-nowrap">
          LOVE EDITION
        </span>
        <div className="w-px h-16 bg-red-600/10" />
      </div>
    </div>
  );
}
