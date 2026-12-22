/**
 * ============================================================================
 *  CONFIG — UBAH SEMUA IDENTITAS, LIRIK, VOUCHER & WRAPPED DI SINI
 * ============================================================================
 */
const CONFIG = {
  // Identitas & momen utama
  partnerName: "[NAMA_PACAR]",
  senderName: "[NAMA_KAMU]",
  moment: "Anniversary", // Contoh: "Ulang Tahun" | "Anniversary" | "Ucapan Sayang"
  startDate: "2025-02-14", // Format YYYY-MM-DD (dipakai untuk hitungan hari di tab Wrapped)
  whatsappNumber: "6281234567890", // Format internasional tanpa "+" atau spasi (mis. 62812...)

  // Pengaturan audio:
  // - allowCustomMusic: true memungkinkan pembeli upload lagu sendiri (.mp3/.m4a/.wav) atau tempel link URL langsung dari tombol "Musik".
  // - enableLocalAudio: biarkan false selama folder assets/audio/ kosong (otomatis putar Lo-fi Synth tanpa error 404).
  //   Ubah ke true jika Anda ingin menaruh file statis track-1.mp3 s/d track-4.mp3 di assets/audio/.
  allowCustomMusic: true,
  enableLocalAudio: false,

  // Tampilkan tombol "Edit Nama" di tab Diputar untuk preview cepat
  allowQuickNameEdit: true,

  // Metadata tab Playlist
  playlist: {
    title: "Our Story",
    description:
      "Kumpulan pesan kecil, hal-hal yang paling aku syukuri, dan janji sederhana yang kutulis khusus buat kamu.",
    cover: "assets/images/playlist-cover.jpg",
    year: "2026",
  },

  // Daftar 4 track pesan
  // Catatan: Anda bisa pakai placeholder {{partnerName}}, {{senderName}}, atau {{moment}} di dalam lirik.
  tracks: [
    {
      id: "track-1",
      title: "Ucapan Utama",
      durationSec: 48, // Dipakai saat mode fallback lo-fi Web Audio aktif
      audioSrc: "assets/audio/track-1.mp3",
      cover: "assets/images/track-1.jpg",
      theme: {
        ambientFrom: "#1d523d",
        ambientMid: "#132920",
        lyricsBg: "#1b5e43",
        accent: "#1DB954",
        lofiKey: "warm",
      },
      lyrics: [
        { time: 0, text: "Selamat {{moment}}, {{partnerName}}." },
        { time: 6, text: "Aku sengaja bikin halaman kecil ini biar beda dari chat biasa." },
        { time: 13, text: "Di antara hari-hari yang kadang ramai dan kadang melelahkan," },
        { time: 20, text: "kehadiran kamu selalu punya cara tenang buat bikin semuanya terasa lebih ringan." },
        { time: 28, text: "Terima kasih sudah jadi rumah yang paling nyaman untukku pulang." },
        { time: 36, text: "Putar semua track-nya pelan-pelan ya — semuanya kutulis dari hati." },
        { time: 43, text: "Dengan sayang, {{senderName}}." },
      ],
    },
    {
      id: "track-2",
      title: "Hal-Hal Kecil yang Aku Suka",
      durationSec: 52,
      audioSrc: "assets/audio/track-2.mp3",
      cover: "assets/images/track-2.jpg",
      theme: {
        ambientFrom: "#243b6b",
        ambientMid: "#141d31",
        lyricsBg: "#27447c",
        accent: "#1DB954",
        lofiKey: "dreamy",
      },
      lyrics: [
        { time: 0, text: "Banyak orang suka momen besar, tapi aku justru jatuh cinta sama hal kecilmu." },
        { time: 8, text: "Caramu cerita panjang lebar soal hal yang bikin kamu excited." },
        { time: 16, text: "Tawa lepasmu saat ada candaan receh yang sebenarnya nggak lucu-lucu amat." },
        { time: 24, text: "Cara kamu tetap nanya 'sudah makan belum?' di tengah sibuknya harimu." },
        { time: 32, text: "Ekspresi seriusmu waktu milih makanan atau film yang mau kita tonton." },
        { time: 40, text: "Hal-hal kecil itulah yang pelan-pelan bikin setiap hariku terasa penuh." },
        { time: 47, text: "Dan aku nggak pernah bosan merhatiin semuanya." },
      ],
    },
    {
      id: "track-3",
      title: "Terima Kasih Sudah Bertahan",
      durationSec: 50,
      audioSrc: "assets/audio/track-3.mp3",
      cover: "assets/images/track-3.jpg",
      theme: {
        ambientFrom: "#694121",
        ambientMid: "#2b1c11",
        lyricsBg: "#7d4c23",
        accent: "#1DB954",
        lofiKey: "nostalgic",
      },
      lyrics: [
        { time: 0, text: "Aku tahu perjalanan kita nggak selalu mulus tanpa salah paham." },
        { time: 7, text: "Ada hari di mana kita sama-sama capek dan butuh waktu buat tenang." },
        { time: 15, text: "Tapi terima kasih sudah memilih buat tetap duduk, ngobrol, dan dengerin." },
        { time: 23, text: "Terima kasih sudah sabar menghadapi kekuranganku yang masih banyak belajar." },
        { time: 31, text: "Bukan karena kita sempurna, tapi karena kita mau sama-sama berproses." },
        { time: 39, text: "Aku selalu bersyukur kamu masih menggenggam tanganku sampai hari ini." },
        { time: 45, text: "Terima kasih sudah bertahan sejauh ini, {{partnerName}}." },
      ],
    },
    {
      id: "track-4",
      title: "Harapan Kita ke Depan",
      durationSec: 54,
      audioSrc: "assets/audio/track-4.mp3",
      cover: "assets/images/track-4.jpg",
      theme: {
        ambientFrom: "#5b294c",
        ambientMid: "#261422",
        lyricsBg: "#6d305b",
        accent: "#1DB954",
        lofiKey: "starry",
      },
      lyrics: [
        { time: 0, text: "Kalau boleh minta satu hal sederhana untuk hari-hari ke depan," },
        { time: 8, text: "aku cuma ingin kita tetap sehat, bahagia, dan saling menjaga." },
        { time: 16, text: "Semoga makin banyak tempat baru yang bisa kita datangi berdua." },
        { time: 24, text: "Makin banyak kopi sore, obrolan panjang, dan mimpi yang satu per satu terwujud." },
        { time: 33, text: "Kalaupun nanti ada badai kecil, semoga kita tetap jadi tim yang saling menguatkan." },
        { time: 41, text: "Jangan lupa klaim voucher kencan di tab Playlist ya — gratis seumur hidup!" },
        { time: 49, text: "Aku selalu siap jadi teman ceritamu hari ini, besok, dan seterusnya." },
      ],
    },
  ],

  // 3 Bonus Track: Voucher Kencan (status tersimpan di localStorage)
  vouchers: [
    {
      id: "voucher-kopi",
      title: "Traktir Kopi / Matcha",
      description: "Berlaku kapan pun kamu lagi pengin jajan minuman manis atau butuh teman ngobrol santai.",
      tag: "Sweet Treat",
      icon: "coffee",
    },
    {
      id: "voucher-movie",
      title: "Movie Night Bebas Pilih",
      description: "Kamu bebas pilih film dan camilan favoritmu tanpa veto. Aku yang siapin semuanya.",
      tag: "Cozy Night",
      icon: "clapperboard",
    },
    {
      id: "voucher-date",
      title: "Jalan Sore & Makan Bebas Pilih",
      description: "Bebas tentuin rute jalan sore dan tempat makan yang paling kamu kangenin tanpa debat.",
      tag: "Quality Time",
      icon: "utensils",
    },
  ],

  // Data tab Wrapped
  wrapped: {
    badge: "OUR STORY WRAPPED",
    cover: "assets/images/wrapped-cover.jpg",
    topMood: {
      label: "Tenang & Nyaman",
      detail: "Selalu jadi tempat pulang favoritku",
    },
    topActivity: {
      label: "Ngobrol Random Tengah Malam",
      detail: "Dari topik serius sampai hal receh",
    },
    caption:
      "Terima kasih sudah jadi bagian paling hangat di setiap hari-hariku. Semoga cerita kita terus bertambah panjang dan seru.",
    replyPlaceholder: "Tulis balasan, pesan manis, atau request kencan selanjutnya...",
    whatsappIntro: "Hai! Aku baru selesai buka halaman Our Story. Balasan / request aku:",
  },
};

/* ============================================================================
 *  APPLICATION STATE & PERSISTENCE
 * ============================================================================ */
const STORAGE_KEY = "our_story_spotify_greeting_v1";

const DEFAULT_STATE = {
  likedTracks: [],
  claimedVouchers: {},
  replies: [],
  profileOverride: null, // { partnerName, senderName, moment, startDate, whatsappNumber }
  contentOverrides: {
    playlistTitle: "",
    playlistDescription: "",
    tracks: {}, // { [trackId]: { title?, lyricsText? } }
    wrapped: null, // { caption?, topMoodLabel?, topMoodDetail?, topActivityLabel?, topActivityDetail? }
    vouchers: {}, // { [voucherId]: { title?, description? } }
  },
  customPhotos: {}, // { [slotKey]: { type: "file" | "url", url?, size? } }
  customMusic: {
    scope: "global", // "global" | "track"
    global: null, // { type: "file" | "url", name, size?, url? }
    tracks: {}, // { [trackId]: { type: "file" | "url", name, size?, url? } }
    volume: 0.75,
  },
};

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredCloneSafe(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const cm = parsed.customMusic && typeof parsed.customMusic === "object" ? parsed.customMusic : {};
    const co = parsed.contentOverrides && typeof parsed.contentOverrides === "object" ? parsed.contentOverrides : {};
    return {
      likedTracks: Array.isArray(parsed.likedTracks) ? parsed.likedTracks : [],
      claimedVouchers:
        parsed.claimedVouchers && typeof parsed.claimedVouchers === "object"
          ? parsed.claimedVouchers
          : {},
      replies: Array.isArray(parsed.replies) ? parsed.replies : [],
      profileOverride:
        parsed.profileOverride && typeof parsed.profileOverride === "object"
          ? parsed.profileOverride
          : null,
      contentOverrides: {
        playlistTitle: typeof co.playlistTitle === "string" ? co.playlistTitle : "",
        playlistDescription: typeof co.playlistDescription === "string" ? co.playlistDescription : "",
        tracks: co.tracks && typeof co.tracks === "object" ? co.tracks : {},
        wrapped: co.wrapped && typeof co.wrapped === "object" ? co.wrapped : null,
        vouchers: co.vouchers && typeof co.vouchers === "object" ? co.vouchers : {},
      },
      customPhotos:
        parsed.customPhotos && typeof parsed.customPhotos === "object"
          ? parsed.customPhotos
          : {},
      customMusic: {
        scope: cm.scope === "track" ? "track" : "global",
        global: cm.global && typeof cm.global === "object" ? cm.global : null,
        tracks: cm.tracks && typeof cm.tracks === "object" ? cm.tracks : {},
        volume:
          typeof cm.volume === "number" && cm.volume >= 0 && cm.volume <= 1
            ? cm.volume
            : 0.75,
      },
    };
  } catch {
    return structuredCloneSafe(DEFAULT_STATE);
  }
}

function structuredCloneSafe(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function savePersistedState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // Ignore storage quota / privacy mode failures gracefully
  }
}

const persisted = loadPersistedState();

const runtime = {
  activeTab: "playing",
  currentTrackIndex: 0,
  isPlaying: false,
  isMuted: false,
  shuffle: false,
  repeatMode: "off", // "off" | "all" | "one"
  currentTime: 0,
  duration: CONFIG.tracks[0].durationSec,
  audioMode: "synth", // "custom-track" | "custom-global" | "local" | "synth"
  localAudioFailed: {},
  customAudioFailed: {},
  activeCustomSrcKey: null,
  objectUrls: {}, // { [storeKey]: blobUrl }
  photoObjectUrls: {}, // { [slotKey]: blobUrl }
  musicScopeDraft: persisted.customMusic.scope || "global",
  selectedMusicTrackId: CONFIG.tracks[0].id,
  activeEditTab: "profil",
  selectedEditTrackId: CONFIG.tracks[0].id,
  trackDrafts: {}, // { [trackId]: { title, lyricsText } }
  pendingPhotoSlot: null,
  expandedPhotoUrlSlot: null,
  activeLyricIdx: 0,
  isScrubbing: false,
  lyricsModalOpen: false,
  editModalOpen: false,
  musicModalOpen: false,
  toastTimer: null,
  toastUndoAction: null,
};

