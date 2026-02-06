import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Heart, Radio, ChevronDown, Globe, Feather, Music, Play, Pause, SkipForward, SkipBack, ExternalLink, Cloud, Send, PenLine, Infinity as InfinityIcon, Sparkles } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { LoveLetter as SubmittedLetter } from "@shared/schema";


const loveLetters = [
  {
    country: "Arabia",
    city: "Najd",
    year: "688",
    author: "Qays ibn al-Mulawwah (Majnun Layla)",
    excerpt: "I pass by the walls, the walls of Layla, and I kiss this wall and that wall. It is not love of the walls that has enraptured my heart, but of the one who dwells within.",
    source: "Diwan Majnun Layla, 7th century \u2014 Najd, Arabia",
    language: "Arabic",
    original: "\u0623\u0645\u0631\u0651\u064f \u0639\u0644\u0649 \u0627\u0644\u062f\u064a\u0627\u0631 \u062f\u064a\u0627\u0631 \u0644\u064a\u0644\u0649",
  },
  {
    country: "Arabia",
    city: "Najd",
    year: "580",
    author: "Antarah ibn Shaddad to Ablah",
    excerpt: "After being close to her, I can never content myself. My love for her will remain unchanged, undiminished, nor will I ever stop thinking of her. You have occupied in my heart the place of the honored loved one \u2014 so do not think otherwise than this, that you are my beloved.",
    source: "Mu\u2019allaqat (The Hanging Poems), 6th century",
    language: "Arabic",
    original: "\u0648\u0644\u0642\u062f \u0630\u0643\u0631\u062a\u0643 \u0648\u0627\u0644\u0631\u0645\u0627\u062d \u0646\u0648\u0627\u0647\u0644 \u0645\u0646\u0651\u064a",
  },
  {
    country: "Turkey",
    city: "Istanbul",
    year: "1945",
    author: "Naz\u0131m Hikmet",
    excerpt: "The most beautiful sea hasn\u2019t been crossed yet. The most beautiful child hasn\u2019t grown up yet. Our most beautiful days we haven\u2019t seen yet. And the most beautiful words I wanted to tell you \u2014 I haven\u2019t said yet.",
    source: "\u201cThe Most Beautiful Sea\u201d (G\u00fczel Deniz)",
    language: "Turkish",
    original: "S\u00f6ylemek istedi\u011fim en g\u00fczel s\u00f6z\u00fc hen\u00fcz s\u00f6ylemedim sana",
  },
  {
    country: "Palestine",
    city: "Haifa",
    year: "1986",
    author: "Mahmoud Darwish",
    excerpt: "We have on this earth what makes life worth living: April\u2019s hesitation, the aroma of bread at dawn, a woman\u2019s point of view about men, the works of Aeschylus, and the beginning of love.",
    source: "\u201cOn This Earth\u201d (\u0639\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636), 1986",
    language: "Arabic",
    original: "\u0639\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636 \u0645\u0627 \u064a\u0633\u062a\u062d\u0642 \u0627\u0644\u062d\u064a\u0627\u0629",
  },
  {
    country: "Syria",
    city: "Damascus",
    year: "1970",
    author: "Nizar Qabbani",
    excerpt: "Light is more important than the lantern, the poem more important than the notebook, and the kiss more important than the lips.",
    source: "\u201cLight and the Lantern\u201d, Arabian Love Poems",
    language: "Arabic",
    original: "\u0627\u0644\u0636\u0648\u0621 \u0623\u0647\u0645 \u0645\u0646 \u0627\u0644\u0645\u0635\u0628\u0627\u062d",
  },
  {
    country: "France",
    city: "Nice",
    year: "1796",
    author: "Napol\u00e9on Bonaparte to Jos\u00e9phine",
    excerpt: "I have not spent a day without loving you; I have not spent a night without clasping you in my arms. Ever since I left you, I have been sad. My life is a perpetual nightmare. I am only happy when by your side.",
    source: "Letter from Nice, March 1796",
    language: "French",
    original: "Je n\u2019ai pas pass\u00e9 un jour sans t\u2019aimer",
  },
  {
    country: "Austria",
    city: "Teplitz",
    year: "1812",
    author: "Ludwig van Beethoven",
    excerpt: "My angel, my all, my very self. I can only live, either altogether with you or not at all. Even when I am in bed my thoughts rush to you. Ever thine. Ever mine. Ever ours.",
    source: "Letter to his \u201cImmortal Beloved,\u201d July 1812",
    language: "German",
    original: "Ewig dein. Ewig mein. Ewig uns.",
  },
  {
    country: "Mexico",
    city: "Coyoac\u00e1n",
    year: "1940",
    author: "Frida Kahlo to Diego Rivera",
    excerpt: "Diego my love \u2014 remember that once you finish the fresco we will be together forever once and for all, without arguments or anything, only to love one another. Behave yourself and do everything that Emmy Lou tells you. I adore you more than ever. Your girl, Frida.",
    source: "Letter, 1940 \u2014 Smithsonian Archives",
    language: "Spanish",
    original: "Te adoro m\u00e1s que nunca. Tu ni\u00f1a, Frida.",
  },
  {
    country: "England",
    city: "Hampstead",
    year: "1819",
    author: "John Keats to Fanny Brawne",
    excerpt: "I cannot exist without you. I am forgetful of everything but seeing you again \u2014 my Life seems to stop there \u2014 I see no further. You have absorb\u2019d me. I have been astonished that men could die Martyrs for religion \u2014 I shudder no more. Love is my religion \u2014 I could die for that.",
    source: "Letters, October 1819",
    language: "English",
    original: "Love is my religion \u2014 I could die for that.",
  },
  {
    country: "England",
    city: "London",
    year: "1845",
    author: "Elizabeth Barrett to Robert Browning",
    excerpt: "How do I love thee? Let me count the ways. I love thee to the depth and breadth and height my soul can reach, when feeling out of sight for the ends of being and ideal grace. I love thee with the breath, smiles, tears, of all my life.",
    source: "Sonnets from the Portuguese, XLIII",
    language: "English",
    original: "How do I love thee? Let me count the ways.",
  },
  {
    country: "Persia",
    city: "Konya",
    year: "1260",
    author: "Jalal ad-Din Rumi",
    excerpt: "The minute I heard my first love story, I started looking for you, not knowing how blind that was. Lovers don\u2019t finally meet somewhere. They\u2019re in each other all along.",
    source: "Masnavi-ye-Ma\u2019navi, Book III",
    language: "Persian",
    original: "\u0639\u0627\u0634\u0642\u0627\u0646 \u062f\u0631 \u0622\u062e\u0631 \u062c\u0627\u06cc\u06CC \u0628\u0647 \u0647\u0645 \u0646\u0645\u06CC\u200C\u0631\u0633\u0646\u062f",
  },
  {
    country: "France",
    city: "Paris",
    year: "1132",
    author: "H\u00e9lo\u00efse to Ab\u00e9lard",
    excerpt: "If Augustus, Emperor of the whole world, thought fit to honor me with marriage, it would be dearer and more honorable to me to be called not his Empress but your whore. For it is not by being richer or more powerful that a man becomes better \u2014 it is by love alone.",
    source: "Letters of Ab\u00e9lard and H\u00e9lo\u00efse, c. 1132",
    language: "Latin",
    original: "Non concupiscentiam tuam sed te solam quaerebam.",
  },
];

