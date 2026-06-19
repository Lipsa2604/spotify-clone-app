import { Track, Artist, Chart } from '../types';

export const ARTISTS: Artist[] = [
  {
    id: 'sabrina-carpenter',
    name: 'Sabrina Carpenter',
    bio: 'Sabrina Annlynn Carpenter is an American singer and actress. She has rose to mega-stardom with her infectious style of witty, retro-inspired synth-pop, delivering chart-topping global blockbusters.',
    avatarUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400&auto=format&fit=crop&q=80',
    followers: 48293744,
    genres: ['Pop', 'Synth-Pop', 'Dance-Pop']
  },
  {
    id: 'alka-yagnik',
    name: 'Alka Yagnik',
    bio: 'Alka Yagnik is an iconic Indian playback singer. Acclaimed as one of the most prolific female singers of Indian cinema, her golden voice has dominated Hindi music for over four decades, earning numerous national awards.',
    avatarUrl: 'https://images.unsplash.com/photo-1487180142328-054b783fc471?w=400&auto=format&fit=crop&q=80',
    followers: 68502390,
    genres: ['Bollywood', 'Playback', 'Ghazal', 'Sufi']
  },
  {
    id: 'the-rish',
    name: 'The Rish',
    bio: 'The Rish is a rising star in the global indie-pop and South Asian contemporary scene, blending soulful acoustic foundations with crisp modern production and heartfelt storytelling.',
    avatarUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80',
    followers: 1294850,
    genres: ['Indie Pop', 'Acoustic', 'Neo-Soul']
  },
  {
    id: 'the-weeknd',
    name: 'The Weeknd',
    bio: 'Abel Makkonen Tesfaye, known professionally as The Weeknd, is an multi-diamond certified superstar who redefined alternative R&B and synthwave with dark sonic aesthetics and soaring falsettos.',
    avatarUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&auto=format&fit=crop&q=80',
    followers: 89435012,
    genres: ['Pop', 'R&B', 'Synthwave']
  },
  {
    id: 'taylor-swift',
    name: 'Taylor Swift',
    bio: 'Taylor Swift is a singer-songwriter whose narrative songwriting, musical versatility, and artistic reinventions have made her one of the most culturally influential and record-shaping artists in history.',
    avatarUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80',
    followers: 112049384,
    genres: ['Pop', 'Synth-Pop', 'Folk', 'Country']
  }
];

