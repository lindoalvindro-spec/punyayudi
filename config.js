/**
 * ============================================================================
 * KONFIGURASI WEBSITE UCAPAN NEW YEAR — KHUSUS YUDI PANDAWA
 * ============================================================================
 * Cukup edit file ini untuk mengganti PIN, panggilan, isi surat, teks tiap
 * halaman, lagu latar, dan GIF tanpa mengubah kode utama.
 */

window.GREETING_CONFIG = {
  // Judul tab browser & preview share
  pageTitle: "Happy New Year Yudi Pandawa 🤍",

  // Password 6 digit untuk membuka kejutan
  passcode: "121227",

  // Musik latar: "Sabda Cinta" - Budi Doremi (sudah di-fade halus untuk loop)
  audio: {
    src: "assets/audio/bgm.mp3",
    volume: 0.72,
    loop: true,
  },

  // Pengaturan tiap layar / slide
  screens: {
    // 1. Layar Lock / Passcode Gate
    lock: {
      headingLine1: "hallo Yudi sayanggg!!",
      headingLine2: "ada kejutan nihh 🤍",
      subtitle: "coba masukin passwordnya duluu hihiii",
      clue: "clue: tanggal spesial kitaa 🤍",
      gif: "assets/gifs/01-group.webp",
      gifAlt: "Nailong ramai-ramai menari gembira",
      wrongMessages: [
        "ehh salah sayanggg, coba diinget lagi yaa 🙈",
        "hmmm bukan itu deh Yudi, coba cek clue-nya lagii 🤍",
        "masa lupa tanggal spesial kita sihh 😭 coba lagi!",
      ],
    },

    // 2. Layar Berhasil Dibuka
    unlock: {
      headingLine1: "WAAAAA!!",
      headingLine2: "berhasil dibukaaa 😭🤍",
      subtitle: "ternyata kamu masih inget passwordnya hihiii.",
      buttonText: "tap disinii sayang",
      buttonIcon: "♡",
      gif: "assets/gifs/02-peek.webp",
      gifAlt: "Nailong mengintip malu-malu",
    },

    // 3. Layar Pertanyaan Interaktif
    question: {
      heading: "Yudi sayanggg, udah siap masuk ke tahun yang baru bareng aku??",
      yesButtonText: "OF COURSEEEE!!",
      noButtonText: "hmm pikir-pikir dulu",
      gif: "assets/gifs/03-pleading.webp",
      gifAlt: "Nailong memelas dengan mata lucu",
      teaseResponses: [
        "LAHHH kok mikir-mikir 😭 ayoo dong sayang, masa nggak excited sama aku?!",
        "ihh masih mikir juga?! tombol kuning di sebelah kiri lebih lucuu tauu 🥺",
        "gaboleh nolak yaa Yudi, pokoknya tahun baru harus bareng aku terusss 😤💛",
      ],
    },

    // 4. Layar Excited / Siap-Siap
    excited: {
      heading: "YEAYYYY!!",
      body: "makasih udah mau buka kejutan kecil dari aku. sekarang siap-siap yaa, ada pesan spesial buat manusia favorit akuuu 🤍",
      buttonText: "GASSS BUKA!!",
      buttonIcon: "♡",
      gif: "assets/gifs/04-excited.webp",
      gifAlt: "Nailong menari gembira",
    },

    // 5. Layar Ucapan Utama
    greeting: {
      heading: "HAPPY NEW YEAR 2027!!",
      body: "new year, new memories, but still the same person i wanna spend my days with. YOUUU, Yudi!! 🤍",
      buttonText: "next surprise",
      buttonIcon: "🤍",
      gif: "assets/gifs/05-giggle.webp",
      gifAlt: "Nailong memberikan hati kuning",
    },

    // 6. Layar Surat Panjang (Scrollable)
    letter: {
      headingLine1: "HAPPY NEW YEAR",
      headingLine2: "YUDI PANDAWA!!!",
      salutation: "selamat tahun baru, Yudi Pandawa 🥳🤍",
      paragraphs: [
        "aku cuman mau bilang terima kasih untuk semua hal kecil dan besar yang sudah kamu usahakan buat kita, buat aku.",
        "untuk sabar mu yang sering kali lebih besar dari egoku, untuk kabar yang selalu kamu usahain meskipun capek atau sibuk, karena dari situ aku merasa ditemani dan diperjuangkan.",
        "salah satu kebahagianku di tahun ini adalah bersamamu dengan segala versi baikmu. untuk ke depannya aku hanya ingin berjalan dan mewujudkan mimpi-mimpi kita berdua.",
        "aku tau perjalanan kita untuk bisa mewujudkan itu sangat sulit, namun terimakasih karena kamu tidak pernah mundur dan selalu meyakinkan aku bahwa kita bisa melewati semuanya bersama.",
        "walaupun ke depannya nanti tidak tau bagaimana, yang jelas aku ingin tumbuh bersamamu. i love you sayanggg 💖💖💖",
      ],
      closing: "with lots of love, 🤍",
      signature: "",
      scrollHint: "scroll ke bawah yaa ↓",
      buttonText: "next surprise",
      buttonIcon: "🤍",
    },

    // 7. Layar Cheers
    cheers: {
      headingLine1: "CHEERS TO",
      headingLine2: "2027!!",
      body1: "makasih ya Yudi udah jadi salah satu cerita paling indah di hidup aku. i'm so lucky to have youuu! 🥹",
      body2: "more laughter, more hugs, more memories, and more us!!",
      buttonText: "last one",
      buttonIcon: "♡",
      gif: "assets/gifs/06-hearts.webp",
      gifAlt: "Nailong memeluk hati penuh cinta",
    },

    // 8. Layar Penutup & Replay
    finale: {
      headingLine1: "LET'S MAKE",
      headingLine2: "2027 UNFORGETTABLE!!",
      body: "tahun baru, cerita baru, tapi orang favorit aku tetap kamu, Yudi. see you in every beautiful moment, sayanggg!! 🤍",
      closingLine: "i love you, always. ♡",
      buttonText: "replay",
      buttonIcon: "♡",
      gif: "assets/gifs/07-blush.webp",
      gifAlt: "Nailong tersipu malu",
    },
  },
};