const loveSongs = [
  { title: "La Vie en Rose", artist: "\u00c9dith Piaf", year: "1947", country: "France", youtubeId: "3Ba_WoSZXvw" },
  { title: "Enta Omri", artist: "Umm Kulthum", year: "1964", country: "Egypt", youtubeId: "6YjW05dqec8" },
  { title: "\u015e\u0131mar\u0131k", artist: "Tarkan", year: "1997", country: "Turkey", youtubeId: "cpp69ghR1IM" },
  { title: "B\u00e9same Mucho", artist: "Andrea Bocelli", year: "2006", country: "Mexico", youtubeId: "fTxcrjBGves" },
  { title: "Melody", artist: "Kouji Tamaki", year: "1996", country: "Japan", youtubeId: "DsjLCTZBRC8" },
  { title: "Ne Me Quitte Pas", artist: "Jacques Brel", year: "1959", country: "Belgium", youtubeId: "0k63grkip5I" },
  { title: "Ahwak", artist: "Abdel Halim Hafez", year: "1957", country: "Egypt", youtubeId: "Od6LJhVvNOI" },
  { title: "Con Te Partir\u00f2", artist: "Andrea Bocelli", year: "1995", country: "Italy", youtubeId: "nVUHHW1tJYA" },
  { title: "Tum Hi Ho", artist: "Arijit Singh", year: "2013", country: "India", youtubeId: "Umqb9KENgmk" },
  { title: "Garota de Ipanema", artist: "Tom Jobim & Astrud Gilberto", year: "1964", country: "Brazil", youtubeId: "KJzBxJ8ExRk" },
  { title: "Unchained Melody", artist: "The Righteous Brothers", year: "1965", country: "USA", youtubeId: "qiiyq2xrSI0" },
  { title: "Ana La Habibi", artist: "Fairuz", year: "1975", country: "Lebanon", youtubeId: "OYKlK39Il50" },
  { title: "Sabor a M\u00ed", artist: "\u00c1lvaro Carrillo", year: "1959", country: "Mexico", youtubeId: "_MGhcaT1HSM" },
  { title: "Wicked Game", artist: "Chris Isaak", year: "1989", country: "USA", youtubeId: "dlJew-Dw87I" },
  { title: "Eu Sei Que Vou Te Amar", artist: "Tom Jobim & Vin\u00edcius", year: "1959", country: "Brazil", youtubeId: "ATo7WYDWTpI" },
  { title: "Quizas Quizas Quizas", artist: "Nat King Cole", year: "1958", country: "Cuba", youtubeId: "rDGgUGBD-90" },
];