/* ============================================================================
 *  INDEXEDDB STORE (UNTUK FILE AUDIO UPLOAD PEMBELI > 5 MB)
 * ============================================================================ */
const MUSIC_DB_NAME = "our_story_custom_audio_db";
const MUSIC_STORE_NAME = "audio_files";

const MusicStore = {
  dbPromise: null,
  open() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(MUSIC_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(MUSIC_STORE_NAME)) {
          db.createObjectStore(MUSIC_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open error"));
    });
    return this.dbPromise;
  },
  async put(key, blob) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(MUSIC_STORE_NAME, "readwrite");
      tx.objectStore(MUSIC_STORE_NAME).put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("IndexedDB write error"));
    });
  },
  async get(key) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(MUSIC_STORE_NAME, "readonly");
      const req = tx.objectStore(MUSIC_STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error("IndexedDB read error"));
    });
  },
  async remove(key) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(MUSIC_STORE_NAME, "readwrite");
      tx.objectStore(MUSIC_STORE_NAME).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("IndexedDB delete error"));
    });
  },
};

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

function validateHttpUrl(raw) {
  try {
    const u = new URL(String(raw || "").trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.href;
  } catch {
    return null;
  }
}

function getFileNameFromUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    const last = decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || "");
    return last || u.hostname;
  } catch {
    return "Link Audio";
  }
}

function setCachedObjectUrl(storeKey, blob) {
  if (runtime.objectUrls[storeKey]) {
    URL.revokeObjectURL(runtime.objectUrls[storeKey]);
  }
  const url = URL.createObjectURL(blob);
  runtime.objectUrls[storeKey] = url;
  return url;
}

function revokeCachedObjectUrl(storeKey) {
  if (runtime.objectUrls[storeKey]) {
    URL.revokeObjectURL(runtime.objectUrls[storeKey]);
    delete runtime.objectUrls[storeKey];
  }
}

function getProfile() {
  const o = persisted.profileOverride || {};
  return {
    partnerName: (o.partnerName || "").trim() || CONFIG.partnerName,
    senderName: (o.senderName || "").trim() || CONFIG.senderName,
    moment: (o.moment || "").trim() || CONFIG.moment,
    startDate: (o.startDate || "").trim() || CONFIG.startDate,
    whatsappNumber: (o.whatsappNumber || "").trim() || CONFIG.whatsappNumber,
  };
}

/* ============================================================================
 *  INDEXEDDB PHOTO STORE & CANVAS COMPRESSION
 * ============================================================================ */
const IMAGE_DB_NAME = "our_story_custom_images_db";
const IMAGE_STORE_NAME = "image_files";

const ImageStore = {
  dbPromise: null,
  open() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(IMAGE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IMAGE_STORE_NAME)) {
          db.createObjectStore(IMAGE_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open error"));
    });
    return this.dbPromise;
  },
  async put(key, blob) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMAGE_STORE_NAME, "readwrite");
      tx.objectStore(IMAGE_STORE_NAME).put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("IndexedDB write error"));
    });
  },
  async get(key) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMAGE_STORE_NAME, "readonly");
      const req = tx.objectStore(IMAGE_STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error("IndexedDB read error"));
    });
  },
  async remove(key) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMAGE_STORE_NAME, "readwrite");
      tx.objectStore(IMAGE_STORE_NAME).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("IndexedDB delete error"));
    });
  },
};

function setPhotoObjectUrl(slotKey, blob) {
  if (runtime.photoObjectUrls[slotKey]) {
    URL.revokeObjectURL(runtime.photoObjectUrls[slotKey]);
  }
  const url = URL.createObjectURL(blob);
  runtime.photoObjectUrls[slotKey] = url;
  return url;
}

function revokePhotoObjectUrl(slotKey) {
  if (runtime.photoObjectUrls[slotKey]) {
    URL.revokeObjectURL(runtime.photoObjectUrls[slotKey]);
    delete runtime.photoObjectUrls[slotKey];
  }
}

function compressImageToSquareBlob(file, size = 640, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const srcUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const minSide = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
        const sx = Math.floor(((img.naturalWidth || img.width) - minSide) / 2);
        const sy = Math.floor(((img.naturalHeight || img.height) - minSide) / 2);
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(srcUrl);
            if (blob) resolve(blob);
            else reject(new Error("Canvas compression failed"));
          },
          "image/jpeg",
          quality
        );
      } catch (err) {
        URL.revokeObjectURL(srcUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(srcUrl);
      reject(new Error("Image decode failed"));
    };
    img.src = srcUrl;
  });
}

function getPhotoSlots() {
  return [
    { key: "playlist", label: "Sampul Playlist", fallback: CONFIG.playlist.cover },
    ...CONFIG.tracks.map((t, idx) => ({
      key: t.id,
      label: `Track ${idx + 1} — ${getTrackData(idx).title}`,
      fallback: t.cover,
    })),
    { key: "wrapped", label: "Sampul Wrapped", fallback: CONFIG.wrapped.cover || CONFIG.playlist.cover },
  ];
}

function getPhotoSrc(slotKey, fallbackPath) {
  const rec = persisted.customPhotos?.[slotKey];
  if (rec?.type === "file" && runtime.photoObjectUrls[slotKey]) {
    return runtime.photoObjectUrls[slotKey];
  }
  if (rec?.type === "url" && rec.url) {
    return rec.url;
  }
  return fallbackPath;
}

function getPlaylistData() {
  const co = persisted.contentOverrides || {};
  return {
    title: (co.playlistTitle || "").trim() || CONFIG.playlist.title,
    description: (co.playlistDescription || "").trim() || CONFIG.playlist.description,
    cover: getPhotoSrc("playlist", CONFIG.playlist.cover),
    year: CONFIG.playlist.year,
  };
}

function buildTimedLyrics(baseTrack, lyricsText) {
  const lines = String(lyricsText || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (lines.length === 0) return baseTrack.lyrics;

  // Preserve original timestamps when line count matches
  if (lines.length === baseTrack.lyrics.length) {
    return lines.map((text, idx) => ({
      time: baseTrack.lyrics[idx].time,
      text,
    }));
  }

  // Otherwise evenly space lines across the track duration
  const total = Math.max(12, baseTrack.durationSec || 48);
  const step = Math.max(3, (total - 4) / lines.length);
  return lines.map((text, idx) => ({
    time: idx === 0 ? 0 : Math.min(total - 2, Math.round(idx * step)),
    text,
  }));
}

function getTrackData(indexOrId) {
  const baseTrack =
    typeof indexOrId === "number"
      ? CONFIG.tracks[indexOrId]
      : CONFIG.tracks.find((t) => t.id === indexOrId);
  if (!baseTrack) return CONFIG.tracks[0];
  const ov = persisted.contentOverrides?.tracks?.[baseTrack.id] || {};
  const title = (ov.title || "").trim() || baseTrack.title;
  const lyrics =
    typeof ov.lyricsText === "string" && ov.lyricsText.trim()
      ? buildTimedLyrics(baseTrack, ov.lyricsText)
      : baseTrack.lyrics;
  return {
    ...baseTrack,
    title,
    cover: getPhotoSrc(baseTrack.id, baseTrack.cover),
    lyrics,
  };
}

function getVoucherData(voucher) {
  const ov = persisted.contentOverrides?.vouchers?.[voucher.id] || {};
  return {
    ...voucher,
    title: (ov.title || "").trim() || voucher.title,
    description: (ov.description || "").trim() || voucher.description,
  };
}

function getWrappedData() {
  const ov = persisted.contentOverrides?.wrapped || {};
  const playlistCover = getPhotoSrc("playlist", CONFIG.playlist.cover);
  return {
    ...CONFIG.wrapped,
    cover: getPhotoSrc("wrapped", CONFIG.wrapped.cover || playlistCover),
    caption: (ov.caption || "").trim() || CONFIG.wrapped.caption,
    topMood: {
      label: (ov.topMoodLabel || "").trim() || CONFIG.wrapped.topMood.label,
      detail: (ov.topMoodDetail || "").trim() || CONFIG.wrapped.topMood.detail,
    },
    topActivity: {
      label: (ov.topActivityLabel || "").trim() || CONFIG.wrapped.topActivity.label,
      detail: (ov.topActivityDetail || "").trim() || CONFIG.wrapped.topActivity.detail,
    },
  };
}

function formatCopy(template) {
  const p = getProfile();
  return String(template || "")
    .replaceAll("{{partnerName}}", p.partnerName)
    .replaceAll("{{senderName}}", p.senderName)
    .replaceAll("{{moment}}", p.moment);
}

function formatTime(sec) {
  const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

/**
 * Safely swaps a Lucide icon inside a parent button/container,
 * because lucide.createIcons() replaces <i> with <svg> in place.
 */
function setIconInContainer(container, iconName, className = "") {
  if (!container) return;
  const existing = container.querySelector("svg, i[data-lucide]");
  const iconEl = document.createElement("i");
  iconEl.setAttribute("data-lucide", iconName);
  if (className) iconEl.className = className;
  if (existing) {
    existing.replaceWith(iconEl);
  } else {
    container.prepend(iconEl);
  }
  refreshIcons();
}

/* ============================================================================
 *  WARM LO-FI WEB AUDIO ENGINE (FALLBACK TANPA ERROR)
 * ============================================================================ */
const LOFI_CHORDS = {
  warm: [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 196.0, 246.94, 329.63], // Cmaj7
  ],
  dreamy: [
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
    [110.0, 164.81, 196.0, 261.63], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 329.63], // G6
  ],
  nostalgic: [
    [146.83, 185.0, 220.0, 277.18], // Dmaj7
    [123.47, 146.83, 185.0, 220.0], // Bm7
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [110.0, 164.81, 185.0, 220.0], // A6
  ],
  starry: [
    [155.56, 196.0, 233.08, 293.66], // Ebmaj7
    [130.81, 155.56, 196.0, 233.08], // Cm7
    [103.83, 155.56, 196.0, 233.08], // Abmaj9
    [116.54, 174.61, 207.65, 293.66], // Bb9
  ],
};

class LofiSynthEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.chordInterval = null;
    this.noiseSource = null;
    this.noiseGain = null;
    this.chordStep = 0;
    this.activeKey = "warm";
    this.volume = 0.75;
    this.running = false;
  }

  getTargetGain(muted) {
    if (muted || this.volume <= 0) return 0.0001;
    return Math.max(0.0001, 0.52 * this.volume);
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  startNoise() {
    if (!this.ctx || this.noiseSource) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 0.6;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.04;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    this.noiseSource = src;
    this.noiseGain = gain;
  }

  playChord(key) {
    if (!this.ctx || !this.running) return;
    const chords = LOFI_CHORDS[key] || LOFI_CHORDS.warm;
    const notes = chords[this.chordStep % chords.length];
    this.chordStep += 1;

    const now = this.ctx.currentTime;
    const duration = 3.9;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(680, now);
    filter.frequency.linearRampToValueAtTime(980, now + 0.8);
    filter.frequency.linearRampToValueAtTime(520, now + duration);
    filter.connect(this.masterGain);

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      // Slight tape-like warmth detune
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 3.5, now);

      const peak = idx === 0 ? 0.14 : 0.065;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 0.32 + idx * 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(now + idx * 0.04);
      osc.stop(now + duration + 0.05);
    });
  }

  start(key, muted) {
    if (!this.ensureContext()) return;
    this.activeKey = key || "warm";
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    const targetGain = this.getTargetGain(muted);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.25);

    this.startNoise();

    if (!this.running) {
      this.running = true;
      this.playChord(this.activeKey);
      this.chordInterval = window.setInterval(() => {
        if (this.running) this.playChord(this.activeKey);
      }, 3600);
    }
  }

  setKey(key) {
    this.activeKey = key || "warm";
    if (this.running) {
      this.chordStep = 0;
      this.playChord(this.activeKey);
    }
  }

  setVolume(vol, muted) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (!this.ctx || !this.masterGain || !this.running) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.getTargetGain(muted), now + 0.12);
  }

  setMuted(muted) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.getTargetGain(muted), now + 0.16);
  }

  stop() {
    this.running = false;
    if (this.chordInterval) {
      clearInterval(this.chordInterval);
      this.chordInterval = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
    }
  }
}

const synth = new LofiSynthEngine();
let synthTickHandle = null;
let lastTickMs = 0;

/* ============================================================================
 *  DOM REFERENCES
 * ============================================================================ */