export const TRACKS: Track[] = [
  // Sabrina Carpenter
  {
    id: 'sabrina-espresso',
    title: 'Espresso',
    artistId: 'sabrina-carpenter',
    artistName: 'Sabrina Carpenter',
    album: 'Short n\' Sweet',
    duration: 171,
    coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 120,
      notes: [64, 66, 68, 71, 71, 68, 66, 64], // Pop loop
      patterns: ['bassLine', 'hihat', 'snare']
    },
    lyrics: [
      { time: 0, text: "🎵 Espresso - Sabrina Carpenter 🎵" },
      { time: 6, text: "Now he's thinkin' 'bout me every night, oh" },
      { time: 11, text: "Is it that sweet? I guess so" },
      { time: 15, text: "Say you can't sleep, baby, I know" },
      { time: 19, text: "That's that me, espresso" },
      { time: 24, text: "I can't relate to desperation" },
      { time: 28, text: "My honey bee, knee-deep in conversation" },
      { time: 33, text: "Walked in and they all looked" },
      { time: 36, text: "I knew immediately he was hooked" },
      { time: 41, text: "Now he's thinkin' 'bout me every night, oh" },
      { time: 46, text: "Is it that sweet? I guess so" },
      { time: 50, text: "Say you can't sleep, baby, I know" },
      { time: 54, text: "That's that me, espresso" },
      { time: 59, text: "[Guitar Solos - Groovy Pop Rhythms]" },
      { time: 70, text: "Holy shit, he's stayin' up until the sunrise" },
      { time: 74, text: "Thinkin' about the way my outfit accentuates my thighs" },
      { time: 79, text: "I've got this power, it's a science" },
      { time: 83, text: "You can lock it up, but there's no quiet" },
      { time: 88, text: "Now he's thinkin' 'bout me every night, oh" },
      { time: 93, text: "Is it that sweet? I guess so" },
      { time: 97, text: "Say you can't sleep, baby, I know" },
      { time: 101, text: "That's that me, espresso" },
      { time: 107, text: "Working late 'cause I'm a singer" },
      { time: 111, text: "Oh, he looks so cute wrapped around my finger" },
      { time: 115, text: "My heart is beating like a drum, drum" },
      { time: 119, text: "Boy, you know you're not the only one" },
      { time: 124, text: "Now he's thinkin' 'bout me every night, oh" },
      { time: 129, text: "Is it that sweet? I guess so" },
      { time: 133, text: "Say you can't sleep, baby, I know" },
      { time: 137, text: "That's that me, espresso" },
      { time: 145, text: "Yes, that's that me, espresso..." },
      { time: 155, text: "Spilling coffee, keeping him awake all night..." },
      { time: 165, text: "Outro: espresso fade." }
    ],
    plays: 893450212,
    genre: 'Pop',
    releaseYear: '2024'
  },
  {
    id: 'sabrina-please',
    title: 'Please Please Please',
    artistId: 'sabrina-carpenter',
    artistName: 'Sabrina Carpenter',
    album: 'Short n\' Sweet',
    duration: 186,
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 108,
      notes: [60, 64, 67, 69, 71, 67, 64, 60],
      patterns: ['popSynth', 'kick', 'pad']
    },
    lyrics: [
      { time: 0, text: "🎵 Please Please Please - Sabrina Carpenter 🎵" },
      { time: 8, text: "I know you have good intentions" },
      { time: 12, text: "But Apprehensions are starting to grow" },
      { time: 16, text: "Please, please, please" },
      { time: 20, text: "Don't prove 'em right" },
      { time: 24, text: "And please, please, please" },
      { time: 28, text: "Don't bring me to tears when I just did my makeup so nice" },
      { time: 33, text: "Heartbreak is one thing, my ego's another" },
      { time: 37, text: "Don't embarrass me, motherf***er, ah" },
      { time: 42, text: "Please, please, please" },
      { time: 48, text: "I've got a selection of pretty guys" },
      { time: 52, text: "But you're the one that keeps catching my eye" },
      { time: 56, text: "Don't ruin it, don't mess up the dream" },
      { time: 61, text: "Please, please, please, don't scream..." }
    ],
    plays: 681023904,
    genre: 'Pop',
    releaseYear: '2024'
  },
  {
    id: 'sabrina-nonsense',
    title: 'Nonsense',
    artistId: 'sabrina-carpenter',
    artistName: 'Sabrina Carpenter',
    album: 'Emails I Can\'t Send',
    duration: 163,
    coverUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    synthPreset: {
      type: 'pop',
      tempo: 120,
      notes: [65, 69, 72, 69, 65, 62, 60, 62],
      patterns: ['fastChime', 'staccato']
    },
    lyrics: [
      { time: 0, text: "🎵 Nonsense - Sabrina Carpenter 🎵" },
      { time: 4, text: "Think I only want you when I'm high" },
      { time: 8, text: "Or maybe when I'm lonely" },
      { time: 12, text: "But I'm thinkin' of you all the time" },
      { time: 16, text: "This is feeling like nonsense..." }
    ],
    plays: 524039128,
    genre: 'Pop',
    releaseYear: '2022'
  },
  {
    id: 'sabrina-feather',
    title: 'Feather',
    artistId: 'sabrina-carpenter',
    artistName: 'Sabrina Carpenter',
    album: 'Emails I Can\'t Send',
    duration: 180,
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    synthPreset: {
      type: 'pop',
      tempo: 115,
      notes: [62, 65, 69, 71, 72, 69, 65, 62],
      patterns: ['brightSynth', 'snareDouble']
    },
    lyrics: [
      { time: 0, text: "🎵 Feather - Sabrina Carpenter 🎵" },
      { time: 6, text: "Oh, it's so sweet knowing that you're not there anymore" },
      { time: 12, text: "I slam the door, I'm lighter than a feather" },
      { time: 18, text: "Free of your weight, I'm enjoying the weather" }
    ],
    plays: 439021304,
    genre: 'Pop',
    releaseYear: '2023'
  },

  // Alka Yagnik
  {
    id: 'alka-agar-tum',
    title: 'Agar Tum Saath Ho',
    artistId: 'alka-yagnik',
    artistName: 'Alka Yagnik',
    album: 'Tamasha',
    duration: 210,
    coverUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    synthPreset: {
      type: 'bollywood',
      tempo: 84,
      notes: [57, 60, 62, 64, 67, 64, 62, 60], // Melancholy Raag-like
      patterns: ['fluteSound', 'tablaPulse', 'sitarPad']
    },
    lyrics: [
      { time: 0, text: "🎵 Agar Tum Saath Ho - Alka Yagnik & Arijit Singh 🎵" },
      { time: 10, text: "Pal bhar thahar jaao..." },
      { time: 15, text: "Dil mein thodi jagah ban jaane do..." },
      { time: 24, text: "Tere ghabraahat se, tere muskurahat tak" },
      { time: 32, text: "Mera har safar tumse hi shuru hota hai..." },
      { time: 42, text: "Behti rehti nadiya jaise, miley samundar se" },
      { time: 52, text: "Agar tum saath ho..." },
      { time: 58, text: "Dil to khone ko hai, khamosh rehne do" },
      { time: 68, text: "Agar tum saath ho..." },
      { time: 76, text: "Bin bole sab baatein sun loon main" },
      { time: 84, text: "Mere har ek khwab ko chun loon main" },
      { time: 92, text: "[Flute Interlude - Deep Melodic Soul]" },
      { time: 105, text: "Teri nazron mein hai tere sapne" },
      { time: 111, text: "Tere sapno mein hai naya jahaan..." },
      { time: 118, text: "Agar tum saath ho..." }
    ],
    plays: 1205349281,
    genre: 'Bollywood',
    releaseYear: '2015'
  },
  {
    id: 'alka-kuch-kuch',
    title: 'Kuch Kuch Hota Hai',
    artistId: 'alka-yagnik',
    artistName: 'Alka Yagnik',
    album: 'Kuch Kuch Hota Hai OST',
    duration: 200,
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    synthPreset: {
      type: 'bollywood',
      tempo: 96,
      notes: [60, 62, 64, 65, 67, 69, 71, 72],
      patterns: ['harmonium', 'tablaClassic']
    },
    lyrics: [
      { time: 0, text: "🎵 Kuch Kuch Hota Hai - Alka Yagnik & Udit Narayan 🎵" },
      { time: 12, text: "Tum paas aaye... yun muskuraaye..." },
      { time: 22, text: "Tumne na jaane kya sapne dikhaaye..." },
      { time: 32, text: "Ab toh mera dil... jaage na sota hai..." },
      { time: 42, text: "Kya karoon haaye... kuch kuch hota hai..." }
    ],
    plays: 849301294,
    genre: 'Bollywood',
    releaseYear: '1998'
  },
  {
    id: 'alka-bole-chudiyan',
    title: 'Bole Chudiyan',
    artistId: 'alka-yagnik',
    artistName: 'Alka Yagnik',
    album: 'Kabhi Khushi Kabhie Gham',
    duration: 220,
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    synthPreset: {
      type: 'bollywood',
      tempo: 115,
      notes: [62, 64, 66, 68, 69, 71, 73, 74],
      patterns: ['shehnai', 'dholakHeavy']
    },
    lyrics: [
      { time: 0, text: "🎵 Bole Chudiyan - Alka Yagnik & Friends 🎵" },
      { time: 10, text: "Bole chudiyan, bole kangna..." },
      { time: 16, text: "Haaye main ho gayi teri saajna..." },
      { time: 22, text: "Leja leja, soniye leja leja..." }
    ],
    plays: 993802341,
    genre: 'Bollywood',
    releaseYear: '2001'
  },
  {
    id: 'alka-chura-ke',
    title: 'Chura Ke Dil Mera',
    artistId: 'alka-yagnik',
    artistName: 'Alka Yagnik',
    album: 'Main Khiladi Tu Anari',
    duration: 210,
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    synthPreset: {
      type: 'bollywood',
      tempo: 100,
      notes: [60, 63, 65, 67, 70, 72, 70, 67],
      patterns: ['congaPulse', 'bambooFlute']
    },
    lyrics: [
      { time: 0, text: "🎵 Chura Ke Dil Mera - Alka Yagnik & Kumar Sanu 🎵" },
      { time: 8, text: "Chura ke dil mera... goriya chali..." },
      { time: 16, text: "Uda ke nindiyan... kahan tu chali..." }
    ],
    plays: 749023410,
    genre: 'Bollywood',
    releaseYear: '1994'
  },

  // The Rish
  {
    id: 'rish-hiway',
    title: 'Hiway',
    artistId: 'the-rish',
    artistName: 'The Rish',
    album: 'Midnight Escapade',
    duration: 160,
    coverUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    synthPreset: {
      type: 'indie',
      tempo: 98,
      notes: [58, 62, 65, 67, 69, 72, 69, 65],
      patterns: ['acousticPluck', 'subBass', 'ambientBell']
    },
    lyrics: [
      { time: 0, text: "🎵 Hiway - The Rish 🎵" },
      { time: 6, text: "Cruising down this empty highway at midnight" },
      { time: 12, text: "Yellow dashes flying, nothing else feels right" },
      { time: 18, text: "Just you, me, and this guitar in the back seat" },
      { time: 24, text: "Let the engine humming sync up with our heartbeat" },
      { time: 30, text: "Leaving all our tiny city worries behind" },
      { time: 34, text: "Searching for something that we'll never find..." }
    ],
    plays: 12485002,
    genre: 'Indie Pop',
    releaseYear: '2023'
  },
  {
    id: 'rish-kise-chahu',
    title: 'Kise Chahu',
    artistId: 'the-rish',
    artistName: 'The Rish',
    album: 'Single Selection',
    duration: 185,
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    synthPreset: {
      type: 'indie',
      tempo: 90,
      notes: [60, 64, 67, 69, 71, 74, 71, 67],
      patterns: ['acousticGuitar', 'warmPerc']
    },
    lyrics: [
      { time: 0, text: "🎵 Kise Chahu - The Rish 🎵" },
      { time: 8, text: "Dil de kar tumhein, pachtaaye hain thoda..." },
      { time: 16, text: "Socha na tha tum yun chhodoge mod pe..." },
      { time: 24, text: "Ab kise chahu... kisko dil ki baatein batau..." }
    ],
    plays: 18450123,
    genre: 'Indie Pop',
    releaseYear: '2024'
  },
  {
    id: 'rish-lost',
    title: 'Lost',
    artistId: 'the-rish',
    artistName: 'The Rish',
    album: 'Midnight Escapade',
    duration: 170,
    coverUrl: 'https://images.unsplash.com/photo-1446057032654-9d8885db76c6?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    synthPreset: {
      type: 'indie',
      tempo: 104,
      notes: [55, 59, 62, 64, 67, 69, 67, 62],
      patterns: ['echoPluck', 'lofiSnares']
    },
    lyrics: [
      { time: 0, text: "🎵 Lost - The Rish 🎵" },
      { time: 6, text: "I'm lost in the rhythm of your eyes" },
      { time: 12, text: "No maps, no compass, under starry skies..." }
    ],
    plays: 9348501,
    genre: 'Indie Pop',
    releaseYear: '2023'
  },
  {
    id: 'rish-doorie',
    title: 'Doorie',
    artistId: 'the-rish',
    artistName: 'The Rish',
    album: 'Closer to You',
    duration: 195,
    coverUrl: 'https://images.unsplash.com/photo-1502773883396-cd46a77d52a4?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    synthPreset: {
      type: 'indie',
      tempo: 80,
      notes: [58, 62, 65, 67, 69, 67, 65, 62],
      patterns: ['gentlePiano', 'vinylHiss']
    },
    lyrics: [
      { time: 0, text: "🎵 Doorie - The Rish 🎵" },
      { time: 8, text: "Yeh jo doorie hai... kaisi majboori hai..." },
      { time: 18, text: "Mera har safar tum par hi aake rukta hai..." }
    ],
    plays: 14039128,
    genre: 'Indie Pop',
    releaseYear: '2022'
  },

  // The Weeknd ("weekend")
  {
    id: 'weeknd-blinding',
    title: 'Blinding Lights',
    artistId: 'the-weeknd',
    artistName: 'The Weeknd',
    album: 'After Hours',
    duration: 200,
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 171, // Legendary driving tempo!
      notes: [65, 65, 67, 60, 63, 65, 67, 68], // Blinding lights hook signature
      patterns: ['driveBass', 'laserSynth', 'snareHeavy']
    },
    lyrics: [
      { time: 0, text: "🎵 Blinding Lights - The Weeknd 🎵" },
      { time: 6, text: "Yeah..." },
      { time: 9, text: "I've been tryna call..." },
      { time: 13, text: "I've been on my own for long enough" },
      { time: 17, text: "Maybe you can show me how to love, maybe..." },
      { time: 22, text: "I'm going through withdrawals" },
      { time: 26, text: "You don't even have to do too much" },
      { time: 30, text: "You can turn me on with just a touch, baby" },
      { time: 35, text: "I look around and Sin City's cold and empty" },
      { time: 40, text: "No one's around to judge me" },
      { time: 43, text: "I can't see clearly when you're gone" },
      { time: 48, text: "I said, ooh, I'm blinded by the lights" },
      { time: 54, text: "No, I can't sleep until I feel your touch" },
      { time: 61, text: "I said, ooh, I'm drowning in the night" },
      { time: 66, text: "Oh, when I'm like this, you're the one I trust" },
      { time: 71, text: "(Hey, hey, hey!)" },
      { time: 82, text: "I'm running out of time" },
      { time: 85, text: "'Cause I can see the sun light up the sky" },
      { time: 89, text: "So I hit the road in overdrive, baby, oh" },
      { time: 94, text: "The city's cold and empty" },
      { time: 98, text: "No one is around to judge me" },
      { time: 102, text: "I can't see clearly when you're gone" },
      { time: 107, text: "I said, ooh, I'm blinded by the lights" },
      { time: 112, text: "No, I can't sleep until I feel your touch" }
    ],
    plays: 4209384912,
    genre: 'Synthwave',
    releaseYear: '2020'
  },
  {
    id: 'weeknd-save-tears',
    title: 'Save Your Tears',
    artistId: 'the-weeknd',
    artistName: 'The Weeknd',
    album: 'After Hours',
    duration: 215,
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 118,
      notes: [60, 60, 67, 67, 69, 69, 65, 65],
      patterns: ['brightPopSynth', 'gatedKick']
    },
    lyrics: [
      { time: 0, text: "🎵 Save Your Tears - The Weeknd 🎵" },
      { time: 6, text: "Ooh, yeah..." },
      { time: 11, text: "I saw you dancing in a crowded room" },
      { time: 16, text: "You look so happy when I'm not with you" },
      { time: 22, text: "But then you saw me, caught you by surprise" },
      { time: 28, text: "A single teardrop falling from your eye" },
      { time: 33, text: "I don't know why I run away..." }
    ],
    plays: 2839450123,
    genre: 'Synthwave',
    releaseYear: '2020'
  },
  {
    id: 'weeknd-starboy',
    title: 'Starboy',
    artistId: 'the-weeknd',
    artistName: 'The Weeknd',
    album: 'Starboy',
    duration: 230,
    coverUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 186,
      notes: [57, 60, 62, 57, 57, 60, 62, 57],
      patterns: ['darkMoog', 'roboticDrum']
    },
    lyrics: [
      { time: 0, text: "🎵 Starboy - The Weeknd 🎵" },
      { time: 8, text: "I'm tryna put you in the worst mood, ah" },
      { time: 12, text: "P1 cleaner than your church shoes, ah" },
      { time: 16, text: "Milli point two just to hurt you, ah" },
      { time: 20, text: "House so empty, need a centerpiece" },
      { time: 24, text: "Look what you've done... I'm a motherf***ing starboy..." }
    ],
    plays: 3491023945,
    genre: 'R&B',
    releaseYear: '2016'
  },
  {
    id: 'weeknd-die-for-you',
    title: 'Die For You',
    artistId: 'the-weeknd',
    artistName: 'The Weeknd',
    album: 'Starboy',
    duration: 251,
    coverUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 134,
      notes: [60, 63, 67, 65, 63, 62, 60, 58],
      patterns: ['padSwell', 'heavyR&B']
    },
    lyrics: [
      { time: 0, text: "🎵 Die For You - The Weeknd 🎵" },
      { time: 10, text: "I'm findin' ways to articulate the feeling I'm goin' through" },
      { time: 18, text: "I'm findin' ways to forgive myself for loving you..." },
      { time: 26, text: "'Cause baby, I would die for you... yes, I would die for you..." }
    ],
    plays: 2104938294,
    genre: 'R&B',
    releaseYear: '2016'
  },

  // Taylor Swift
  {
    id: 'swift-cruel',
    title: 'Cruel Summer',
    artistId: 'taylor-swift',
    artistName: 'Taylor Swift',
    album: 'Lover',
    duration: 178,
    coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    synthPreset: {
      type: 'pop',
      tempo: 170, // Fast euphoric tempo
      notes: [60, 62, 64, 67, 67, 69, 67, 64],
      patterns: ['vocalSynthSynth', 'powerBass', 'loudHihat']
    },
    lyrics: [
      { time: 0, text: "🎵 Cruel Summer - Taylor Swift 🎵" },
      { time: 8, text: "Fever dream high in the quiet of the night" },
      { time: 11, text: "You know that I caught it" },
      { time: 14, text: "Bad, bad boy, shiny toy with a price" },
      { time: 17, text: "You know that I bought it" },
      { time: 20, text: "Killing me slow, out the window" },
      { time: 24, text: "I'm always waiting for you to be waiting below" },
      { time: 28, text: "Devils roll the dice, angels roll their eyes" },
      { time: 32, text: "What's it gonna be? What's it gonna be?" },
      { time: 35, text: "And it's new, the shape of your body" },
      { time: 39, text: "It's blue, the feeling I've got" },
      { time: 41, text: "And it's a cruel summer" },
      { time: 45, text: "It's cool, that's what I tell 'em" },
      { time: 48, text: "No rules in breakable heaven" },
      { time: 51, text: "But it's a cruel summer with you!" },
      { time: 58, text: "[Synth Build-Up - High Pitch Waves]" },
      { time: 64, text: "Hang your head low in the glow of the vending machine" },
      { time: 68, text: "I'm not dying..." },
      { time: 71, text: "We say 'I love you' in the middle of a screaming match" },
      { time: 76, text: "I'm cut, I'm bleeding, but baby, it's cool..." }
    ],
    plays: 3105021384,
    genre: 'Synth-Pop',
    releaseYear: '2019'
  },
  {
    id: 'swift-blank',
    title: 'Blank Space',
    artistId: 'taylor-swift',
    artistName: 'Taylor Swift',
    album: '1989',
    duration: 231,
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    synthPreset: {
      type: 'pop',
      tempo: 96,
      notes: [60, 62, 64, 60, 65, 64, 62, 60],
      patterns: ['fingerSnap', 'crispBass']
    },
    lyrics: [
      { time: 0, text: "🎵 Blank Space - Taylor Swift 🎵" },
      { time: 8, text: "Nice to meet you, where you been?" },
      { time: 12, text: "I could show you incredible things..." },
      { time: 16, text: "Magic, madness, heaven, sin..." },
      { time: 20, text: "Saw you there and I thought: 'Oh my God, look at that face'" },
      { time: 24, text: "You look like my next mistake..." },
      { time: 28, text: "So it's gonna be forever, or it's gonna go down in flames" },
      { time: 33, text: "Got a long list of ex-lovers, they'll tell you I'm insane" },
      { time: 39, text: "But I've got a blank space, baby... And I'll write your name..." }
    ],
    plays: 2495039128,
    genre: 'Pop',
    releaseYear: '2014'
  },
  {
    id: 'swift-antihero',
    title: 'Anti-Hero',
    artistId: 'taylor-swift',
    artistName: 'Taylor Swift',
    album: 'Midnights',
    duration: 200,
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 97,
      notes: [58, 60, 63, 65, 65, 63, 60, 58],
      patterns: ['vintageSnare', 'moodyAcoustic']
    },
    lyrics: [
      { time: 0, text: "🎵 Anti-Hero - Taylor Swift 🎵" },
      { time: 6, text: "I have this thing where I get older but just never wiser" },
      { time: 12, text: "Midnights become my afternoons..." },
      { time: 18, text: "It's me, hi, I'm the problem, it's me" },
      { time: 24, text: "At tea time, everybody agrees" },
      { time: 30, text: "I'll stare directly at the sun but never in the mirror..." }
    ],
    plays: 1894039123,
    genre: 'Synth-Pop',
    releaseYear: '2022'
  },
  {
    id: 'swift-fortnight',
    title: 'Fortnight',
    artistId: 'taylor-swift',
    artistName: 'Taylor Swift',
    album: 'The Tortured Poets Department',
    duration: 228,
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&auto=format&fit=crop&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    synthPreset: {
      type: 'synthwave',
      tempo: 96,
      notes: [60, 62, 60, 64, 62, 60, 57, 55],
      patterns: ['sadSynthPulse', 'hollowKick']
    },
    lyrics: [
      { time: 0, text: "🎵 Fortnightfeat. Post Malone - Taylor Swift 🎵" },
      { time: 8, text: "I was supposed to be sent away but they forgot to come and get me" },
      { time: 15, text: "I was a functioning alcoholic 'til no one decided my sins..." },
      { time: 22, text: "And I love you, it's ruining my life..." },
      { time: 29, text: "I touched you for only a fortnight..." }
    ],
    plays: 1049301934,
    genre: 'Synth-Pop',
    releaseYear: '2024'
  }
];