const loveAsArt = [
  {
    artists: "Marina Abramovi\u0107 & Ulay",
    work: "The Artist Is Present",
    year: "2010",
    medium: "Performance Art",
    story: "They were lovers and artistic partners for 12 years. When it ended, they walked the Great Wall of China from opposite ends \u2014 2,500 km each \u2014 to meet in the middle and say goodbye. Twenty-two years later, Ulay appeared unannounced at her MoMA performance. She had sat in silence with 1,000 strangers. When she opened her eyes and saw him, she broke her own rules \u2014 reached across the table and held his hands. Neither spoke. The audience wept.",
    quote: "\u201cI never break my rules. I broke my rules.\u201d",
    tag: "736 hours of silence, broken by one face",
  },
  {
    artists: "Patti Smith & Robert Mapplethorpe",
    work: "Just Kids / Horses",
    year: "1967\u20131989",
    medium: "Photography, Music, Memoir",
    story: "They met in Brooklyn when she was twenty. They shared pencils, slept on the same mattress, stole food together, and made art on the floor. He shot the Horses album cover \u2014 her in a white shirt, androgynous and defiant \u2014 that launched both their careers. When he was dying, he made her promise to write their story. She kept that promise twenty years later with Just Kids.",
    quote: "\u201cWe would make art together, with or without the rest of the world.\u201d",
    tag: "A promise kept across two decades",
  },
  {
    artists: "Frida Kahlo & Diego Rivera",
    work: "Diego and I",
    year: "1929\u20131954",
    medium: "Painting",
    story: "She first saw him painting a mural when she was fifteen. They married, divorced, remarried. She painted his face on her forehead \u2014 not beside her, inside her. In her diary she wrote: \u201cDiego = my husband, my friend, my mother, my father, my son, me, the universe.\u201d Her last public act was attending a political rally in a wheelchair he pushed. She died ten days later.",
    quote: "\u201cTwo great accidents in my life: the crash, and Diego Rivera.\u201d",
    tag: "Love as self-portrait",
  },
  {
    artists: "Alex Turner & Alexa Chung",
    work: "The Lost Valentine",
    year: "2008",
    medium: "Handwritten Letter",
    story: "The Arctic Monkeys frontman wrote her a Valentine\u2019s card she accidentally left in a bar. Someone found it and sold it to a tabloid. The whole world read his private words: \u201cMy mouth hasn\u2019t shut up about you since you kissed it. The idea that you may kiss it again is stuck in my brain, which hasn\u2019t stopped thinking about you since, well, before any kiss.\u201d When asked if he was upset, he said: \u201cThat\u2019s the truth. I couldn\u2019t give a shit.\u201d",
    quote: "\u201cMy mouth hasn\u2019t shut up about you since you kissed it.\u201d",
    tag: "Punk honesty, accidentally published",
  },
  {
    artists: "Yoko Ono & John Lennon",
    work: "Bed-Ins for Peace",
    year: "1969",
    medium: "Performance Art, Music",
    story: "They turned their honeymoon into a protest. For two weeks they stayed in bed at the Amsterdam Hilton, inviting the world\u2019s press to photograph them \u2014 not making love, but making a point. They posed nude for an album cover, wrote songs in bed, and spent their marriage proving that love and protest are the same act. He wrote \u201cWoman\u201d for her. She made art the world wasn\u2019t ready for.",
    quote: "\u201cWar is over, if you want it.\u201d",
    tag: "Honeymoon as revolution",
  },
  {
    artists: "Sophie Calle",
    work: "Take Care of Yourself",
    year: "2007",
    medium: "Conceptual Art",
    story: "A lover ended their relationship by email. The last line read: \u201cTake care of yourself.\u201d So she did. She gave the letter to 107 women \u2014 a lawyer, a sharpshooter, a crossword maker, a clairvoyant, a Talmudic scholar \u2014 and asked each to interpret it through her profession. One translated it into code. One shot it full of holes. She turned one man\u2019s cowardice into an act of collective female solidarity.",
    quote: "\u201cHe said take care of yourself. So I asked 107 women to do it for me.\u201d",
    tag: "Heartbreak as collective art",
  },
  {
    artists: "Tracey Emin",
    work: "My Bed",
    year: "1998",
    medium: "Installation",
    story: "After a devastating breakup, she spent four days in bed, unable to move. When she finally stood up, she looked at what was left \u2014 empty bottles, stained sheets, a pregnancy test \u2014 and called it art. She exhibited the bed exactly as it was at the Tate. The world argued about whether it was genius or trash. It sold for \u00A32.5 million. She never cleaned it up. She never apologized.",
    quote: "\u201cEveryone I have ever slept with.\u201d",
    tag: "Aftermath as masterpiece",
  },
];