const el = {
  localAudio: document.getElementById("localAudio"),
  ambientBg: document.getElementById("ambientBg"),
  tabPanels: {
    playing: document.getElementById("tab-playing"),
    playlist: document.getElementById("tab-playlist"),
    wrapped: document.getElementById("tab-wrapped"),
  },
  navButtons: Array.from(document.querySelectorAll(".nav-item")),

  // Now Playing
  btnHeaderPlaylist: document.getElementById("btnHeaderPlaylist"),
  npHeaderSubtitle: document.getElementById("npHeaderSubtitle"),
  btnOpenEditModal: document.getElementById("btnOpenEditModal"),
  btnOpenMusicModal: document.getElementById("btnOpenMusicModal"),
  coverFrame: document.getElementById("coverFrame"),
  npCoverImg: document.getElementById("npCoverImg"),
  npCoverFallbackTitle: document.getElementById("npCoverFallbackTitle"),
  npEqualizerBadge: document.getElementById("npEqualizerBadge"),
  npEqLabel: document.getElementById("npEqLabel"),
  npTrackTitle: document.getElementById("npTrackTitle"),
  npTrackSubtitle: document.getElementById("npTrackSubtitle"),
  btnLikeTrack: document.getElementById("btnLikeTrack"),
  progressSlider: document.getElementById("progressSlider"),
  timeCurrent: document.getElementById("timeCurrent"),
  timeDuration: document.getElementById("timeDuration"),
  audioSourcePill: document.getElementById("audioSourcePill"),
  btnShuffle: document.getElementById("btnShuffle"),
  btnPrev: document.getElementById("btnPrev"),
  btnPlayPause: document.getElementById("btnPlayPause"),
  playPauseIcon: document.getElementById("playPauseIcon"),
  btnNext: document.getElementById("btnNext"),
  btnRepeat: document.getElementById("btnRepeat"),
  repeatIcon: document.getElementById("repeatIcon"),
  npTrackCounter: document.getElementById("npTrackCounter"),
  btnMute: document.getElementById("btnMute"),
  muteIcon: document.getElementById("muteIcon"),
  muteLabel: document.getElementById("muteLabel"),
  lyricsLines: document.getElementById("lyricsLines"),
  btnExpandLyrics: document.getElementById("btnExpandLyrics"),

  // Playlist
  plCoverImg: document.getElementById("plCoverImg"),
  plMomentBadge: document.getElementById("plMomentBadge"),
  plTitle: document.getElementById("plTitle"),
  plSubtitle: document.getElementById("plSubtitle"),
  plDescription: document.getElementById("plDescription"),
  plMetaText: document.getElementById("plMetaText"),
  btnPlShuffle: document.getElementById("btnPlShuffle"),
  btnPlPlayAll: document.getElementById("btnPlPlayAll"),
  plPlayAllIcon: document.getElementById("plPlayAllIcon"),
  trackList: document.getElementById("trackList"),
  voucherCountBadge: document.getElementById("voucherCountBadge"),
  voucherList: document.getElementById("voucherList"),

  // Wrapped
  wrappedBadge: document.getElementById("wrappedBadge"),
  wrappedYear: document.getElementById("wrappedYear"),
  wrappedCoverImg: document.getElementById("wrappedCoverImg"),
  daysTogetherCount: document.getElementById("daysTogetherCount"),
  startDateFormatted: document.getElementById("startDateFormatted"),
  statMonths: document.getElementById("statMonths"),
  statHours: document.getElementById("statHours"),
  statLiked: document.getElementById("statLiked"),
  wrappedCaption: document.getElementById("wrappedCaption"),
  topMoodLabel: document.getElementById("topMoodLabel"),
  topMoodDetail: document.getElementById("topMoodDetail"),
  topActivityLabel: document.getElementById("topActivityLabel"),
  topActivityDetail: document.getElementById("topActivityDetail"),
  replyForm: document.getElementById("replyForm"),
  replyInput: document.getElementById("replyInput"),
  replyCharCount: document.getElementById("replyCharCount"),
  btnSendWhatsApp: document.getElementById("btnSendWhatsApp"),
  savedRepliesWrap: document.getElementById("savedRepliesWrap"),
  savedRepliesCount: document.getElementById("savedRepliesCount"),
  savedRepliesList: document.getElementById("savedRepliesList"),

  // Fullscreen Lyrics Modal
  lyricsModal: document.getElementById("lyricsModal"),
  modalLyricsTitle: document.getElementById("modalLyricsTitle"),
  modalLyricsSubtitle: document.getElementById("modalLyricsSubtitle"),
  modalLyricsScroll: document.getElementById("modalLyricsScroll"),
  btnCloseLyrics: document.getElementById("btnCloseLyrics"),
  modalTimeCurrent: document.getElementById("modalTimeCurrent"),
  modalTimeDuration: document.getElementById("modalTimeDuration"),
  modalProgressSlider: document.getElementById("modalProgressSlider"),
  modalBtnPrev: document.getElementById("modalBtnPrev"),
  modalBtnPlayPause: document.getElementById("modalBtnPlayPause"),
  modalPlayPauseIcon: document.getElementById("modalPlayPauseIcon"),
  modalBtnNext: document.getElementById("modalBtnNext"),

  // Edit Personalisasi Modal (Profil, Ucapan, Foto)
  editModal: document.getElementById("editModal"),
  editModalBackdrop: document.getElementById("editModalBackdrop"),
  btnCloseEditModal: document.getElementById("btnCloseEditModal"),
  editTabButtons: Array.from(document.querySelectorAll(".edit-tab-btn")),
  editPanelProfil: document.getElementById("editPanelProfil"),
  editPanelUcapan: document.getElementById("editPanelUcapan"),
  editPanelFoto: document.getElementById("editPanelFoto"),
  editProfileForm: document.getElementById("editProfileForm"),
  inputPartnerName: document.getElementById("inputPartnerName"),
  inputSenderName: document.getElementById("inputSenderName"),
  inputMoment: document.getElementById("inputMoment"),
  inputStartDate: document.getElementById("inputStartDate"),
  inputWhatsappNumber: document.getElementById("inputWhatsappNumber"),
  inputPlaylistTitle: document.getElementById("inputPlaylistTitle"),
  inputPlaylistDesc: document.getElementById("inputPlaylistDesc"),
  editTrackSelect: document.getElementById("editTrackSelect"),
  inputTrackTitle: document.getElementById("inputTrackTitle"),
  inputTrackLyrics: document.getElementById("inputTrackLyrics"),
  inputWrappedCaption: document.getElementById("inputWrappedCaption"),
  inputTopMoodLabel: document.getElementById("inputTopMoodLabel"),
  inputTopMoodDetail: document.getElementById("inputTopMoodDetail"),
  inputTopActivityLabel: document.getElementById("inputTopActivityLabel"),
  inputTopActivityDetail: document.getElementById("inputTopActivityDetail"),
  editVoucherFields: document.getElementById("editVoucherFields"),
  photoFileInput: document.getElementById("photoFileInput"),
  photoEditorList: document.getElementById("photoEditorList"),
  btnResetProfile: document.getElementById("btnResetProfile"),

  // Atur Musik Latar Modal
  musicModal: document.getElementById("musicModal"),
  musicModalBackdrop: document.getElementById("musicModalBackdrop"),
  btnCloseMusicModal: document.getElementById("btnCloseMusicModal"),
  musicScopeGlobal: document.getElementById("musicScopeGlobal"),
  musicScopeTrack: document.getElementById("musicScopeTrack"),
  musicTrackSelectWrap: document.getElementById("musicTrackSelectWrap"),
  musicTrackSelect: document.getElementById("musicTrackSelect"),
  musicStatusBadge: document.getElementById("musicStatusBadge"),
  musicStatusMeta: document.getElementById("musicStatusMeta"),
  musicStatusName: document.getElementById("musicStatusName"),
  btnClearMusic: document.getElementById("btnClearMusic"),
  btnCopyMusicShareLink: document.getElementById("btnCopyMusicShareLink"),
  musicFileInput: document.getElementById("musicFileInput"),
  btnTriggerMusicUpload: document.getElementById("btnTriggerMusicUpload"),
  musicUrlForm: document.getElementById("musicUrlForm"),
  musicUrlInput: document.getElementById("musicUrlInput"),
  musicVolumeSlider: document.getElementById("musicVolumeSlider"),
  musicVolumeValue: document.getElementById("musicVolumeValue"),

  // Toast
  toast: document.getElementById("toast"),
  toastMessage: document.getElementById("toastMessage"),
  toastUndoBtn: document.getElementById("toastUndoBtn"),
};

/* ============================================================================
 *  CONFETTI & TOAST HELPERS
 * ============================================================================ */
function fireConfettiFromElement(targetEl, colors = ["#1DB954", "#1ED760", "#FFFFFF", "#FDE047"]) {
  if (typeof window.confetti !== "function") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let origin = { x: 0.5, y: 0.55 };
  if (targetEl && typeof targetEl.getBoundingClientRect === "function") {
    const rect = targetEl.getBoundingClientRect();
    origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    };
  }

  window.confetti({
    particleCount: 42,
    spread: 62,
    startVelocity: 28,
    scalar: 0.9,
    ticks: 130,
    origin,
    colors,
    zIndex: 80,
  });
}

function showToast(message, undoCallback = null) {
  if (runtime.toastTimer) {
    clearTimeout(runtime.toastTimer);
    runtime.toastTimer = null;
  }

  el.toastMessage.textContent = message;
  runtime.toastUndoAction = undoCallback;
  el.toastUndoBtn.hidden = typeof undoCallback !== "function";
  el.toast.classList.add("is-visible");
  el.toast.setAttribute("aria-hidden", "false");

  runtime.toastTimer = window.setTimeout(() => {
    hideToast();
  }, undoCallback ? 4200 : 2600);
}

function hideToast() {
  el.toast.classList.remove("is-visible");
  el.toast.setAttribute("aria-hidden", "true");
  runtime.toastUndoAction = null;
}

/* ============================================================================
 *  AUDIO ENGINE CONTROLLER (CUSTOM UPLOAD / URL / LOCAL <audio> / LO-FI)
 * ============================================================================ */
function getCurrentTrack() {
  return getTrackData(runtime.currentTrackIndex);
}

function getCustomAudioRecord(scope, trackId) {
  if (!CONFIG.allowCustomMusic) return null;
  if (scope === "global") return persisted.customMusic.global || null;
  return persisted.customMusic.tracks?.[trackId] || null;
}

function getCustomStoreKey(scope, trackId) {
  return scope === "global" ? "global" : `track:${trackId}`;
}

function resolveAudioDescriptor(track) {
  const scope = persisted.customMusic.scope === "track" ? "track" : "global";

  // 1) Custom audio (uploaded file or pasted URL)
  if (CONFIG.allowCustomMusic) {
    const rec = getCustomAudioRecord(scope, track.id);
    const storeKey = getCustomStoreKey(scope, track.id);
    if (rec && !runtime.customAudioFailed[storeKey]) {
      const src = rec.type === "url" ? rec.url : runtime.objectUrls[storeKey] || null;
      if (src) {
        return {
          mode: scope === "global" ? "custom-global" : "custom-track",
          src,
          storeKey,
          name: rec.name || (rec.type === "url" ? getFileNameFromUrl(rec.url) : "Audio Upload"),
          record: rec,
        };
      }
    }
  }

  // 2) Static local assets/audio/
  if (CONFIG.enableLocalAudio && track.audioSrc && !runtime.localAudioFailed[track.id]) {
    return {
      mode: "local",
      src: track.audioSrc,
      storeKey: `local:${track.id}`,
      name: "Audio Lokal",
      record: null,
    };
  }

  // 3) Fallback warm Lo-fi Web Audio Synth
  return {
    mode: "synth",
    src: null,
    storeKey: null,
    name: "Lo-fi Synth",
    record: null,
  };
}

function applyVolume() {
  const vol = Math.max(0, Math.min(1, Number(persisted.customMusic.volume ?? 0.75)));
  el.localAudio.volume = vol;
  el.localAudio.muted = runtime.isMuted;
  synth.setVolume(vol, runtime.isMuted);
  if (el.musicVolumeSlider) {
    const pct = Math.round(vol * 100);
    el.musicVolumeSlider.value = String(pct);
    el.musicVolumeSlider.style.setProperty("--progress-pct", `${pct}%`);
  }
  if (el.musicVolumeValue) {
    el.musicVolumeValue.textContent = `${Math.round(vol * 100)}%`;
  }
}

function usesVirtualTimer() {
  return runtime.audioMode === "synth" || runtime.audioMode === "custom-global";
}

function startSynthTimer() {
  stopSynthTimer();
  lastTickMs = performance.now();
  synthTickHandle = window.setInterval(() => {
    if (!runtime.isPlaying || !usesVirtualTimer() || runtime.isScrubbing) {
      lastTickMs = performance.now();
      return;
    }
    const now = performance.now();
    const dt = Math.min(1, Math.max(0, (now - lastTickMs) / 1000));
    lastTickMs = now;
    runtime.currentTime += dt;

    if (runtime.currentTime >= runtime.duration) {
      handleTrackEnded();
      return;
    }
    updatePlaybackProgressUI();
  }, 120);
}