// Helper to look up tracks by ID
export const getTrackById = (id: string): Track | undefined => {
  return TRACKS.find(t => t.id === id);
};

// Generates chart lists dynamically based on localized constraints
export const LOCALIZED_CHARTS: Chart[] = [
  {
    id: 'chart-india',
    name: 'Top 50 - India',
    region: 'india',
    regionName: 'India 🇮🇳',
    description: 'The absolute trending songs across Mumbai, Delhi, Bengaluru, and the subcontinent.',
    coverUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=500&auto=format&fit=crop&q=80',
    tracks: [
      getTrackById('alka-agar-tum')!,
      getTrackById('rish-kise-chahu')!,
      getTrackById('alka-kuch-kuch')!,
      getTrackById('swift-cruel')!,
      getTrackById('sabrina-espresso')!,
      getTrackById('alka-bole-chudiyan')!,
      getTrackById('weeknd-blinding')!,
      getTrackById('rish-doorie')!,
      getTrackById('alka-chura-ke')!
    ]
  },
  {
    id: 'chart-usa',
    name: 'Top 50 - USA',
    region: 'usa',
    regionName: 'United States 🇺🇸',
    description: 'Hot 100 breakouts, synthpop sensations, and stadium anthems across America.',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    tracks: [
      getTrackById('sabrina-espresso')!,
      getTrackById('swift-cruel')!,
      getTrackById('weeknd-blinding')!,
      getTrackById('sabrina-please')!,
      getTrackById('swift-blank')!,
      getTrackById('weeknd-save-tears')!,
      getTrackById('sabrina-feather')!,
      getTrackById('swift-antihero')!,
      getTrackById('rish-hiway')!
    ]
  },
  {
    id: 'chart-uk',
    name: 'Official Singles Chart - UK',
    region: 'uk',
    regionName: 'United Kingdom 🇬🇧',
    description: 'The UK Official top singles, indie trends, and electronic pop breakouts.',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    tracks: [
      getTrackById('sabrina-please')!,
      getTrackById('weeknd-save-tears')!,
      getTrackById('sabrina-espresso')!,
      getTrackById('swift-fortnight')!,
      getTrackById('rish-lost')!,
      getTrackById('swift-antihero')!,
      getTrackById('weeknd-starboy')!
    ]
  },
  {
    id: 'chart-global',
    name: 'Top 50 - Global',
    region: 'global',
    regionName: 'Global 🌐',
    description: 'The most streamed tracks worldwide, compiled with real-time global telemetry.',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    tracks: [
      getTrackById('weeknd-blinding')!,
      getTrackById('sabrina-espresso')!,
      getTrackById('swift-cruel')!,
      getTrackById('alka-agar-tum')!,
      getTrackById('weeknd-starboy')!,
      getTrackById('sabrina-please')!,
      getTrackById('swift-blank')!,
      getTrackById('alka-bole-chudiyan')!,
      getTrackById('rish-hiway')!
    ]
  }
];