const editorialPhrases = [
  "\u201cEver thine. Ever mine. Ever ours.\u201d \u2014 Beethoven",
  "\u201cLove is my religion \u2014 I could die for that.\u201d \u2014 John Keats",
  "\u201cLovers don\u2019t finally meet somewhere. They\u2019re in each other all along.\u201d \u2014 Rumi",
  "\u201cThe most beautiful words I wanted to tell you \u2014 I haven\u2019t said yet.\u201d \u2014 Naz\u0131m Hikmet",
  "\u201cThe kiss is more important than the lips.\u201d \u2014 Nizar Qabbani",
  "\u201cHow do I love thee? Let me count the ways.\u201d \u2014 Elizabeth Barrett Browning",
  "\u201cWe have on this earth what makes life worth living.\u201d \u2014 Mahmoud Darwish",
  "\u201cYou are the cloud I\u2019ve been searching for across every sky.\u201d \u2014 N, to M",
];

function Monogram() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay: 0.8 }}
      className="inline-flex items-center gap-2"
    >
      <span className="font-serif text-2xl sm:text-3xl text-white/80 italic">N</span>
      <span className="text-red-500/60 font-serif text-lg">&</span>
      <span className="font-serif text-2xl sm:text-3xl text-white/80 italic">M</span>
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
      <div className="border border-white/10 p-6 sm:p-8 md:p-10 relative overflow-visible">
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
        </div>

        <p className="font-serif text-base sm:text-lg md:text-xl leading-relaxed text-white/80 mb-6 italic">
          &ldquo;{letter.excerpt}&rdquo;
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40">
              {letter.author}
            </span>
            <span className="font-mono text-[9px] tracking-[0.1em] text-white/20">
              {letter.source}
            </span>
          </div>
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

function ArtLoveCard({ item, index }: { item: typeof loveAsArt[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1 }}
      className="relative group"
      data-testid={`art-love-${index}`}
    >
      <div className="border border-white/10 p-6 sm:p-8 md:p-10 relative overflow-visible">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-red-500/70">
            {item.medium}
          </span>
          <span className="w-px h-3 bg-white/15" />
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/25">
            {item.year}
          </span>
          <span className="font-mono text-[7px] tracking-[0.2em] text-red-400/25 ml-auto hidden sm:block">
            {item.tag}
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-white/90 mb-1">
          {item.artists}
        </h3>
        <p className="font-mono text-[10px] tracking-[0.2em] text-white/20 mb-5 uppercase">
          {item.work}
        </p>

        <p className="font-serif text-sm sm:text-base leading-relaxed text-white/50 mb-6">
          {item.story}
        </p>

        <p className="font-serif text-sm sm:text-base italic text-red-400/60 leading-relaxed">
          {item.quote}
        </p>

        <div className="absolute -top-3 -right-3 w-6 h-6 border border-red-600/15 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
    </motion.div>
  );
}