function stopSynthTimer() {
  if (synthTickHandle) {
    clearInterval(synthTickHandle);
    synthTickHandle = null;
  }
}

function syncAudioSourceForCurrentTrack({ resetTime = true, preserveGlobalPlayback = true } = {}) {
  const track = getCurrentTrack();
  const desc = resolveAudioDescriptor(track);
  const prevMode = runtime.audioMode;
  const prevKey = runtime.activeCustomSrcKey;

  runtime.audioMode = desc.mode;
  runtime.activeCustomSrcKey = desc.storeKey;

  if (desc.mode === "custom-global") {
    synth.stop();
    el.localAudio.loop = true;
    const sameGlobal = preserveGlobalPlayback && prevMode === "custom-global" && prevKey === desc.storeKey && el.localAudio.src;
    if (!sameGlobal) {
      el.localAudio.src = desc.src;
      applyVolume();
      el.localAudio.load();
    }
    runtime.duration = track.durationSec || 48;
  } else if (desc.mode === "custom-track" || desc.mode === "local") {
    synth.stop();
    stopSynthTimer();
    el.localAudio.loop = false;
    if (el.localAudio.src !== desc.src || prevKey !== desc.storeKey || resetTime) {
      el.localAudio.src = desc.src;
      applyVolume();
      if (resetTime) el.localAudio.currentTime = 0;
      el.localAudio.load();
    }
    if (resetTime) runtime.duration = track.durationSec || 48;
  } else {
    el.localAudio.pause();
    el.localAudio.loop = false;
    el.localAudio.removeAttribute("src");
    synth.setKey(track.theme.lofiKey);
    runtime.duration = track.durationSec || 48;
  }
}

function loadTrack(index, { autoplay = false } = {}) {
  const count = CONFIG.tracks.length;
  runtime.currentTrackIndex = ((index % count) + count) % count;
  const track = getCurrentTrack();

  runtime.currentTime = 0;
  runtime.activeLyricIdx = 0;
  runtime.duration = track.durationSec || 48;

  // Apply track theme colors smoothly
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--ambient-from", track.theme.ambientFrom);
  rootStyle.setProperty("--ambient-mid", track.theme.ambientMid);
  rootStyle.setProperty("--lyrics-bg", track.theme.lyricsBg);
  rootStyle.setProperty("--track-accent", track.theme.accent || "#1DB954");

  syncAudioSourceForCurrentTrack({ resetTime: true, preserveGlobalPlayback: true });

  renderNowPlaying();
  renderLyrics();
  renderPlaylistTracks();
  updatePlaybackProgressUI();

  if (autoplay) {
    playPlayback();
  } else {
    pausePlayback();
  }
}

function playPlayback() {
  const track = getCurrentTrack();
  runtime.isPlaying = true;
  applyVolume();

  if (runtime.audioMode === "custom-global" || runtime.audioMode === "custom-track" || runtime.audioMode === "local") {
    if (runtime.audioMode === "custom-global") {
      startSynthTimer();
    }
    const playPromise = el.localAudio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        // Ignore AbortError when quickly switching tracks/pausing
        if (err && err.name === "AbortError") return;
        // Fallback to synth cleanly if browser refuses audio or source failed
        if (runtime.audioMode === "local") {
          runtime.localAudioFailed[track.id] = true;
        } else if (runtime.activeCustomSrcKey) {
          runtime.customAudioFailed[runtime.activeCustomSrcKey] = true;
        }
        runtime.audioMode = "synth";
        runtime.activeCustomSrcKey = null;
        synth.start(track.theme.lofiKey, runtime.isMuted);
        startSynthTimer();
        updateAudioSourceBadge();
        renderMusicModalStatus();
        showToast("Audio gagal diputar, beralih ke Lo-fi Synth");
      });
    }
  } else {
    synth.start(track.theme.lofiKey, runtime.isMuted);
    startSynthTimer();
  }

  updatePlaybackStateUI();
}

function pausePlayback() {
  runtime.isPlaying = false;
  if (runtime.audioMode === "local" || runtime.audioMode === "custom-track" || runtime.audioMode === "custom-global") {
    el.localAudio.pause();
  }
  synth.stop();
  stopSynthTimer();
  updatePlaybackStateUI();
}

function togglePlayPause() {
  if (runtime.isPlaying) {
    pausePlayback();
  } else {
    if (runtime.currentTime >= runtime.duration - 0.15) {
      seekTo(0);
    }
    playPlayback();
  }
}

function seekTo(seconds) {
  const clamped = Math.max(0, Math.min(runtime.duration, Number(seconds) || 0));
  runtime.currentTime = clamped;
  if (
    (runtime.audioMode === "local" || runtime.audioMode === "custom-track") &&
    Number.isFinite(el.localAudio.duration)
  ) {
    el.localAudio.currentTime = clamped;
  }
  lastTickMs = performance.now();
  updatePlaybackProgressUI();
}

function getNextTrackIndex(direction = 1) {
  const total = CONFIG.tracks.length;
  if (runtime.shuffle && total > 1 && direction === 1) {
    let pick = runtime.currentTrackIndex;
    while (pick === runtime.currentTrackIndex) {
      pick = Math.floor(Math.random() * total);
    }
    return pick;
  }
  return (runtime.currentTrackIndex + direction + total) % total;
}

function handleNextTrack(forcePlay = runtime.isPlaying) {
  const nextIdx = getNextTrackIndex(1);
  loadTrack(nextIdx, { autoplay: forcePlay });
}

function handlePrevTrack() {
  // Match Spotify behavior: if played > 3s, restart current track first
  if (runtime.currentTime > 3) {
    seekTo(0);
    return;
  }
  const prevIdx = getNextTrackIndex(-1);
  loadTrack(prevIdx, { autoplay: runtime.isPlaying });
}

function handleTrackEnded() {
  if (runtime.repeatMode === "one") {
    seekTo(0);
    playPlayback();
    return;
  }
  const isLast = runtime.currentTrackIndex === CONFIG.tracks.length - 1;
  if (runtime.repeatMode === "all" || runtime.shuffle || !isLast) {
    loadTrack(getNextTrackIndex(1), { autoplay: true });
  } else {
    runtime.currentTime = runtime.duration;
    pausePlayback();
    updatePlaybackProgressUI();
  }
}

function cycleRepeatMode() {
  const order = ["off", "all", "one"];
  const next = order[(order.indexOf(runtime.repeatMode) + 1) % order.length];
  runtime.repeatMode = next;
  updatePlaybackControlsUI();

  const labels = {
    off: "Ulangi mati",
    all: "Ulangi semua track",
    one: "Ulangi track ini",
  };
  showToast(labels[next]);
}

function toggleShuffle() {
  runtime.shuffle = !runtime.shuffle;
  updatePlaybackControlsUI();
  showToast(runtime.shuffle ? "Mode acak aktif" : "Mode acak nonaktif");
}

function toggleMute() {
  runtime.isMuted = !runtime.isMuted;
  applyVolume();
  updateMuteUI();
}

/* ============================================================================
 *  IMAGE FALLBACK HELPER
 * ============================================================================ */
function attachImageFallback(imgEl, fallbackSrc = null) {
  if (!imgEl) return;
  imgEl.style.opacity = "1";
  imgEl.onerror = () => {
    if (fallbackSrc && imgEl.dataset.fallbackTried !== "1") {
      imgEl.dataset.fallbackTried = "1";
      imgEl.src = fallbackSrc;
      return;
    }
    imgEl.style.opacity = "0";
  };
  imgEl.onload = () => {
    imgEl.style.opacity = "1";
  };
}

/* ============================================================================
 *  RENDERING FUNCTIONS
 * ============================================================================ */
function renderHeaderAndIdentity() {
  const p = getProfile();
  const pl = getPlaylistData();
  document.title = `${pl.title} — Untuk ${p.partnerName}`;

  el.npHeaderSubtitle.textContent = `Untuk ${p.partnerName}`;
  el.btnOpenEditModal.hidden = !CONFIG.allowQuickNameEdit;
  if (el.btnOpenMusicModal) {
    el.btnOpenMusicModal.hidden = !CONFIG.allowCustomMusic;
  }

  el.plMomentBadge.textContent = `Playlist Spesial • ${p.moment}`;
  el.plTitle.textContent = pl.title;
  el.plSubtitle.textContent = `Dibuat spesial untuk ${p.partnerName}`;
  el.plDescription.textContent = pl.description;

  const totalSec = CONFIG.tracks.reduce((sum, t) => sum + (t.durationSec || 0), 0);
  const totalMin = Math.max(1, Math.round(totalSec / 60));
  el.plMetaText.textContent = `${CONFIG.tracks.length} track • ~${totalMin} menit • ${pl.year}`;

  el.plCoverImg.dataset.fallbackTried = "0";
  el.plCoverImg.style.opacity = "1";
  el.plCoverImg.src = pl.cover;

  renderNowPlaying();
  renderLyrics();
  renderPlaylistTracks();
  renderVouchers();
  renderWrapped();
  populateMusicTrackSelect();
  updateWhatsAppLink();
}

function renderNowPlaying() {
  const p = getProfile();
  const track = getCurrentTrack();
  const isLiked = persisted.likedTracks.includes(track.id);

  el.npTrackTitle.textContent = track.title;
  el.npTrackSubtitle.textContent = `Dari ${p.senderName} • Untuk ${p.partnerName}`;
  el.npTrackCounter.textContent = `Track ${runtime.currentTrackIndex + 1} dari ${CONFIG.tracks.length} • ${p.moment}`;

  el.npCoverFallbackTitle.textContent = track.title;
  el.npCoverImg.dataset.fallbackTried = "0";
  el.npCoverImg.src = track.cover;
  el.npCoverImg.alt = `Sampul ${track.title}`;

  el.modalLyricsTitle.textContent = track.title;
  el.modalLyricsSubtitle.textContent = `Dari ${p.senderName} • Untuk ${p.partnerName}`;

  el.btnLikeTrack.classList.toggle("is-liked", isLiked);
  el.btnLikeTrack.setAttribute("aria-pressed", String(isLiked));
  el.btnLikeTrack.setAttribute("aria-label", isLiked ? "Hapus suka dari track ini" : "Sukai lagu ini");

  updateAudioSourceBadge();
  updatePlaybackControlsUI();
  updatePlaybackStateUI();
  updateMuteUI();
}

function updateAudioSourceBadge() {
  const desc = resolveAudioDescriptor(getCurrentTrack());
  if (runtime.audioMode === "custom-global") {
    el.audioSourcePill.textContent = `♫ ${desc.name}`;
  } else if (runtime.audioMode === "custom-track") {
    el.audioSourcePill.textContent = `♫ Track • ${desc.name}`;
  } else if (runtime.audioMode === "local") {
    el.audioSourcePill.textContent = "Audio Lokal";
  } else {
    el.audioSourcePill.textContent = CONFIG.allowCustomMusic ? "Lo-fi Synth · Ganti" : "Lo-fi Synth";
  }
}

function updatePlaybackControlsUI() {
  el.btnShuffle.classList.toggle("is-active", runtime.shuffle);
  el.btnShuffle.setAttribute("aria-pressed", String(runtime.shuffle));

  const repeatActive = runtime.repeatMode !== "off";
  el.btnRepeat.classList.toggle("is-active", repeatActive);
  setIconInContainer(
    el.btnRepeat,
    runtime.repeatMode === "one" ? "repeat-1" : "repeat",
    "w-[20px] h-[20px]"
  );
  const repeatLabels = {
    off: "Mode ulangi: mati",
    all: "Mode ulangi: semua track",
    one: "Mode ulangi: satu track",
  };
  el.btnRepeat.setAttribute("aria-label", repeatLabels[runtime.repeatMode]);
}

function updatePlaybackStateUI() {
  const playing = runtime.isPlaying;
  el.coverFrame.classList.toggle("is-playing", playing);
  el.npEqualizerBadge.classList.toggle("is-playing", playing);
  el.npEqLabel.textContent = playing ? "Sedang diputar" : "Dijeda";

  const iconName = playing ? "pause" : "play";
  const offsetCls = playing ? "" : " translate-x-[1px]";

  setIconInContainer(el.btnPlayPause, iconName, `w-7 h-7 fill-current${offsetCls}`);
  el.btnPlayPause.setAttribute("aria-label", playing ? "Jeda lagu" : "Putar lagu");

  setIconInContainer(el.modalBtnPlayPause, iconName, `w-6 h-6 fill-current${offsetCls}`);
  el.modalBtnPlayPause.setAttribute("aria-label", playing ? "Jeda lagu" : "Putar lagu");

  setIconInContainer(el.btnPlPlayAll, iconName, `w-6 h-6 fill-current${offsetCls}`);
  el.btnPlPlayAll.setAttribute("aria-label", playing ? "Jeda playlist" : "Putar playlist Our Story");

  // Update active playlist row equalizer state
  const activeRowEq = el.trackList.querySelector(".track-row.is-current");
  if (activeRowEq) {
    activeRowEq.classList.toggle("is-playing", playing);
  }
}

