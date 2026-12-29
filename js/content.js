/* =====================================================================
   CONTENT FILE — Official Website of Sheik Ebunoluwapo Al-Hareery
   ---------------------------------------------------------------------
   This is the ONE file you edit to update the website.

   Rules:
   - Text goes between quotes: "like this".
   - Every item in a list ends with a comma.
   - Leave a field as "" (empty) and that line or section is hidden
     automatically on the website. Never type "coming soon".
   - After editing, save, refresh the page in your browser to check,
     then upload (push) to GitHub.
   ===================================================================== */

window.SITE = {

  /* ---------- Identity ---------- */
  name: "Sheik Ebunoluwapo Al-Hareery",
  fullName: "Sheik Ibrahim Yushau Adebayo Ebunoluwapo Olohungbebe",
  knownAs: "Al Hareery",

  /* ---------- Email (split into parts to hide it from spam bots) ----------
     The site joins these parts into: user@domain                          */
  email: { user: "iyushau17", domain: "gmail.com" },

  /* ---------- WhatsApp ----------
     number: country code + number, digits only (no +, no spaces).
     display: how the number is shown on the site.
     Leave number "" to hide every WhatsApp button.                      */
  whatsapp: { number: "2348174800101", display: "+234 817 480 0101" },

  /* ---------- Social links ----------
     To add a platform, copy one line and change name, url and short.
     "short" is the 1–2 letters shown in the round badge.
     Leave url "" to hide a platform (TikTok is hidden until supplied).   */
  social: [
    { name: "YouTube",     short: "YT", url: "https://youtube.com/channel/UC5sTAiSW4FrmOBPI5FCHdwQ" },
    { name: "Facebook",    short: "f",  url: "https://www.facebook.com/ibrahim.yushau.73" },
    { name: "Instagram",   short: "IG", url: "https://www.instagram.com/ebunoluwapoalhareery" },
    { name: "Spotify",     short: "S",  url: "https://open.spotify.com/artist/1WkVVBvluOJmGQEnQhH2hx" },
    { name: "Audiomack",   short: "AM", url: "https://audiomack.com/ebunoluwapoalhareery" },
    { name: "Apple Music", short: "♪",  url: "https://music.apple.com/ng/artist/sheik-ebunoluwapo-al-hareery/1881553056" },
    { name: "TikTok",      short: "TT", url: "" }
  ],

  /* ---------- Books ----------
     To add a book, copy one { ... }, block, paste it at the end of the list
     and change the details. Example:

     {
       titleArabic: "عنوان الكتاب",
       titleEnglish: "",              // optional English title
       description: "One line about the book",
       category: "Education",
       cover: "assets/images/covers/my-book.jpg",   // "" = elegant automatic cover
       year: "", publisher: "", pages: "", isbn: "",
       download: ""                   // "" = no download button (default)
     },
  */
  books: [
    { titleArabic: "اليتيم", titleEnglish: "", description: "An Arabic poetic drama.", category: "Drama",
      cover: "assets/images/covers/al-yateem.jpg", year: "", publisher: "", pages: "", isbn: "", download: "" },
    { titleArabic: "قرية المتكلمين بالقرآن", titleEnglish: "", description: "An Arabic literary prose story.", category: "Prose",
      cover: "assets/images/covers/qaryat-al-mutakallimin.jpg", year: "", publisher: "", pages: "", isbn: "", download: "" },
    { titleArabic: "إرشاد المتعلم إلى طريق التعلم", titleEnglish: "", description: "A guide for students on the path to learning.", category: "Education",
      cover: "assets/images/covers/irshad-al-mutaallim.jpg", year: "", publisher: "", pages: "", isbn: "", download: "" },
    { titleArabic: "أشعة البردة", titleEnglish: "", description: "A literary work inspired by Al-Burdah.", category: "Literature",
      cover: "assets/images/covers/ashiat-al-burdah.jpg", year: "", publisher: "", pages: "", isbn: "", download: "" },
    { titleArabic: "الفرصة", titleEnglish: "", description: "A poetic drama for children.", category: "Children",
      cover: "assets/images/covers/al-fursah.jpg", year: "", publisher: "", pages: "", isbn: "", download: "" }
  ],

  /* ---------- Lectures ----------
     The YouTube and Spotify players show his latest uploads automatically.
     To feature a single lecture, add it to "items". Example:

     {
       title: "Tafsir session, part 1",
       category: "Tafsir",
       youtubeId: "dQw4w9WgXcQ",     // the code after watch?v= in a YouTube link
       audioUrl: "",                 // a Spotify or Audiomack link, optional
       date: "2026-12-01"
     },
  */
  /* ---------- Short audio played on the website ----------
     Shown as a "tap to play" player on the homepage and Lectures page.
     To replace it, put a new MP3 in assets/audio/ and change "file" and "duration".
     Leave file "" to hide the player. */
  featuredAudio: {
    title: "Pataki Adua (The Importance of Prayer)",
    file: "assets/audio/short-lecture.mp3",
    duration: "0:29"
  },

  lectures: {
    youtubePlaylist: "https://www.youtube.com/embed/videoseries?list=UU5sTAiSW4FrmOBPI5FCHdwQ",
    spotifyArtist:   "https://open.spotify.com/embed/artist/1WkVVBvluOJmGQEnQhH2hx",
    items: []
  },

  /* ---------- Hasby Robby Global Family ----------
     Official spelling: "Hasby Robby" (confirmed by the client).            */
  hasbyRobby: {
    tagline: "Hasby Robby Global Family is the prayer group of Sheik Ebunoluwapo Al-Hareery. Members gather at Masjid Hasby Rabby in Casso, Lagos.",
    description: "",           // 1–3 sentences about the group
    headerImage: "assets/images/mosque/prayer-hall.jpg",   // banner at the top of the page
    cardImage: "assets/images/mosque/exterior-thumb.jpg",  // picture on the homepage card
    mosque: {
      name: "Masjid Hasby Rabby",  // as written on the mosque building
      address: "93 Suberu Oje Road, Casso, Lagos State",
      mapsUrl: "https://maps.app.goo.gl/WgemdCGoWvHT1ci18",
      times: [
        // { day: "Every Thursday", time: "After Isha", what: "Dhikr and Du'a" },
      ]
    },
    activities: [
      // { title: "Weekly Du'a gathering", when: "Thursdays after Isha", description: "One line.", image: "" },
    ],
    prayerBook: "assets/files/prayer-book.pdf",   // download file — "" hides the download buttons
    prayerBookSize: "8 MB",                       // shown on the download button
    prayerBookPages: 60,                          // number of page images in assets/prayer-book/
                                                  // (page-01.webp, page-02.webp ...) — 0 hides "Read online"
    joinText: "",              // how to join, in a sentence or two
    whatsapp: "",              // optional WhatsApp group link
    gallery: [
      // "thumb" is the small picture in the grid; "src" is the large one that opens when tapped
      { src: "assets/images/mosque/exterior.jpg", thumb: "assets/images/mosque/exterior-thumb.jpg", alt: "Masjid Hasby Rabby from outside" },
      { src: "assets/images/mosque/mihrab.jpg", thumb: "assets/images/mosque/mihrab-thumb.jpg", alt: "The mihrab and minbar, with the HRIGF emblem" },
      { src: "assets/images/mosque/prayer-hall.jpg", thumb: "assets/images/mosque/prayer-hall-thumb.jpg", alt: "The prayer hall looking towards the mihrab" },
      { src: "assets/images/mosque/prayer-hall-2.jpg", thumb: "assets/images/mosque/prayer-hall-2-thumb.jpg", alt: "The prayer hall with its patterned arch windows" },
      { src: "assets/images/mosque/prayer-hall-3.jpg", thumb: "assets/images/mosque/prayer-hall-3-thumb.jpg", alt: "The prayer hall seen from the front, with calligraphy on the far wall" },
      { src: "assets/images/mosque/calligraphy.jpg", thumb: "assets/images/mosque/calligraphy-thumb.jpg", alt: "Illuminated Arabic calligraphy panel" }
    ]
  },

  /* ---------- The Madrasah ---------- */
  madrasah: {
    nameArabic:  "مؤسسة حسبي ربي للتعليم العربي والإسلامي في لاغوس نيجيريا",
    nameEnglish: "Mu'assasatu Hasby Rabby for Arabic and Islamic Studies",
    city: "Lagos, Nigeria",
    description: "",           // 1–3 sentences about the Madrasah
    headerImage: "assets/images/mosque/mihrab.jpg",        // banner at the top of the Madrasah page
    cardImage: "assets/images/mosque/mihrab-thumb.jpg",    // picture on the homepage card
    address: "93 Suberu Oje Road, Casso, Lagos State",
    mapsUrl: "https://maps.app.goo.gl/WgemdCGoWvHT1ci18",
    programmes: [
      // { name: "Qur'an memorisation (Hifz)", schedule: "Saturdays and Sundays, 9am–1pm", description: "" },
    ],
    admissions: "",            // who can enrol and how to apply
    gallery: [
      // { src: "assets/images/madrasah/class-1.jpg", alt: "Describe the photo" },
    ]
  },

  /* ---------- Hasby Rabby Islamic Global Foundation ---------- */
  /* ---------- Da'wah journeys (newest first) ----------
     Each trip: title, place, date (optional), description (optional),
     photos (first one is the main photo), credit (optional). */
  journeys: [
    {
      title: "Da’wah Movement",
      place: "Abidjan, Côte d’Ivoire",
      date: "",
      description: "",
      credit: "Photos: Titilope Photography",
      photos: [
        { src: "assets/images/journeys/abidjan-hall.jpg", thumb: "assets/images/journeys/abidjan-hall-thumb.jpg", alt: "A full mosque in Abidjan listening to the Sheik's lecture" },
        { src: "assets/images/journeys/abidjan-lecture.jpg", thumb: "assets/images/journeys/abidjan-lecture-thumb.jpg", alt: "The Sheik delivering a lecture to the congregation in Abidjan" },
        { src: "assets/images/journeys/abidjan-lectern.jpg", thumb: "assets/images/journeys/abidjan-lectern-thumb.jpg", alt: "The Sheik at the lectern in Abidjan, Côte d'Ivoire" }
      ]
    }
  ],

  hrigf: {
    name: "Hasby Rabby Islamic Global Foundation (HRIGF)",
    description: ""            // 1–3 sentences, shown on the About page
  },

  /* ---------- Homepage extras (hidden while empty) ---------- */
  home: {
    stats: [
      // { value: "5", label: "Books" },
    ],
    quote: { arabic: "", english: "", source: "" }
  }
};