function SubmittedLetterCard({ letter, index }: { letter: SubmittedLetter; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  const timeAgo = (date: string | Date) => {
    const now = new Date();
    const then = new Date(date);
    const diff = Math.floor((now.getTime() - then.getTime()) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotate: isEven ? -1 : 1 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: isEven ? -0.5 : 0.5 } : {}}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
      data-testid={`submitted-letter-${letter.id}`}
    >
      <div className="border border-red-600/15 bg-red-950/5 p-6 sm:p-8 md:p-10 relative overflow-visible">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/15 to-transparent" />

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <PenLine className="w-3 h-3 text-red-500/50" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-red-500/60">
            Written with love
          </span>
          <span className="w-px h-3 bg-white/20" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/25">
            {timeAgo(letter.createdAt)}
          </span>
        </div>

        <p className="font-serif text-base sm:text-lg md:text-xl leading-relaxed text-white/80 mb-6 italic">
          &ldquo;{letter.message}&rdquo;
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40">
            From {letter.senderName}
          </span>
          <span className="font-serif text-sm italic text-red-400/50">
            To {letter.recipientName}
          </span>
        </div>

        <div className="absolute -top-3 -right-3 w-6 h-6 border border-red-600/20 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
    </motion.div>
  );
}

function LifetimeCard({ item, index }: { item: { era: string; year: string; title: string; story: string; source: string; tag: string }; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1 }}
      className="relative group"
      data-testid={`lifetime-${index}`}
    >
      <div className="border border-white/10 p-6 sm:p-8 md:p-10 relative overflow-visible">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Sparkles className="w-3 h-3 text-red-500/50" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-red-500/60">
            {item.era}
          </span>
          <span className="w-px h-3 bg-white/20" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/25">
            {item.year}
          </span>
          <span className="font-mono text-[8px] tracking-[0.2em] text-red-400/30 ml-auto">
            {item.tag}
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-white/80 mb-4">
          {item.title}
        </h3>

        <p className="font-serif text-sm sm:text-base leading-relaxed text-white/50 mb-6 italic">
          {item.story}
        </p>

        <span className="font-mono text-[9px] tracking-[0.1em] text-white/20">
          {item.source}
        </span>

        <div className="absolute -top-3 -right-3 w-6 h-6 border border-red-600/20 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
    </motion.div>
  );
}