function updateMuteUI() {
  setIconInContainer(el.btnMute, runtime.isMuted ? "volume-x" : "volume-2", "w-3.5 h-3.5");
  el.muteLabel.textContent = runtime.isMuted ? "Bisu" : "Suara";
  el.btnMute.setAttribute("aria-pressed", String(runtime.isMuted));
  el.btnMute.setAttribute("aria-label", runtime.isMuted ? "Aktifkan suara" : "Bisukan suara");
}

function getActiveLyricIndex(track, timeSec) {
  let idx = 0;
  for (let i = 0; i < track.lyrics.length; i++) {
    if (timeSec >= track.lyrics[i].time) {
      idx = i;
    } else {
      break;
    }
  }
  return idx;
}

function renderLyrics() {
  const track = getCurrentTrack();
  const activeIdx = getActiveLyricIndex(track, runtime.currentTime);
  runtime.activeLyricIdx = activeIdx;

  const buildLines = (isModal) =>
    track.lyrics
      .map((line, i) => {
        const cls = [
          "lyric-line",
          isModal ? "lyric-line--modal" : "text-[16px]",
          i === activeIdx ? "is-active" : i < activeIdx ? "is-past" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" role="listitem" class="${cls}" data-lyric-index="${i}" data-time="${line.time}">${escapeHtml(
          formatCopy(line.text)
        )}</button>`;
      })
      .join("");

  el.lyricsLines.innerHTML = buildLines(false);
  el.modalLyricsScroll.innerHTML = buildLines(true);
}

function highlightActiveLyric(forceScrollModal = false) {
  const track = getCurrentTrack();
  const nextIdx = getActiveLyricIndex(track, runtime.currentTime);
  if (nextIdx === runtime.activeLyricIdx && !forceScrollModal) return;
  runtime.activeLyricIdx = nextIdx;

  const updateContainer = (container, scrollIntoView) => {
    const nodes = container.querySelectorAll("[data-lyric-index]");
    nodes.forEach((node, i) => {
      node.classList.toggle("is-active", i === nextIdx);
      node.classList.toggle("is-past", i < nextIdx);
      if (scrollIntoView && i === nextIdx) {
        node.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  };

  updateContainer(el.lyricsLines, false);
  updateContainer(el.modalLyricsScroll, runtime.lyricsModalOpen || forceScrollModal);
}

function updatePlaybackProgressUI() {
  const pct = runtime.duration > 0 ? Math.min(100, Math.max(0, (runtime.currentTime / runtime.duration) * 100)) : 0;

  if (!runtime.isScrubbing) {
    el.progressSlider.max = String(runtime.duration);
    el.progressSlider.value = String(runtime.currentTime);
    el.progressSlider.style.setProperty("--progress-pct", `${pct}%`);

    el.modalProgressSlider.max = String(runtime.duration);
    el.modalProgressSlider.value = String(runtime.currentTime);
    el.modalProgressSlider.style.setProperty("--progress-pct", `${pct}%`);
  }

  const curText = formatTime(runtime.currentTime);
  const durText = formatTime(runtime.duration);
  el.timeCurrent.textContent = curText;
  el.timeDuration.textContent = durText;
  el.modalTimeCurrent.textContent = curText;
  el.modalTimeDuration.textContent = durText;

  highlightActiveLyric(false);
}

function renderPlaylistTracks() {
  const p = getProfile();
  el.trackList.innerHTML = CONFIG.tracks
    .map((_, idx) => {
      const track = getTrackData(idx);
      const isCurrent = idx === runtime.currentTrackIndex;
      const isLiked = persisted.likedTracks.includes(track.id);
      return `
        <button
          type="button"
          role="listitem"
          class="track-row w-full flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-left ${isCurrent ? "is-current" : ""} ${isCurrent && runtime.isPlaying ? "is-playing" : ""}"
          data-track-index="${idx}"
        >
          <div class="w-5 shrink-0 flex items-center justify-center">
            ${
              isCurrent
                ? `<div class="eq-bars eq-bars--sm" aria-hidden="true">
                     <span class="eq-bar"></span>
                     <span class="eq-bar"></span>
                     <span class="eq-bar"></span>
                   </div>`
                : `<span class="text-xs font-bold text-sp-muted tabular-nums">${idx + 1}</span>`
            }
          </div>

          <div class="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sp-card ring-1 ring-white/10">
            <div class="absolute inset-0 flex items-center justify-center" style="background: linear-gradient(145deg, ${track.theme.ambientFrom}, #121212);">
              <i data-lucide="music" class="w-4 h-4 text-white/80"></i>
            </div>
            <img
              src="${escapeHtml(track.cover)}"
              alt=""
              class="relative z-10 h-full w-full object-cover"
              loading="lazy"
              onerror="this.style.opacity='0'"
            />
          </div>

          <div class="min-w-0 flex-1">
            <p class="text-[14px] font-bold truncate ${isCurrent ? "text-sp-greenBright" : "text-white"}">
              ${escapeHtml(track.title)}
            </p>
            <p class="text-[12px] font-medium text-sp-muted truncate mt-0.5">
              ${escapeHtml(p.senderName)} • ${escapeHtml(p.moment)}
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            ${
              isLiked
                ? `<i data-lucide="heart" class="w-4 h-4 text-sp-green fill-sp-green" aria-label="Disukai"></i>`
                : ""
            }
            <span class="text-[11px] font-semibold text-sp-muted tabular-nums w-8 text-right">${formatTime(
              track.durationSec
            )}</span>
          </div>
        </button>
      `;
    })
    .join("");

  refreshIcons();
}

function renderVouchers() {
  const claimedCount = CONFIG.vouchers.filter((v) => Boolean(persisted.claimedVouchers[v.id])).length;
  el.voucherCountBadge.textContent = `${claimedCount}/${CONFIG.vouchers.length} diklaim`;

  el.voucherList.innerHTML = CONFIG.vouchers
    .map((baseVoucher) => {
      const voucher = getVoucherData(baseVoucher);
      const claimData = persisted.claimedVouchers[voucher.id];
      const isClaimed = Boolean(claimData);
      const claimedLabel = claimData?.at
        ? new Date(claimData.at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })
        : "";

      return `
        <article class="voucher-card rounded-2xl p-4 ${isClaimed ? "is-claimed" : ""}">
          <div class="flex items-start gap-3.5">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              isClaimed
                ? "bg-sp-green/20 text-sp-greenBright"
                : "bg-white/10 text-white"
            }">
              <i data-lucide="${escapeHtml(voucher.icon)}" class="w-5 h-5"></i>
            </div>

            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[10px] font-bold uppercase tracking-[0.14em] ${
                  isClaimed ? "text-sp-greenBright" : "text-sp-muted"
                }">${escapeHtml(voucher.tag)}</span>
                ${
                  isClaimed && claimedLabel
                    ? `<span class="text-[10px] font-semibold text-white/55">• Diklaim ${escapeHtml(claimedLabel)}</span>`
                    : ""
                }
              </div>
              <h3 class="mt-0.5 text-[15px] font-extrabold text-white leading-snug">
                ${escapeHtml(voucher.title)}
              </h3>
              <p class="mt-1 text-xs leading-relaxed text-sp-muted">
                ${escapeHtml(voucher.description)}
              </p>

              <div class="mt-3 flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold text-white/50">
                  ${isClaimed ? "Screenshot & tagih kapan saja" : "Berlaku untuk berdua"}
                </span>
                <button
                  type="button"
                  data-voucher-id="${escapeHtml(voucher.id)}"
                  class="voucher-claim-btn pressable shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold ${
                    isClaimed
                      ? "bg-sp-green/20 text-sp-greenBright border border-sp-green/40"
                      : "bg-sp-green text-black hover-green"
                  }"
                  aria-pressed="${isClaimed}"
                >
                  ${
                    isClaimed
                      ? `<i data-lucide="check" class="w-3.5 h-3.5"></i><span>Diklaim</span>`
                      : `<span>Klaim</span>`
                  }
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  refreshIcons();
}

function parseLocalDate(yyyyMmDd) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(yyyyMmDd || "").trim());
  if (!match) return new Date(2025, 1, 14);
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(year, month, day);
  return Number.isNaN(dt.getTime()) ? new Date(2025, 1, 14) : dt;
}

function renderWrapped() {
  const p = getProfile();
  const w = getWrappedData();
  const start = parseLocalDate(p.startDate);
  const today = new Date();
  const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diffMs = todayLocal.getTime() - start.getTime();
  const rawDays = Math.floor(diffMs / 86400000);
  const days = Math.max(0, rawDays);
  const months = Math.max(0, Math.floor(days / 30.4375));
  const hours = days * 24;

  el.wrappedBadge.innerHTML = `<i data-lucide="sparkles" class="w-3 h-3"></i><span>${escapeHtml(
    w.badge
  )}</span>`;
  el.wrappedYear.textContent = String(today.getFullYear());
  el.wrappedCoverImg.dataset.fallbackTried = "0";
  el.wrappedCoverImg.style.opacity = "1";
  el.wrappedCoverImg.src = w.cover;

  el.daysTogetherCount.textContent = days.toLocaleString("id-ID");
  el.startDateFormatted.textContent =
    rawDays >= 0
      ? `Sejak ${start.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`
      : `Menuju ${start.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`;

  el.statMonths.textContent = months.toLocaleString("id-ID");
  el.statHours.textContent = hours.toLocaleString("id-ID");
  el.statLiked.textContent = `${persisted.likedTracks.length}/${CONFIG.tracks.length}`;

  el.wrappedCaption.textContent = `${formatCopy(w.caption)} — Dari ${p.senderName} untuk ${p.partnerName}.`;

  el.topMoodLabel.textContent = formatCopy(w.topMood.label);
  el.topMoodDetail.textContent = formatCopy(w.topMood.detail);
  el.topActivityLabel.textContent = formatCopy(w.topActivity.label);
  el.topActivityDetail.textContent = formatCopy(w.topActivity.detail);

  el.replyInput.placeholder = w.replyPlaceholder;
  renderSavedReplies();
  refreshIcons();
}