function WriteLetterForm({ onSuccess }: { onSuccess: () => void }) {
  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: { senderName: string; recipientName: string; message: string }) => {
      const res = await apiRequest("POST", "/api/letters", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/letters"] });
      setSenderName("");
      setRecipientName("");
      setMessage("");
      setError("");
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      onSuccess();
    },
    onError: () => {
      setError("Something went wrong. Please try again.");
    },
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1 }}
      className="border border-white/10 p-6 sm:p-8 md:p-10 relative"
      data-testid="write-letter-form"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/40 to-transparent" />

      <div className="flex flex-wrap items-center gap-4 mb-8">
        <PenLine className="w-4 h-4 text-red-500/60" />
        <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/60">
          Write Your Own
        </span>
      </div>

      <h3 className="font-serif text-2xl sm:text-3xl font-light text-white/80 mb-2">
        Add your letter to the collection
      </h3>
      <p className="font-mono text-[10px] text-white/25 mb-8">
        Write a love letter and it will appear alongside history&rsquo;s greatest romantics.
      </p>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-12"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: 2 }}
            >
              <Heart className="w-8 h-8 text-red-500 mx-auto fill-red-500/60 mb-4" />
            </motion.div>
            <p className="font-serif text-xl text-white/60 italic">Your letter has been sent with love.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (senderName.trim() && recipientName.trim() && message.trim()) {
                mutation.mutate({ senderName: senderName.trim(), recipientName: recipientName.trim(), message: message.trim() });
              }
            }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/30 block mb-2">
                  From
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  required
                  maxLength={50}
                  className="w-full bg-transparent border border-white/10 px-4 py-3 font-serif text-sm text-white/80 placeholder:text-white/15 focus:border-red-600/40 focus:outline-none transition-colors"
                  data-testid="input-sender-name"
                />
              </div>
              <div>
                <label className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/30 block mb-2">
                  To
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Their name"
                  required
                  maxLength={50}
                  className="w-full bg-transparent border border-white/10 px-4 py-3 font-serif text-sm text-white/80 placeholder:text-white/15 focus:border-red-600/40 focus:outline-none transition-colors"
                  data-testid="input-recipient-name"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/30 block mb-2">
                Your letter
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your love letter..."
                required
                maxLength={1000}
                rows={5}
                className="w-full bg-transparent border border-white/10 px-4 py-3 font-serif text-sm text-white/80 placeholder:text-white/15 focus:border-red-600/40 focus:outline-none transition-colors resize-none"
                data-testid="input-letter-message"
              />
              <span className="font-mono text-[9px] text-white/15 mt-1 block text-right">
                {message.length}/1000
              </span>
            </div>

            {error && (
              <p className="font-mono text-[10px] text-red-400/80" data-testid="text-letter-error">{error}</p>
            )}

            <button
              type="submit"
              disabled={mutation.isPending || !senderName.trim() || !recipientName.trim() || !message.trim()}
              className="flex items-center gap-3 px-6 py-3 border border-red-600/30 text-red-400/80 font-mono text-[10px] tracking-[0.3em] uppercase hover:bg-red-600/10 hover:border-red-600/50 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              data-testid="button-send-letter"
            >
              <Send className="w-3 h-3" />
              {mutation.isPending ? "Sending..." : "Send with love"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const lettersSectionRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [currentSong, setCurrentSong] = useState<number | null>(null);
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);
  const [entaOmriPlaying, setEntaOmriPlaying] = useState(false);

  const { data: submittedLetters = [] } = useQuery<SubmittedLetter[]>({
    queryKey: ["/api/letters"],
  });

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

  const handleYesClick = useCallback(() => {
    setRevealed(true);
    setEntaOmriPlaying(true);
    setCurrentSong(null);
    setIsPlayerVisible(false);
  }, []);

  const handlePlaySong = useCallback((index: number) => {
    setEntaOmriPlaying(false);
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
    "N & M", "mahal", "k\u00e4rlek", "sevgi",
  ];

  return (
    <div ref={containerRef} className="relative bg-[#0a0a0a] min-h-screen" data-testid="home-page">
      {/* Floating ambient words */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {floatingWords.map((word, i) => (
          <FloatingText key={word} text={word} delay={i * 1.5} />
        ))}
      </div>

      {/* ==================== ENTA OMRI PLAYER (triggered by Yes) ==================== */}
      {entaOmriPlaying && (
        <div className="fixed -left-[9999px] -top-[9999px] w-0 h-0 overflow-hidden" aria-hidden="true">
          <iframe
            src="https://www.youtube.com/embed/6YjW05dqec8?autoplay=1&loop=1&rel=0"
            allow="autoplay; encrypted-media"
            title="Enta Omri - Umm Kulthum"
            width="1"
            height="1"
          />
        </div>
      )}

      {/* ==================== YOUTUBE AUDIO PLAYER (hidden, for seamless music) ==================== */}
      {currentSong !== null && !entaOmriPlaying && (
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
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -10, 0], opacity: [0.03, 0.06, 0.03] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[15%] right-[20%] w-48 h-20 bg-white/[0.03] rounded-full blur-[60px]"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 8, 0], opacity: [0.02, 0.05, 0.02] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
            className="absolute top-[30%] left-[15%] w-36 h-16 bg-white/[0.02] rounded-full blur-[50px]"
          />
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
            A love letter from every corner of the world,
            <br />
            and every heartbeat in between.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2 }}
            className="font-mono text-[9px] tracking-[0.25em] text-white/15 mt-4 flex items-center gap-2 justify-center"
          >
            <Cloud className="w-3 h-3 text-white/10" />
            For the one whose name means cloud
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
            Est. The Day N Met M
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
            N &hearts; M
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
            You drifted like a cloud into my sky
          </p>
        </div>
      </section>

      {/* ==================== LOVE LETTERS SECTION ==================== */}
      <section ref={lettersSectionRef} className="relative py-20 sm:py-32 px-4" data-testid="section-letters">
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
                Real love letters and poems from history\u2019s greatest romantics. From Rumi to Beethoven, Darwish to Hikmet. Each one proof that love speaks one universal language.
              </p>
            </div>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-white/10 via-red-600/20 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {loveLetters.map((letter, i) => (
              <LetterCard key={i} letter={letter} index={i} />
            ))}
          </div>

          {submittedLetters.length > 0 && (
            <>
              <div className="my-16 sm:my-20 flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/20 to-transparent" />
                <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/40">
                  Letters from Readers
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-red-600/20 to-transparent" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" data-testid="submitted-letters-grid">
                {submittedLetters.map((letter, i) => (
                  <SubmittedLetterCard key={letter.id} letter={letter} index={i} />
                ))}
              </div>
            </>
          )}

          <div className="mt-16 sm:mt-24">
            <WriteLetterForm onSuccess={() => {
              setTimeout(() => {
                lettersSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
              }, 500);
            }} />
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
                &mdash; N, to M, always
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

      {/* ==================== LOVE AS ART SECTION ==================== */}
      <section className="relative py-24 sm:py-32 px-4" data-testid="section-love-art">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/3 w-[350px] h-[350px] bg-red-900/4 rounded-full blur-[180px]" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="mb-16 sm:mb-24">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Feather className="w-4 h-4 text-red-500/60" />
              <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/60">
                When Love Becomes the Work
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[0.95]">
                Love as<br />
                <span className="italic text-red-400/80">Art</span>
              </h2>
              <p className="font-mono text-[10px] tracking-wide text-white/25 max-w-xs leading-relaxed pb-2">
                The artists who refused to separate love from their work. Who made heartbreak into installations, devotion into performance, and private letters into public truth.
              </p>
            </div>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-white/10 via-red-600/20 to-transparent" />
          </div>

          <div className="space-y-10 sm:space-y-14">
            {loveAsArt.map((item, i) => (
              <ArtLoveCard key={i} item={item} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="text-center mt-16 pt-8 border-t border-white/5"
          >
            <p className="font-serif text-lg sm:text-xl text-white/30 italic">
              Every love is a work of art &mdash; ours is still being made.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== LOVE IN EVERY LIFETIME SECTION ==================== */}
      <section className="relative py-24 sm:py-32 px-4" data-testid="section-lifetimes">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-red-900/5 rounded-full blur-[200px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-red-800/4 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="mb-16 sm:mb-24">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <InfinityIcon className="w-4 h-4 text-red-500/60" />
              <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-500/60">
                Across Every Lifetime
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[0.95]">
                Love in Every<br />
                <span className="italic text-red-400/80">Lifetime</span>
              </h2>
              <p className="font-mono text-[10px] tracking-wide text-white/25 max-w-xs leading-relaxed pb-2">
                Some souls find each other again and again &mdash; across centuries, cultures, and the boundaries of death itself. These are the lovers who proved that love never truly ends.
              </p>
            </div>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-white/10 via-red-600/20 to-transparent" />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {[
              {
                era: "Ancient Greece",
                year: "c. 400 BC",
                title: "Plato\u2019s Original Soulmates",
                story: "In the Symposium, Plato tells how humans were once whole beings with four arms, four legs, and two faces. Zeus split them apart, and since then each half wanders the earth searching for its other. When the two halves finally meet, they are \u201cstruck by a sense of belonging\u201d so deep that they never want to be apart again.",
                source: "Plato, Symposium (c. 385 BC)",
                tag: "The origin of \u201csoulmate\u201d",
              },
              {
                era: "Ancient Egypt",
                year: "c. 2400 BC",
                title: "Isis & Osiris",
                story: "When Set murdered Osiris and scattered his body across Egypt, Isis searched every corner of the earth to find him. She gathered every piece, breathed life back into him, and conceived their son Horus. Even death could not sever their bond \u2014 she loved him back to life.",
                source: "Egyptian mythology, Pyramid Texts",
                tag: "Love that conquered death",
              },
              {
                era: "Arabia",
                year: "7th century",
                title: "Qays & Layla",
                story: "Qays loved Layla so completely that people called him Majnun \u2014 \u201cthe madman.\u201d When her family forbade their union, he wandered the desert for decades, carving her name into rocks and reciting poetry to the sky. He was found dead near her grave. In Sufi tradition, their love transcends the physical \u2014 they are together in every realm beyond this one.",
                source: "Diwan Majnun Layla, Najd, Arabia",
                tag: "Love as divine madness",
              },
              {
                era: "Ancient Greece",
                year: "c. 800 BC",
                title: "Orpheus & Eurydice",
                story: "When Eurydice died, Orpheus walked into the underworld itself, playing music so beautiful that even Hades wept. He was given one chance to bring her back \u2014 but could not look at her until they reached the surface. He turned. She vanished. He spent the rest of his life singing only for her, until the gods reunited them in the afterlife forever.",
                source: "Virgil, Georgics IV; Ovid, Metamorphoses X",
                tag: "Love that walked through death",
              },
              {
                era: "China",
                year: "c. 200 BC",
                title: "The Cowherd & The Weaver Girl",
                story: "Niulang, a mortal cowherd, and Zhinu, a celestial weaver, fell so deeply in love that the heavens separated them with the Milky Way. But once a year, on the seventh day of the seventh month, all the magpies in the world form a bridge across the stars so they can hold each other again. They have been meeting this way for thousands of years.",
                source: "Chinese mythology, Qixi Festival",
                tag: "Eternal reunion across the stars",
              },
              {
                era: "Modern Research",
                year: "1988",
                title: "Dr. Ian Stevenson\u2019s Twin Study",
                story: "At the University of Virginia, Dr. Stevenson documented 42 pairs of twins who remembered past lives. In every single verified case, the twins had known each other before \u2014 as married couples, siblings, or close companions. Five pairs had been husband and wife in their previous life. The research suggests we return to find each other, lifetime after lifetime.",
                source: "University of Virginia, Division of Perceptual Studies",
                tag: "Scientific evidence of returning souls",
              },
              {
                era: "Modern Research",
                year: "1994",
                title: "Elizabeth & Pedro",
                story: "Psychiatrist Dr. Brian Weiss had two patients who had never met. In separate sessions, both began describing identical past-life memories \u2014 the same places, the same era, the same love. They had found each other across multiple lifetimes in different genders, cultures, and centuries. Each time, they fell in love again.",
                source: "Dr. Brian Weiss, Only Love Is Real (1996)",
                tag: "Lovers who kept finding each other",
              },
            ].map((item, i) => (
              <LifetimeCard key={i} item={item} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="text-center mt-16 pt-8 border-t border-white/5"
          >
            <p className="font-serif text-lg sm:text-xl md:text-2xl text-white/50 italic leading-relaxed mb-4">
              &ldquo;I am convinced we have been together in every lifetime,
            </p>
            <p className="font-serif text-lg sm:text-xl md:text-2xl text-white/50 italic leading-relaxed mb-2">
              and the lifetimes after.&rdquo;
            </p>
            <p className="font-mono text-[9px] text-red-500/20 tracking-[0.3em] uppercase mt-4">
              &mdash; N, to M, in this life and every one before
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
                sub: "Every cloud in the sky reminds me",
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
              N&amp;M
            </div>
            <div className="space-y-4">
              <p className="font-serif text-xl sm:text-2xl md:text-3xl text-white/60 italic leading-relaxed">
                Two letters. Two hearts.
                <br />
                One love that crossed the world to find its home.
              </p>
              <p className="font-serif text-base sm:text-lg text-white/30 italic mt-2">
                Her name means <span className="text-red-400/60">cloud</span> &mdash;
                <br className="sm:hidden" />
                and she drifted into my sky and never left.
              </p>
              <p className="font-mono text-[9px] text-white/15 tracking-[0.3em] uppercase mt-8 flex items-center gap-2 justify-center flex-wrap">
                <Cloud className="w-3 h-3 text-white/10" />
                A cloud that finally found where it belongs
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
                  "Nakupenda", "Mahal kita", "N & M",
                ].map((phrase, i) => (
                  <span key={`${setIndex}-${i}`} className="flex items-center gap-8">
                    <span className={`font-serif text-lg sm:text-xl italic ${
                      phrase === "N & M" ? "text-red-500/30" : "text-white/15"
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
              The question that drifts like a cloud across the world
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

          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="yes-button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 3.2 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <motion.button
                  onClick={handleYesClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 border-2 border-red-600/60 text-red-400 font-serif text-xl sm:text-2xl italic tracking-wide hover:bg-red-600/10 hover:border-red-500 transition-all duration-500"
                  data-testid="button-yes-valentine"
                >
                  Yes, forever
                  <Heart className="w-4 h-4 inline-block ml-3 fill-red-500/60 text-red-500/60" />
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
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
                  Every love letter, every song, every whisper across continents &mdash; they were all leading here. To this moment. To us.
                </p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="flex items-center gap-3 justify-center"
                >
                  <Music className="w-3 h-3 text-red-500/40" />
                  <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-red-500/30">
                    Now Playing: Enta Omri &mdash; Umm Kulthum
                  </span>
                  <Music className="w-3 h-3 text-red-500/40" />
                </motion.div>

                <p className="font-serif text-sm text-white/20 italic max-w-sm mx-auto mt-4">
                  You are the cloud that finally rained love into my life.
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
            N & M
          </div>
          <div className="flex items-center gap-3 justify-center mb-8">
            <div className="h-px w-12 bg-red-600/20" />
            <Heart className="w-3 h-3 text-red-600/30 fill-red-600/30" />
            <div className="h-px w-12 bg-red-600/20" />
          </div>
          <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/15 flex items-center gap-2 justify-center flex-wrap">
            Written with love, for the cloud that fills the sky
            <Cloud className="w-3 h-3 text-white/10" />
          </p>
        </div>
      </footer>

      {/* ==================== SIDE EDITORIAL MARKERS ==================== */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-white/10" />
        <span className="font-mono text-[8px] tracking-[0.3em] text-white/15 rotate-[-90deg] whitespace-nowrap">
          N &hearts; M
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