function renderSavedReplies() {
  const list = persisted.replies;
  el.savedRepliesWrap.hidden = list.length === 0;
  el.savedRepliesCount.textContent = String(list.length);

  el.savedRepliesList.innerHTML = list
    .map((item) => {
      const dateStr = new Date(item.createdAt).toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
      return `
        <div class="rounded-xl bg-[#121212] p-3 border border-white/10">
          <p class="text-[13px] leading-relaxed text-white whitespace-pre-wrap break-words">${escapeHtml(
            item.text
          )}</p>
          <div class="mt-2 flex items-center justify-between gap-2">
            <span class="text-[10px] font-medium text-sp-subtle">${escapeHtml(dateStr)}</span>
            <button
              type="button"
              data-delete-reply="${escapeHtml(item.id)}"
              class="pressable inline-flex items-center gap-1 text-[10px] font-bold text-sp-muted hover-surface rounded-full px-2 py-0.5"
              aria-label="Hapus balasan"
            >
              <i data-lucide="trash-2" class="w-3 h-3"></i>
              <span>Hapus</span>
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  refreshIcons();
}

function updateWhatsAppLink() {
  const cleanNumber = String(getProfile().whatsappNumber || "").replace(/\D/g, "");
  const draft = el.replyInput.value.trim();
  const latest = persisted.replies[0]?.text || "";
  const messageBody = draft || latest || "Aku sudah buka playlistnya, suka banget!";
  const fullText = `${CONFIG.wrapped.whatsappIntro}\n\n"${messageBody}"`;
  const base = cleanNumber ? `https://wa.me/${cleanNumber}` : "https://wa.me/";
  el.btnSendWhatsApp.href = `${base}?text=${encodeURIComponent(fullText)}`;
}

/* ============================================================================
 *  NAVIGATION & MODALS
 * ============================================================================ */
function switchTab(tabKey) {
  if (!el.tabPanels[tabKey]) return;
  runtime.activeTab = tabKey;

  Object.entries(el.tabPanels).forEach(([key, panel]) => {
    const active = key === tabKey;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });

  el.navButtons.forEach((btn) => {
    const active = btn.dataset.tab === tabKey;
    btn.classList.toggle("is-active", active);
    btn.classList.toggle("text-white", active);
    btn.classList.toggle("text-sp-muted", !active);
    btn.setAttribute("aria-selected", String(active));
  });

  if (tabKey === "wrapped") {
    renderWrapped();
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openLyricsModal() {
  runtime.lyricsModalOpen = true;
  el.lyricsModal.classList.add("is-open");
  el.lyricsModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  highlightActiveLyric(true);
  window.setTimeout(() => el.btnCloseLyrics.focus({ preventScroll: true }), 120);
}

function closeLyricsModal() {
  runtime.lyricsModalOpen = false;
  el.lyricsModal.classList.remove("is-open");
  el.lyricsModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function switchEditTab(tabKey) {
  runtime.activeEditTab = tabKey;
  el.editTabButtons.forEach((btn) => {
    const active = btn.dataset.editTab === tabKey;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  el.editPanelProfil.hidden = tabKey !== "profil";
  el.editPanelUcapan.hidden = tabKey !== "ucapan";
  el.editPanelFoto.hidden = tabKey !== "foto";
  if (tabKey === "foto") {
    renderPhotoEditorList();
  }
}

function populateEditTrackSelect() {
  el.editTrackSelect.innerHTML = CONFIG.tracks
    .map((base, idx) => {
      const draftTitle = runtime.trackDrafts[base.id]?.title ?? getTrackData(idx).title;
      return `<option value="${escapeHtml(base.id)}">Track ${idx + 1} — ${escapeHtml(draftTitle)}</option>`;
    })
    .join("");
  el.editTrackSelect.value = runtime.selectedEditTrackId;
}

function stashCurrentTrackDraft() {
  const tid = runtime.selectedEditTrackId;
  if (!tid) return;
  runtime.trackDrafts[tid] = {
    title: el.inputTrackTitle.value,
    lyricsText: el.inputTrackLyrics.value,
  };
}

function loadTrackDraftIntoInputs(trackId) {
  runtime.selectedEditTrackId = trackId;
  const draft = runtime.trackDrafts[trackId];
  const baseTrack = CONFIG.tracks.find((t) => t.id === trackId) || CONFIG.tracks[0];
  const ov = persisted.contentOverrides?.tracks?.[trackId] || {};
  el.inputTrackTitle.value = draft?.title ?? (ov.title || baseTrack.title);
  el.inputTrackLyrics.value =
    draft?.lyricsText ??
    (typeof ov.lyricsText === "string"
      ? ov.lyricsText
      : baseTrack.lyrics.map((l) => l.text).join("\n"));
}

function renderEditVoucherFields() {
  el.editVoucherFields.innerHTML = CONFIG.vouchers
    .map((base, idx) => {
      const v = getVoucherData(base);
      return `
        <div class="space-y-1.5 ${idx > 0 ? "pt-3 border-t border-white/10" : ""}">
          <p class="text-[10px] font-bold uppercase tracking-[0.12em] text-sp-greenBright">Voucher ${idx + 1}</p>
          <input
            type="text"
            maxlength="50"
            data-voucher-title="${escapeHtml(base.id)}"
            value="${escapeHtml(v.title)}"
            class="w-full rounded-lg bg-sp-card px-3 py-2 text-base text-white border border-white/10 focus:border-sp-green focus:outline-none"
            placeholder="Judul voucher"
          />
          <textarea
            rows="2"
            maxlength="160"
            data-voucher-desc="${escapeHtml(base.id)}"
            class="w-full resize-none rounded-lg bg-sp-card px-3 py-2 text-base leading-snug text-white border border-white/10 focus:border-sp-green focus:outline-none"
            placeholder="Deskripsi voucher"
          >${escapeHtml(v.description)}</textarea>
        </div>
      `;
    })
    .join("");
}

function renderPhotoEditorList() {
  const slots = getPhotoSlots();
  el.photoEditorList.innerHTML = slots
    .map((slot) => {
      const rec = persisted.customPhotos?.[slot.key];
      const src = getPhotoSrc(slot.key, slot.fallback);
      const isCustom = Boolean(rec);
      const statusText =
        rec?.type === "file"
          ? `Foto upload${rec.size ? ` • ${formatFileSize(rec.size)}` : ""}`
          : rec?.type === "url"
            ? "Link URL custom"
            : "Foto bawaan";
      const showUrlRow = runtime.expandedPhotoUrlSlot === slot.key;

      return `
        <div class="rounded-xl bg-[#121212] p-3 border border-white/10">
          <div class="flex items-center gap-3">
            <div class="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sp-card ring-1 ring-white/10">
              <img src="${escapeHtml(src)}" alt="" class="h-full w-full object-cover" onerror="this.style.opacity='0.2'" />
            </div>

            <div class="min-w-0 flex-1">
              <p class="text-xs font-extrabold text-white truncate">${escapeHtml(slot.label)}</p>
              <p class="text-[11px] font-medium ${isCustom ? "text-sp-greenBright" : "text-sp-subtle"} truncate mt-0.5">${escapeHtml(
                statusText
              )}</p>
              <div class="mt-2 flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  data-photo-upload="${escapeHtml(slot.key)}"
                  class="pressable inline-flex items-center gap-1 rounded-full bg-sp-green px-2.5 py-1 text-[11px] font-extrabold text-black hover-green"
                >
                  <i data-lucide="upload" class="w-3 h-3"></i>
                  <span>Ganti</span>
                </button>
                <button
                  type="button"
                  data-photo-url-toggle="${escapeHtml(slot.key)}"
                  class="pressable inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-bold text-white/90 hover-surface"
                >
                  <i data-lucide="link-2" class="w-3 h-3"></i>
                  <span>Link</span>
                </button>
                ${
                  isCustom
                    ? `<button
                        type="button"
                        data-photo-reset="${escapeHtml(slot.key)}"
                        class="pressable rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-bold text-sp-muted hover-surface"
                      >Reset</button>`
                    : ""
                }
              </div>
            </div>
          </div>

          ${
            showUrlRow
              ? `<div class="mt-2.5 pt-2.5 border-t border-white/10 flex items-center gap-2">
                  <input
                    type="url"
                    inputmode="url"
                    data-photo-url-input="${escapeHtml(slot.key)}"
                    value="${escapeHtml(rec?.type === "url" ? rec.url || "" : "")}"
                    placeholder="https://.../foto.jpg"
                    class="min-w-0 flex-1 rounded-lg bg-sp-card px-3 py-1.5 text-base text-white placeholder:text-sp-subtle border border-white/10 focus:border-sp-green focus:outline-none"
                  />
                  <button
                    type="button"
                    data-photo-url-apply="${escapeHtml(slot.key)}"
                    class="pressable shrink-0 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-black"
                  >Pakai</button>
                </div>`
              : ""
          }
        </div>
      `;
    })
    .join("");
  refreshIcons();
}

async function applyCustomPhotoFile(slotKey, file) {
  if (!slotKey || !file) return;
  try {
    const compressedBlob = await compressImageToSquareBlob(file, 640, 0.84);
    await ImageStore.put(slotKey, compressedBlob);
    setPhotoObjectUrl(slotKey, compressedBlob);
    persisted.customPhotos[slotKey] = {
      type: "file",
      size: compressedBlob.size,
    };
    savePersistedState();
    renderHeaderAndIdentity();
    renderPhotoEditorList();
    showToast("Foto berhasil diganti & dikompres!");
  } catch {
    showToast("Gagal memproses foto, coba gambar JPG/PNG lain");
  }
}

function applyCustomPhotoUrl(slotKey, rawUrl) {
  const valid = validateHttpUrl(rawUrl);
  if (!valid) {
    showToast("Masukkan URL foto yang diawali https://");
    return;
  }
  revokePhotoObjectUrl(slotKey);
  ImageStore.remove(slotKey).catch(() => {});
  persisted.customPhotos[slotKey] = {
    type: "url",
    url: valid,
  };
  runtime.expandedPhotoUrlSlot = null;
  savePersistedState();
  renderHeaderAndIdentity();
  renderPhotoEditorList();
  showToast("Link foto berhasil diterapkan!");
}

async function resetCustomPhoto(slotKey) {
  revokePhotoObjectUrl(slotKey);
  await ImageStore.remove(slotKey).catch(() => {});
  delete persisted.customPhotos[slotKey];
  if (runtime.expandedPhotoUrlSlot === slotKey) runtime.expandedPhotoUrlSlot = null;
  savePersistedState();
  renderHeaderAndIdentity();
  renderPhotoEditorList();
  showToast("Foto kembali ke default");
}

async function hydrateStoredCustomPhotos() {
  const entries = Object.entries(persisted.customPhotos || {}).filter(
    ([, rec]) => rec?.type === "file"
  );
  if (entries.length === 0) return;
  let loadedAny = false;
  await Promise.all(
    entries.map(async ([slotKey]) => {
      try {
        const blob = await ImageStore.get(slotKey);
        if (blob) {
          setPhotoObjectUrl(slotKey, blob);
          loadedAny = true;
        }
      } catch {
        // Ignore unavailable IndexedDB
      }
    })
  );
  if (loadedAny) {
    renderHeaderAndIdentity();
    if (runtime.editModalOpen && runtime.activeEditTab === "foto") {
      renderPhotoEditorList();
    }
  }
}

function openEditModal(initialTab = "profil") {
  const p = getProfile();
  const pl = getPlaylistData();
  const w = getWrappedData();

  el.inputPartnerName.value = p.partnerName;
  el.inputSenderName.value = p.senderName;
  el.inputMoment.value = ["Anniversary", "Ulang Tahun", "Ucapan Sayang"].includes(p.moment)
    ? p.moment
    : "Anniversary";
  el.inputStartDate.value = /^\d{4}-\d{2}-\d{2}$/.test(p.startDate) ? p.startDate : "2025-02-14";
  el.inputWhatsappNumber.value = p.whatsappNumber || "";
  el.inputPlaylistTitle.value = pl.title;
  el.inputPlaylistDesc.value = pl.description;

  // Prepare track drafts
  runtime.trackDrafts = {};
  runtime.selectedEditTrackId = getCurrentTrack().id;
  populateEditTrackSelect();
  loadTrackDraftIntoInputs(runtime.selectedEditTrackId);

  // Wrapped & Voucher fields
  el.inputWrappedCaption.value = w.caption;
  el.inputTopMoodLabel.value = w.topMood.label;
  el.inputTopMoodDetail.value = w.topMood.detail;
  el.inputTopActivityLabel.value = w.topActivity.label;
  el.inputTopActivityDetail.value = w.topActivity.detail;
  renderEditVoucherFields();

  runtime.expandedPhotoUrlSlot = null;
  const safeTab = ["profil", "ucapan", "foto"].includes(initialTab) ? initialTab : "profil";
  switchEditTab(safeTab);

  runtime.editModalOpen = true;
  el.editModal.classList.add("is-open");
  el.editModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
}

function closeEditModal() {
  runtime.editModalOpen = false;
  el.editModal.classList.remove("is-open");
  el.editModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ============================================================================
 *  CUSTOM BACKGROUND MUSIC MODAL & HYDRATION
 * ============================================================================ */
function populateMusicTrackSelect() {
  if (!el.musicTrackSelect) return;
  el.musicTrackSelect.innerHTML = CONFIG.tracks
    .map((base, idx) => {
      const t = getTrackData(idx);
      return `<option value="${escapeHtml(base.id)}">Track ${idx + 1} — ${escapeHtml(t.title)}</option>`;
    })
    .join("");
  el.musicTrackSelect.value = runtime.selectedMusicTrackId || CONFIG.tracks[0].id;
}

function renderMusicModalStatus() {
  if (!el.musicModal) return;
  const scope = runtime.musicScopeDraft === "track" ? "track" : "global";
  const trackId = runtime.selectedMusicTrackId || getCurrentTrack().id;
  const rec = getCustomAudioRecord(scope, trackId);
  const storeKey = getCustomStoreKey(scope, trackId);
  const failed = Boolean(runtime.customAudioFailed[storeKey]);

  el.musicScopeGlobal.classList.toggle("is-active", scope === "global");
  el.musicScopeTrack.classList.toggle("is-active", scope === "track");
  el.musicTrackSelectWrap.hidden = scope !== "track";

  if (rec) {
    const isUrl = rec.type === "url";
    el.musicStatusBadge.textContent = failed ? "Gagal Dimuat" : isUrl ? "Link URL" : "File Lokal";
    el.musicStatusMeta.textContent = isUrl
      ? scope === "global"
        ? "Semua track"
        : "Track terpilih"
      : formatFileSize(rec.size || 0);
    el.musicStatusName.textContent = rec.name || (isUrl ? getFileNameFromUrl(rec.url) : "Audio Upload");
    el.btnClearMusic.hidden = false;
    el.btnCopyMusicShareLink.hidden = !(isUrl && scope === "global" && rec.url);
    el.musicUrlInput.value = isUrl ? rec.url : "";
  } else {
    el.musicStatusBadge.textContent = CONFIG.enableLocalAudio ? "Audio Lokal / Synth" : "Lo-fi Synth";
    el.musicStatusMeta.textContent = scope === "global" ? "Semua track" : "Track terpilih";
    el.musicStatusName.textContent =
      scope === "global"
        ? "Musik bawaan aktif"
        : "Track ini memakai musik bawaan";
    el.btnClearMusic.hidden = true;
    el.btnCopyMusicShareLink.hidden = true;
    el.musicUrlInput.value = "";
  }

  applyVolume();
}

function openMusicModal() {
  if (!CONFIG.allowCustomMusic) return;
  runtime.musicScopeDraft = persisted.customMusic.scope || "global";
  runtime.selectedMusicTrackId = getCurrentTrack().id;
  populateMusicTrackSelect();
  renderMusicModalStatus();

  runtime.musicModalOpen = true;
  el.musicModal.classList.add("is-open");
  el.musicModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  refreshIcons();
}

function closeMusicModal() {
  runtime.musicModalOpen = false;
  el.musicModal.classList.remove("is-open");
  el.musicModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

async function applyCustomAudioFile(file) {
  if (!file) return;
  const maxWarnBytes = 25 * 1024 * 1024;
  if (file.size > maxWarnBytes) {
    showToast("Ukuran file terlalu besar (maksimal 25 MB)");
    return;
  }

  const scope = runtime.musicScopeDraft === "track" ? "track" : "global";
  const trackId = runtime.selectedMusicTrackId || getCurrentTrack().id;
  const storeKey = getCustomStoreKey(scope, trackId);

  try {
    await MusicStore.put(storeKey, file);
  } catch {
    showToast("Browser tidak mendukung simpan file audio, gunakan link URL");
    return;
  }

  setCachedObjectUrl(storeKey, file);
  delete runtime.customAudioFailed[storeKey];

  const meta = {
    type: "file",
    name: file.name,
    size: file.size,
  };

  persisted.customMusic.scope = scope;
  if (scope === "global") {
    persisted.customMusic.global = meta;
  } else {
    persisted.customMusic.tracks[trackId] = meta;
  }
  savePersistedState();

  const shouldResume = runtime.isPlaying;
  syncAudioSourceForCurrentTrack({ resetTime: scope === "track", preserveGlobalPlayback: false });
  if (scope === "track" && trackId === getCurrentTrack().id) {
    runtime.currentTime = 0;
  }
  updateAudioSourceBadge();
  updatePlaybackProgressUI();
  renderMusicModalStatus();

  if (shouldResume || scope === "global" || trackId === getCurrentTrack().id) {
    playPlayback();
  }
  showToast(`Musik "${file.name}" siap diputar!`);
}

function applyCustomAudioUrl(rawUrl) {
  const valid = validateHttpUrl(rawUrl);
  if (!valid) {
    showToast("Masukkan URL lengkap yang diawali https://");
    el.musicUrlInput.focus();
    return;
  }

  const scope = runtime.musicScopeDraft === "track" ? "track" : "global";
  const trackId = runtime.selectedMusicTrackId || getCurrentTrack().id;
  const storeKey = getCustomStoreKey(scope, trackId);

  // Clean up any prior uploaded blob for this slot
  revokeCachedObjectUrl(storeKey);
  MusicStore.remove(storeKey).catch(() => {});
  delete runtime.customAudioFailed[storeKey];

  const meta = {
    type: "url",
    name: getFileNameFromUrl(valid),
    url: valid,
  };

  persisted.customMusic.scope = scope;
  if (scope === "global") {
    persisted.customMusic.global = meta;
  } else {
    persisted.customMusic.tracks[trackId] = meta;
  }
  savePersistedState();

  syncAudioSourceForCurrentTrack({ resetTime: scope === "track", preserveGlobalPlayback: false });
  if (scope === "track" && trackId === getCurrentTrack().id) {
    runtime.currentTime = 0;
  }
  updateAudioSourceBadge();
  updatePlaybackProgressUI();
  renderMusicModalStatus();

  if (scope === "global" || trackId === getCurrentTrack().id) {
    playPlayback();
  }
  showToast("Link musik latar berhasil diterapkan!");
}

async function clearCustomAudioSlot() {
  const scope = runtime.musicScopeDraft === "track" ? "track" : "global";
  const trackId = runtime.selectedMusicTrackId || getCurrentTrack().id;
  const storeKey = getCustomStoreKey(scope, trackId);

  revokeCachedObjectUrl(storeKey);
  delete runtime.customAudioFailed[storeKey];
  await MusicStore.remove(storeKey).catch(() => {});

  if (scope === "global") {
    persisted.customMusic.global = null;
  } else {
    delete persisted.customMusic.tracks[trackId];
  }
  savePersistedState();

  const wasPlaying = runtime.isPlaying;
  syncAudioSourceForCurrentTrack({ resetTime: false, preserveGlobalPlayback: false });
  updateAudioSourceBadge();
  updatePlaybackProgressUI();
  renderMusicModalStatus();

  if (wasPlaying) {
    playPlayback();
  }
  showToast("Musik custom dihapus, kembali ke bawaan");
}

function applyAudioQueryParam() {
  if (!CONFIG.allowCustomMusic) return;
  try {
    const params = new URLSearchParams(window.location.search);
    const paramAudio = params.get("audio");
    if (!paramAudio) return;
    const valid = validateHttpUrl(paramAudio);
    if (!valid) return;
    persisted.customMusic.scope = "global";
    persisted.customMusic.global = {
      type: "url",
      name: getFileNameFromUrl(valid),
      url: valid,
    };
    delete runtime.customAudioFailed.global;
    savePersistedState();
  } catch {
    // Ignore malformed query string
  }
}

async function hydrateStoredCustomAudio() {
  if (!CONFIG.allowCustomMusic) return;
  const jobs = [];
  if (persisted.customMusic.global?.type === "file") {
    jobs.push({ key: "global", scope: "global", trackId: null });
  }
  Object.entries(persisted.customMusic.tracks || {}).forEach(([tid, rec]) => {
    if (rec?.type === "file") {
      jobs.push({ key: `track:${tid}`, scope: "track", trackId: tid });
    }
  });
  if (jobs.length === 0) return;

  let loadedAny = false;
  await Promise.all(
    jobs.map(async (job) => {
      try {
        const blob = await MusicStore.get(job.key);
        if (blob) {
          setCachedObjectUrl(job.key, blob);
          loadedAny = true;
        }
      } catch {
        // Ignore unavailable IndexedDB
      }
    })
  );

  if (loadedAny) {
    const wasPlaying = runtime.isPlaying;
    syncAudioSourceForCurrentTrack({ resetTime: false, preserveGlobalPlayback: true });
    updateAudioSourceBadge();
    renderMusicModalStatus();
    if (wasPlaying) playPlayback();
  }
}

/* ============================================================================
 *  EVENT LISTENERS
 * ============================================================================ */
function bindEvents() {
  // Image fallbacks
  attachImageFallback(el.npCoverImg, null);
  attachImageFallback(el.plCoverImg, null);
  attachImageFallback(el.wrappedCoverImg, CONFIG.playlist.cover);

  // Bottom tabs
  el.navButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Header shortcuts
  el.btnHeaderPlaylist.addEventListener("click", () => switchTab("playlist"));
  el.btnOpenEditModal.addEventListener("click", () => openEditModal("profil"));
  if (el.btnOpenMusicModal) {
    el.btnOpenMusicModal.addEventListener("click", openMusicModal);
  }
  el.audioSourcePill.addEventListener("click", () => {
    if (CONFIG.allowCustomMusic) openMusicModal();
  });

  // Like track + confetti
  el.btnLikeTrack.addEventListener("click", () => {
    const track = getCurrentTrack();
    const idx = persisted.likedTracks.indexOf(track.id);
    if (idx >= 0) {
      persisted.likedTracks.splice(idx, 1);
      showToast(`Batal menyukai "${track.title}"`);
    } else {
      persisted.likedTracks.push(track.id);
      el.btnLikeTrack.classList.remove("pop");
      void el.btnLikeTrack.offsetWidth;
      el.btnLikeTrack.classList.add("pop");
      fireConfettiFromElement(el.btnLikeTrack);
      showToast(`Menyukai "${track.title}"`);
    }
    savePersistedState();
    renderNowPlaying();
    renderPlaylistTracks();
    renderWrapped();
  });

  // Player controls
  el.btnPlayPause.addEventListener("click", togglePlayPause);
  el.btnPrev.addEventListener("click", handlePrevTrack);
  el.btnNext.addEventListener("click", () => handleNextTrack(runtime.isPlaying));
  el.btnShuffle.addEventListener("click", toggleShuffle);
  el.btnRepeat.addEventListener("click", cycleRepeatMode);
  el.btnMute.addEventListener("click", toggleMute);

  // Modal mini-player controls
  el.modalBtnPlayPause.addEventListener("click", togglePlayPause);
  el.modalBtnPrev.addEventListener("click", handlePrevTrack);
  el.modalBtnNext.addEventListener("click", () => handleNextTrack(runtime.isPlaying));

  // Progress sliders (Now Playing & Fullscreen Sheet)
  const bindSlider = (slider) => {
    slider.addEventListener("pointerdown", () => {
      runtime.isScrubbing = true;
    });
    slider.addEventListener("input", () => {
      const val = Number(slider.value) || 0;
      const pct = runtime.duration > 0 ? Math.min(100, Math.max(0, (val / runtime.duration) * 100)) : 0;
      slider.style.setProperty("--progress-pct", `${pct}%`);
      el.timeCurrent.textContent = formatTime(val);
      el.modalTimeCurrent.textContent = formatTime(val);
    });
    slider.addEventListener("change", () => {
      const val = Number(slider.value) || 0;
      runtime.isScrubbing = false;
      seekTo(val);
    });
    slider.addEventListener("pointerup", () => {
      if (runtime.isScrubbing) {
        runtime.isScrubbing = false;
        seekTo(Number(slider.value) || 0);
      }
    });
  };
  bindSlider(el.progressSlider);
  bindSlider(el.modalProgressSlider);

  // <audio> events (dipakai oleh custom upload/URL maupun assets/audio/)
  el.localAudio.addEventListener("loadedmetadata", () => {
    if (
      (runtime.audioMode === "local" || runtime.audioMode === "custom-track") &&
      Number.isFinite(el.localAudio.duration) &&
      el.localAudio.duration > 0
    ) {
      runtime.duration = el.localAudio.duration;
      updatePlaybackProgressUI();
    }
  });
  el.localAudio.addEventListener("timeupdate", () => {
    if (
      (runtime.audioMode === "local" || runtime.audioMode === "custom-track") &&
      !runtime.isScrubbing
    ) {
      runtime.currentTime = el.localAudio.currentTime || 0;
      updatePlaybackProgressUI();
    }
  });
  el.localAudio.addEventListener("ended", () => {
    if (runtime.audioMode === "local" || runtime.audioMode === "custom-track") {
      handleTrackEnded();
    }
  });
  el.localAudio.addEventListener("error", () => {
    if (runtime.audioMode === "synth") return;
    if (!el.localAudio.getAttribute("src")) return;
    const track = getCurrentTrack();
    const prevMode = runtime.audioMode;
    if (prevMode === "local") {
      runtime.localAudioFailed[track.id] = true;
    } else if (runtime.activeCustomSrcKey) {
      runtime.customAudioFailed[runtime.activeCustomSrcKey] = true;
    }
    runtime.audioMode = "synth";
    runtime.activeCustomSrcKey = null;
    runtime.duration = track.durationSec || 48;
    updateAudioSourceBadge();
    renderMusicModalStatus();
    if (runtime.isPlaying) {
      synth.start(track.theme.lofiKey, runtime.isMuted);
      startSynthTimer();
    }
    showToast(
      prevMode === "local"
        ? "File audio belum ditemukan, beralih ke Lo-fi Synth"
        : "Link/file audio tidak bisa diputar, beralih ke Lo-fi Synth"
    );
  });

  // Lyrics click-to-seek (card & fullscreen modal)
  const handleLyricTap = (e) => {
    const btn = e.target.closest("[data-time]");
    if (!btn) return;
    const targetSec = Number(btn.dataset.time) || 0;
    seekTo(targetSec);
    if (!runtime.isPlaying) {
      playPlayback();
    }
  };
  el.lyricsLines.addEventListener("click", handleLyricTap);
  el.modalLyricsScroll.addEventListener("click", handleLyricTap);

  // Expand / Close fullscreen lyrics
  el.btnExpandLyrics.addEventListener("click", openLyricsModal);
  el.btnCloseLyrics.addEventListener("click", closeLyricsModal);

  // Playlist actions
  el.btnPlPlayAll.addEventListener("click", () => {
    if (runtime.isPlaying) {
      pausePlayback();
    } else {
      switchTab("playing");
      playPlayback();
    }
  });

  el.btnPlShuffle.addEventListener("click", () => {
    runtime.shuffle = true;
    const randomIdx = Math.floor(Math.random() * CONFIG.tracks.length);
    loadTrack(randomIdx, { autoplay: true });
    switchTab("playing");
    showToast("Memutar acak dari Our Story");
  });

  el.trackList.addEventListener("click", (e) => {
    const row = e.target.closest("[data-track-index]");
    if (!row) return;
    const idx = Number(row.dataset.trackIndex);
    switchTab("playing");
    loadTrack(idx, { autoplay: true });
  });

  // Voucher claim + localStorage + confetti + Undo toast
  el.voucherList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-voucher-id]");
    if (!btn) return;
    const voucherId = btn.dataset.voucherId;
    const baseVoucher = CONFIG.vouchers.find((v) => v.id === voucherId);
    if (!baseVoucher) return;
    const voucher = getVoucherData(baseVoucher);

    if (persisted.claimedVouchers[voucherId]) {
      showToast(`"${voucher.title}" sudah diklaim`, () => {
        delete persisted.claimedVouchers[voucherId];
        savePersistedState();
        renderVouchers();
        showToast("Status klaim direset");
      });
      return;
    }

    persisted.claimedVouchers[voucherId] = { at: new Date().toISOString() };
    savePersistedState();
    renderVouchers();
    // Re-query updated button for confetti origin
    const updatedBtn = el.voucherList.querySelector(`[data-voucher-id="${voucherId}"]`);
    fireConfettiFromElement(updatedBtn || btn, ["#1DB954", "#1ED760", "#FFFFFF", "#F9A8D4"]);
    showToast(`Voucher "${voucher.title}" berhasil diklaim!`, () => {
      delete persisted.claimedVouchers[voucherId];
      savePersistedState();
      renderVouchers();
      showToast("Klaim dibatalkan");
    });
  });

  // Toast undo
  el.toastUndoBtn.addEventListener("click", () => {
    const fn = runtime.toastUndoAction;
    hideToast();
    if (typeof fn === "function") fn();
  });

  // Wrapped quick chips & reply form
  document.querySelectorAll(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      el.replyInput.value = chip.dataset.text || "";
      el.replyCharCount.textContent = `${el.replyInput.value.length}/500`;
      updateWhatsAppLink();
      el.replyInput.focus();
    });
  });

  el.replyInput.addEventListener("input", () => {
    el.replyCharCount.textContent = `${el.replyInput.value.length}/500`;
    updateWhatsAppLink();
  });

  el.replyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = el.replyInput.value.trim();
    if (!text) {
      showToast("Tulis balasan dulu yaa");
      el.replyInput.focus();
      return;
    }
    const item = {
      id: `reply-${Date.now()}`,
      text,
      createdAt: new Date().toISOString(),
    };
    persisted.replies.unshift(item);
    savePersistedState();
    el.replyInput.value = "";
    el.replyCharCount.textContent = "0/500";
    renderSavedReplies();
    updateWhatsAppLink();
    fireConfettiFromElement(e.submitter || el.replyForm, ["#1DB954", "#1ED760", "#FFFFFF"]);
    showToast("Balasanmu berhasil disimpan!");
  });

  el.savedRepliesList.addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-delete-reply]");
    if (!delBtn) return;
    const id = delBtn.dataset.deleteReply;
    persisted.replies = persisted.replies.filter((r) => r.id !== id);
    savePersistedState();
    renderSavedReplies();
    updateWhatsAppLink();
    showToast("Balasan dihapus");
  });

  // Edit Personalisasi modal (Profil, Ucapan, Foto)
  el.btnCloseEditModal.addEventListener("click", closeEditModal);
  el.editModalBackdrop.addEventListener("click", closeEditModal);

  el.editTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (runtime.activeEditTab === "ucapan") stashCurrentTrackDraft();
      switchEditTab(btn.dataset.editTab);
    });
  });

  el.editTrackSelect.addEventListener("change", () => {
    const nextTrackId = el.editTrackSelect.value;
    stashCurrentTrackDraft();
    loadTrackDraftIntoInputs(nextTrackId);
    populateEditTrackSelect();
  });

  el.inputTrackTitle.addEventListener("input", () => {
    stashCurrentTrackDraft();
    const opt = el.editTrackSelect.querySelector(`option[value="${runtime.selectedEditTrackId}"]`);
    const idx = CONFIG.tracks.findIndex((t) => t.id === runtime.selectedEditTrackId);
    if (opt && idx >= 0) {
      opt.textContent = `Track ${idx + 1} — ${el.inputTrackTitle.value.trim() || CONFIG.tracks[idx].title}`;
    }
  });

  el.photoEditorList.addEventListener("click", (e) => {
    const uploadBtn = e.target.closest("[data-photo-upload]");
    if (uploadBtn) {
      runtime.pendingPhotoSlot = uploadBtn.dataset.photoUpload;
      el.photoFileInput.value = "";
      el.photoFileInput.click();
      return;
    }

    const urlToggleBtn = e.target.closest("[data-photo-url-toggle]");
    if (urlToggleBtn) {
      const slotKey = urlToggleBtn.dataset.photoUrlToggle;
      runtime.expandedPhotoUrlSlot = runtime.expandedPhotoUrlSlot === slotKey ? null : slotKey;
      renderPhotoEditorList();
      return;
    }

    const urlApplyBtn = e.target.closest("[data-photo-url-apply]");
    if (urlApplyBtn) {
      const slotKey = urlApplyBtn.dataset.photoUrlApply;
      const input = el.photoEditorList.querySelector(`[data-photo-url-input="${slotKey}"]`);
      if (input) applyCustomPhotoUrl(slotKey, input.value);
      return;
    }

    const resetBtn = e.target.closest("[data-photo-reset]");
    if (resetBtn) {
      resetCustomPhoto(resetBtn.dataset.photoReset);
    }
  });

  el.photoFileInput.addEventListener("change", () => {
    const file = el.photoFileInput.files?.[0];
    const slot = runtime.pendingPhotoSlot;
    runtime.pendingPhotoSlot = null;
    if (file && slot) applyCustomPhotoFile(slot, file);
  });

  el.editProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    stashCurrentTrackDraft();

    persisted.profileOverride = {
      partnerName: el.inputPartnerName.value.trim() || CONFIG.partnerName,
      senderName: el.inputSenderName.value.trim() || CONFIG.senderName,
      moment: el.inputMoment.value || CONFIG.moment,
      startDate: el.inputStartDate.value || CONFIG.startDate,
      whatsappNumber: el.inputWhatsappNumber.value.replace(/\D/g, "") || CONFIG.whatsappNumber,
    };

    persisted.contentOverrides.playlistTitle = el.inputPlaylistTitle.value.trim();
    persisted.contentOverrides.playlistDescription = el.inputPlaylistDesc.value.trim();

    // Save edited track titles & lyrics
    Object.entries(runtime.trackDrafts).forEach(([tid, draft]) => {
      if (!draft) return;
      const base = CONFIG.tracks.find((t) => t.id === tid);
      if (!base) return;
      const cleanTitle = String(draft.title || "").trim();
      const cleanLyrics = String(draft.lyricsText || "").trim();
      persisted.contentOverrides.tracks[tid] = {
        title: cleanTitle && cleanTitle !== base.title ? cleanTitle : "",
        lyricsText:
          cleanLyrics && cleanLyrics !== base.lyrics.map((l) => l.text).join("\n")
            ? cleanLyrics
            : "",
      };
    });

    // Save Wrapped text overrides
    persisted.contentOverrides.wrapped = {
      caption: el.inputWrappedCaption.value.trim(),
      topMoodLabel: el.inputTopMoodLabel.value.trim(),
      topMoodDetail: el.inputTopMoodDetail.value.trim(),
      topActivityLabel: el.inputTopActivityLabel.value.trim(),
      topActivityDetail: el.inputTopActivityDetail.value.trim(),
    };

    // Save Voucher text overrides
    persisted.contentOverrides.vouchers = persisted.contentOverrides.vouchers || {};
    CONFIG.vouchers.forEach((base) => {
      const tInput = el.editVoucherFields.querySelector(`[data-voucher-title="${base.id}"]`);
      const dInput = el.editVoucherFields.querySelector(`[data-voucher-desc="${base.id}"]`);
      if (tInput || dInput) {
        persisted.contentOverrides.vouchers[base.id] = {
          title: tInput ? tInput.value.trim() : "",
          description: dInput ? dInput.value.trim() : "",
        };
      }
    });

    savePersistedState();
    renderHeaderAndIdentity();
    closeEditModal();
    showToast("Perubahan profil & ucapan tersimpan!");
  });

  el.btnResetProfile.addEventListener("click", async () => {
    const photoKeys = Object.keys(persisted.customPhotos || {});
    await Promise.all(
      photoKeys.map((key) => {
        revokePhotoObjectUrl(key);
        return ImageStore.remove(key).catch(() => {});
      })
    );
    persisted.profileOverride = null;
    persisted.contentOverrides = structuredCloneSafe(DEFAULT_STATE.contentOverrides);
    persisted.customPhotos = {};
    runtime.trackDrafts = {};
    savePersistedState();
    renderHeaderAndIdentity();
    closeEditModal();
    showToast("Semua teks & foto kembali ke default");
  });

  // Atur Musik Latar modal
  el.btnCloseMusicModal.addEventListener("click", closeMusicModal);
  el.musicModalBackdrop.addEventListener("click", closeMusicModal);

  [el.musicScopeGlobal, el.musicScopeTrack].forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextScope = btn.dataset.scope === "track" ? "track" : "global";
      runtime.musicScopeDraft = nextScope;
      persisted.customMusic.scope = nextScope;
      savePersistedState();
      const wasPlaying = runtime.isPlaying;
      syncAudioSourceForCurrentTrack({ resetTime: false, preserveGlobalPlayback: true });
      updateAudioSourceBadge();
      renderMusicModalStatus();
      if (wasPlaying) playPlayback();
    });
  });

  el.musicTrackSelect.addEventListener("change", () => {
    runtime.selectedMusicTrackId = el.musicTrackSelect.value;
    renderMusicModalStatus();
  });

  el.btnTriggerMusicUpload.addEventListener("click", () => {
    el.musicFileInput.value = "";
    el.musicFileInput.click();
  });

  el.musicFileInput.addEventListener("change", () => {
    const file = el.musicFileInput.files?.[0];
    if (file) applyCustomAudioFile(file);
  });

  el.musicUrlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyCustomAudioUrl(el.musicUrlInput.value);
  });

  el.btnClearMusic.addEventListener("click", () => {
    clearCustomAudioSlot();
  });

  el.btnCopyMusicShareLink.addEventListener("click", async () => {
    const rec = persisted.customMusic.global;
    if (!rec || rec.type !== "url" || !rec.url) return;
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("audio", rec.url);
    try {
      await navigator.clipboard.writeText(shareUrl.toString());
      showToast("Link berbagi disalin! Kirim ke pacarmu");
    } catch {
      window.prompt("Salin link berbagi ini:", shareUrl.toString());
    }
  });

  el.musicVolumeSlider.addEventListener("input", () => {
    const pct = Number(el.musicVolumeSlider.value);
    persisted.customMusic.volume = Math.max(0, Math.min(1, pct / 100));
    runtime.isMuted = pct === 0;
    applyVolume();
    updateMuteUI();
  });
  el.musicVolumeSlider.addEventListener("change", () => {
    savePersistedState();
  });

  // Escape closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (runtime.lyricsModalOpen) closeLyricsModal();
      if (runtime.editModalOpen) closeEditModal();
      if (runtime.musicModalOpen) closeMusicModal();
    }
  });
}

/* ============================================================================
 *  INIT
 * ============================================================================ */
function init() {
  applyAudioQueryParam();
  bindEvents();
  applyVolume();
  loadTrack(0, { autoplay: false });
  renderHeaderAndIdentity();
  renderPlaylistTracks();
  renderVouchers();
  renderWrapped();
  updateWhatsAppLink();
  populateMusicTrackSelect();
  renderMusicModalStatus();
  refreshIcons();
  hydrateStoredCustomAudio();
  hydrateStoredCustomPhotos();
}

init();
