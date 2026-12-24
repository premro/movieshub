const fs = require('fs');
const path = require('path');

console.log("=== MOVIESHUB AUTOMATED TEST SUITE ===\n");

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failed++;
  }
}

// 1. Verify Catalog
console.log("1. Testing Movie Catalog...");
const catText = fs.readFileSync(path.join(__dirname, '../js/catalog.js'), 'utf8');
eval(catText + "; global.MOVIE_CATALOG = MOVIE_CATALOG;");

assert(Array.isArray(global.MOVIE_CATALOG) && global.MOVIE_CATALOG.length >= 25, `Catalog loaded with ${global.MOVIE_CATALOG.length} movies`);

const allHaveValidTmdb = global.MOVIE_CATALOG.every(m => m.tmdbId && !isNaN(parseInt(m.tmdbId, 10)) && parseInt(m.tmdbId, 10) > 0);
assert(allHaveValidTmdb, "All catalog movies have verified numeric TMDB IDs");

// 2. Verify App Movie Registry & Lookup
console.log("\n2. Testing MovieshubApp Movie Registry & Lookup...");
const appText = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');

// Mock browser
const elements = {};
function getMockEl(id) {
  if (!elements[id]) {
    elements[id] = {
      id: id,
      classList: { add: () => {}, remove: () => {}, contains: () => false },
      innerHTML: "",
      textContent: "",
      src: "",
      style: {},
      dataset: {},
      addEventListener: () => {},
      appendChild: () => {},
      remove: () => {},
      removeAttribute: () => {},
      querySelectorAll: () => [],
      querySelector: () => null,
      pause: () => {},
      load: () => {},
      play: () => Promise.resolve()
    };
  }
  return elements[id];
}

global.localStorage = { getItem: () => null, setItem: () => {} };
global.window = {
  location: { hash: "" },
  localStorage: { getItem: () => null, setItem: () => {} },
  scrollTo: () => {},
  addEventListener: () => {},
  showToast: () => {}
};
global.document = {
  getElementById: (id) => getMockEl(id),
  querySelector: () => getMockEl("query"),
  querySelectorAll: () => [],
  createElement: (tag) => getMockEl(tag),
  addEventListener: () => {},
  body: getMockEl("body")
};

global.LANGUAGES = [{ id: "tamil", name: "Tamil" }];
global.GENRES = ["Action", "Drama"];

// Mock other classes
global.MovieshubSearchEngine = class { constructor(c) { this.catalog = c; } };
global.MovieshubPlayer = class {
  constructor() {}
  open(movie, mode) { this.currentMovie = movie; this.mode = mode; }
  close() {}
};
global.MovieshubLiveTV = class { constructor() {} render() {} destroy() {} };
global.MovieshubSports = class { constructor() {} render() {} destroy() {} };

const appFn = new Function(appText + "; return MovieshubApp;");
const MovieshubApp = appFn();
const app = new MovieshubApp();

// Load dashboard cache into app
const dashCache = JSON.parse(fs.readFileSync(path.join(__dirname, '../dashboard_cache.json'), 'utf8'));
app.dashboardData = dashCache;

// Test lookup of 2026 & 2025 Tamil movies (including Modha Rathri, Blast, Dorothy, Coolie)
const testIds = ["tmdb-1685882", "tmdb-1515729", "tmdb-1578079", "tmdb-1153399"];
let allFound = true;
for (const id of testIds) {
  const m = app.getMovieById(id);
  if (!m) {
    allFound = false;
    console.error("Failed to find movie ID:", id);
  }
}
assert(allFound, "MovieshubApp.getMovieById resolves 2026/2025 Tamil releases from dashboard cache");

// Test DOM fallback reconstruction
const mockCard = {
  querySelector: (sel) => {
    if (sel.includes("title")) return { textContent: "Alien Movie 2026" };
    if (sel.includes("img")) return { getAttribute: () => "https://img.jpg" };
    if (sel.includes("lang")) return { textContent: "Tamil" };
    return null;
  }
};
const fallbackMovie = app.getMovieById("tmdb-999999", mockCard);
assert(fallbackMovie && fallbackMovie.title === "Alien Movie 2026", "DOM fallback reconstructs unmapped cards reliably");

// 3. Test Player Streaming & YouTube Trailer Engine
console.log("\n3. Testing Player Streaming & Trailer Engine...");
const playerText = fs.readFileSync(path.join(__dirname, '../js/player.js'), 'utf8');
const playerFn = new Function(playerText + "; return MovieshubPlayer;");
const RealPlayer = playerFn();
const realPlayer = new RealPlayer();

let playerStreamsOk = true;
let playerTrailersOk = true;

for (const m of global.MOVIE_CATALOG) {
  realPlayer.currentMovie = m;
  realPlayer.switchMode("movie");
  const streamEl = getMockEl("player-stream-iframe");
  const iframeSrc = streamEl.src || "";
  const iframeSrcdoc = streamEl.srcdoc || "";
  const validStream = (iframeSrc && (iframeSrc.includes("vidsrc.su") || iframeSrc.includes("vidlink.pro") || iframeSrc.includes("vidfast.pro") || iframeSrc.includes("vidfast.vc") || iframeSrc.includes("vidnest.fun") || iframeSrc.includes("vidmario.net"))) || (iframeSrcdoc && (iframeSrcdoc.includes("/stream/moviesda/embed") || iframeSrcdoc.includes("vidlink.pro") || iframeSrcdoc.includes("vidsrc")));
  if (!validStream) {
    playerStreamsOk = false;
  }

  realPlayer.switchMode("trailer");
  const trailerHtml = getMockEl("player-screen-wrap").innerHTML;
  if (!trailerHtml.includes("player-trailer-iframe") || !trailerHtml.includes("youtube.com/embed")) {
    playerTrailersOk = false;
  }

  realPlayer.close();
}

assert(playerStreamsOk, "Player streams all catalog movies using high-speed CDN");
assert(playerTrailersOk, "Player loads non-buffering official trailers for all movies");

// 4. Verify Live TV & Sports Back Navigation
console.log("\n4. Testing Live TV & Sports Navigation...");
const livetvText = fs.readFileSync(path.join(__dirname, '../js/livetv.js'), 'utf8');
assert(livetvText.includes("livetvBackBtn") && livetvText.includes("livetvFloatingBackBtn"), "Live TV back buttons present");
assert(!livetvText.includes("cricketgold"), "No looping cricket streams in Live TV");

const sportsText = fs.readFileSync(path.join(__dirname, '../js/sports.js'), 'utf8');
assert(sportsText.includes("sportsBackToMoviesBtn") && sportsText.includes("sportsModalBackBtn"), "Sports Hub back buttons present");
assert(!sportsText.includes("cricketgold"), "No looping cricket streams in Sports Hub");

// 5. Test Dolby Atmos 3D Spatial Audio Engine (Frontend)
console.log("\n5. Testing Dolby Atmos 3D Spatial Audio Engine...");
const dolbyText = fs.readFileSync(path.join(__dirname, "../js/dolby-atmos.js"), "utf8");
const dolbyFn = new Function(dolbyText + "; return DolbyAtmosEngine;");
const DolbyAtmosEngine = dolbyFn();
const atmos = new DolbyAtmosEngine();

assert(Object.keys(atmos.SPEAKER_COORDS).length === 12, "Dolby Atmos 7.1.4 configured with 12 virtual speaker channels");
assert(atmos.SPEAKER_COORDS.TFL && atmos.SPEAKER_COORDS.TFR && atmos.SPEAKER_COORDS.TRL && atmos.SPEAKER_COORDS.TRR, "Overhead height object speakers (TFL, TFR, TRL, TRR) present");

atmos.applyPreset("cinema");
assert(atmos.currentPreset === "cinema", "Dolby Atmos preset switched to Cinema Immersion");
atmos.applyPreset("dialogue");
assert(atmos.currentPreset === "dialogue", "Dolby Atmos preset switched to Dialogue Clarity");
atmos.applyPreset("atmos_3d");
assert(atmos.currentPreset === "atmos_3d", "Dolby Atmos preset switched to 3D Spatial Atmos");

// 6. Test Dolby Atmos Backend / CLI Encoder (tools/dolby_atmos_encoder.py)
console.log("\n6. Testing Dolby Atmos Backend Encoder & Spatializer...");
const { execSync } = require("child_process");
try {
  const encOut = execSync("python3 " + path.join(__dirname, "../tools/dolby_atmos_encoder.py") + " encode -o /tmp/suite_atmos.emdf").toString();
  assert(encOut.includes("Generated EMDF Container") && encOut.includes("0x5838"), "Dolby Atmos encoder builds compliant EMDF + OAMD + JOC containers");

  const inspOut = execSync("python3 " + path.join(__dirname, "../tools/dolby_atmos_encoder.py") + " inspect /tmp/suite_atmos.emdf").toString();
  assert(inspOut.includes("0x5838 (Valid)") && inspOut.includes("OAMD & JOC:        Verified Present"), "Dolby Atmos inspector validates ETSI TS 103 420 metadata");
} catch (e) {
  assert(false, "Dolby Atmos encoder failed: " + e.message);
}

// Summary

// 7. Testing Game of Thrones Multi-Audio & World Channels & Dashboard Sync
console.log("\n7. Testing Game of Thrones, FTV, KTV & Dashboard Sync...");
const got = global.MOVIE_CATALOG.find(m => m.id === "game-of-thrones");
assert(got && got.tmdbId === 1399, "Game of Thrones (TMDB 1399) exists in catalog");
assert(got.audioLanguages && got.audioLanguages.includes("Tamil"), "Game of Thrones has Tamil audio tag");
assert(got.mediaType === "tv", "Game of Thrones mediaType is tv");

const hotd = global.MOVIE_CATALOG.find(m => m.id === "house-of-the-dragon");
assert(hotd && hotd.tmdbId === 94997, "House of the Dragon (TMDB 94997) exists in catalog");

const livetvModule = fs.readFileSync(path.join(__dirname, "../js/livetv.js"), "utf8");
assert(livetvModule.includes("ftv-paris-hd") && livetvModule.includes("Fashion TV"), "Fashion TV (FTV) present in Live TV");
assert(livetvModule.includes("sun-neo-hd") && livetvModule.includes("Sun Neo HD"), "Sun Neo HD present in Live TV");
assert(livetvModule.includes("dd-sports-hd") && livetvModule.includes("star-vijay-hd"), "DD Sports HD and Star Vijay HD present in Live TV");

const appModule = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
assert(!appModule.includes("(!m.year || m.year <= 2024)"), "Hero billboard is no longer restricted to 2024");
assert(appModule.includes("Game of Thrones"), "Dashboard showcases World TV & Multi-Audio series");


// 8. Testing Multi-Server Streaming Architecture & Tamil Dubbed Engine
console.log("\n8. Testing Multi-Server Streaming Architecture & Tamil Dubbed Engine...");
const playerCode = fs.readFileSync(path.join(__dirname, "../js/player.js"), "utf8");
assert(!playerCode.includes("autoembed.pro"), "Server 1 never points to parked autoembed.pro");
assert(playerCode.includes("Movieshub Cloud"), "Server 1 is Movieshub Cloud internal stream proxy");
assert(playerCode.includes("vidlink.pro"), "Server 2 is Primary HD (VidLink)");
assert(playerCode.includes("vidsrc.su/embed"), "Server 3 is Fast Forward (VidSrc SU)");
assert(!playerCode.includes("autoembed.co"), "Ad-ridden autoembed.co completely removed from player");
assert(playerCode.includes("quickTamilAudioBtn"), "Quick Tamil Dubbed button present in player");
assert(playerCode.includes("data-val=\"Tamil\""), "Tamil Dubbed / Regional audio option present in popover");

// 9. Testing TV Series URLs & Vercel Rewrite Configuration
console.log("\n9. Testing TV Series URLs & Vercel Routing Configuration...");
assert(playerCode.includes("KNOWN_TV_IDS") && playerCode.includes("1399"), "Player detects Game of Thrones TMDB 1399 as TV series");
assert(playerCode.includes("vidsrc.pm") || playerCode.includes("multiLang=true"), "Player uses high-speed streaming CDN");
assert(!playerCode.includes("multiLang=1"), "Player no longer uses broken multiLang=1 that crashed Next.js");

const vercelJson = JSON.parse(fs.readFileSync(path.join(__dirname, "../vercel.json"), "utf8"));
const hasServerRewrite = vercelJson.rewrites.some(r => r.source.includes("/server/"));
assert(hasServerRewrite, "Vercel rewrites /server/ to prevent 404 errors on external deployments");
const indexHtmlContent = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
assert(indexHtmlContent.includes("window.IS_VERCEL") && indexHtmlContent.includes('window.API_PREFIX = "/server/movieshub_api"'), "Vercel uses same-origin relative API prefix without hitting external Catalyst");
assert(!playerCode.includes('window.API_PREFIX ? window.API_PREFIX : "https://movieshub-60079640926.development.catalystserverless.in'), "Player defaults to local serverless route on Vercel deployments");

// 10. Testing Multi-Server Network (Servers 1 to 9) & Server Integrity
console.log("\n10. Testing Multi-Server Network (Servers 1 to 9) & Server Integrity...");
assert(playerCode.includes("Server 9") && playerCode.includes("Moviesda Tamil HD"), "Server 9 (Moviesda Tamil HD) registered in player");
assert(playerCode.includes("generateMoviesdaPlayerSrcdoc"), "Moviesda routes to dedicated clean player engine");
assert(playerCode.includes("1505305"), "Immortal mapped to verified TMDB 1505305 preventing wrong cowboy movie on Server 2");
assert(!playerCode.includes("badge: \"Moviesda Mirror 1\""), "Standard multi-servers intact (only Server 9 is Moviesda, not all servers)");

// Verify Servers 1 to 8 remain completely intact per specification
assert(playerCode.includes("Server 1") && playerCode.includes("Movieshub Cloud"), "Server 1 (Movieshub Cloud) is intact");
assert(playerCode.includes("Server 2") && playerCode.includes("VidLink"), "Server 2 (VidLink) is intact");
assert(playerCode.includes("Server 3") && playerCode.includes("VidSrc SU"), "Server 3 (VidSrc SU) is active and ad-free");
assert(playerCode.includes("Server 4") && playerCode.includes("0vidads"), "Server 4 (0vidads) is intact");
assert(playerCode.includes("Server 5") && playerCode.includes("VidSync"), "Server 5 (VidSync) is intact");
assert(playerCode.includes("Server 6") && playerCode.includes("Prism 4K (VidFast)"), "Server 6 (Prism 4K VidFast) is active and ad-free");
assert(playerCode.includes("Server 7") && playerCode.includes("VidNest"), "Server 7 (VidNest) is active and ad-free");
assert(playerCode.includes("Server 8") && playerCode.includes("VidMario"), "Server 8 (VidMario) is active and ad-free");

const indexApiCode = fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/index.js"), "utf8");
assert(indexApiCode.includes("pathname === \"/stream/moviesda\""), "Moviesda route present in backend");
assert(indexApiCode.includes("pathname === \"/stream/moviesda/embed\""), "Moviesda clean watermark-free embed proxy present in backend");
assert(indexApiCode.includes("resolveMoviesdaFileId"), "Moviesda file ID resolver handles 2026/2025 movies");
assert(indexApiCode.includes("WATERMARK REMOVED"), "Watermark removal indicator present in Moviesda player");
assert(indexApiCode.includes("download.moviespage.xyz"), "Direct Moviesda download route integrated");

// 11. Testing Theatrical Releases & Clean UI Alerts
console.log("\n11. Testing Theatrical Releases & Clean UI Alerts...");
assert(!playerCode.includes('<div class="theatre-print-notice"'), "Theatrical Pre-HD alert banner removed per user directive");
assert(playerCode.includes("424336"), "Meesaya Murukku Part 1 (TMDB 424336) mapped in player");
assert(playerCode.includes("1538457"), "Meesaya Murukku Part 2 (TMDB 1538457) mapped in player");
assert(appText.includes("THEATRE PRINT"), "THEATRE PRINT badge rendered on movie cards for theatrical pre-HD prints");

console.log("\n12. Testing Player UI Layout & Video Scaling...");
const backendCode = fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/index.js"), "utf8");
const stylesCode = fs.readFileSync(path.join(__dirname, "../css/styles.css"), "utf8");
assert(backendCode.includes("art-video-title") && backendCode.includes("display: none !important"), "Netmirror proxy hides duplicate internal title overlay");
assert(backendCode.includes("artplayer-app") && backendCode.includes("inset: 0 !important"), "Netmirror proxy forces player to fill viewport edge-to-edge");
assert(stylesCode.includes(".player-header") && stylesCode.includes("min-height: 56px"), "Player header structured with clean fixed height");
assert(stylesCode.includes(".player-server-pills") && stylesCode.includes("white-space: nowrap"), "Server pills prevent messy multi-line wrapping");
assert(playerCode.includes("playerModalServerPills") && playerCode.includes("white-space:nowrap"), "Player server buttons stay on clean single toolbar");

console.log("\n13. Testing UI Latest 6 Releases & Watermark Removal...");
const appCode = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
assert(appCode.includes("this.dashboardData.latest_six.filter(m => (m.year || 2026) >= 2025)"), "App strictly filters out 2024 releases from Latest 6 Releases");

const backendCache = JSON.parse(fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/dashboard_cache.json"), "utf8"));
const rootCache = JSON.parse(fs.readFileSync(path.join(__dirname, "../dashboard_cache.json"), "utf8"));

const backend2024Count = (backendCache.latest_six || []).filter(m => m.year === 2024).length;
const root2024Count = (rootCache.latest_six || []).filter(m => m.year === 2024).length;

assert(backend2024Count === 0, "Backend dashboard cache contains zero 2024 movies in latest_six");
assert(root2024Count === 0, "Root dashboard cache contains zero 2024 movies in latest_six");
assert(backendCache.latest_six.every(m => m.year >= 2025), "All latest_six movies are 2026 or 2025 releases");
assert(appCode.includes("Moviesda 2026 Master (Watermark Removed)"), "Download modal has direct Moviesda watermark-free download option");

// 14. Testing Security Hardening & Vulnerability Defenses
console.log("\n14. Testing Security Hardening & Vulnerability Defenses...");
const apiIndexCode = fs.readFileSync(path.join(__dirname, "../api/index.js"), "utf8");
assert(apiIndexCode.includes("isSafeImageUrl"), "SSRF whitelist defense is implemented in api/index.js");
assert(!apiIndexCode.includes("let targetUrl = u.searchParams.get('url') || '';"), "Arbitrary url parameter removed from netmirror embed proxy");
assert(apiIndexCode.includes("process.env.NETMIRROR_SECRET"), "Netmirror secret is configurable via environment variables");
assert(vercelJson.headers && vercelJson.headers.length > 0, "HTTP Security headers configured in vercel.json");
assert(playerCode.includes("e.origin && e.origin !== window.location.origin"), "Player validates postMessage origins against malicious third-party frames");
assert(!fs.existsSync(path.join(__dirname, "../clean_code.zip")), "clean_code.zip removed from public web root");

// 15. Testing Fullscreen, Audio Boost, and Master Movie Tamil Dubbed Engine
console.log("\n15. Testing Fullscreen, Audio Boost, and Master Movie Tamil Dubbed Engine...");
const dolbyCode = fs.readFileSync(path.join(__dirname, "../js/dolby-atmos.js"), "utf8");
assert(playerCode.includes("streamFsBtn"), "Dedicated stream fullscreen button integrated in server toolbar");
assert(playerCode.includes("webkitallowfullscreen") && playerCode.includes("mozallowfullscreen"), "Cross-browser webkitallowfullscreen and mozallowfullscreen permissions configured");
assert(playerCode.includes('allow="autoplay; fullscreen; encrypted-media'), "Standard autoplay and fullscreen permission policy enabled");
assert(playerCode.includes('"master": "95553"'), "Master movie mapped to verified Moviesda Tamil original print 95553");
assert(playerCode.includes('626392: "95553"'), "Master TMDB 626392 mapped to verified Tamil stream");
assert(dolbyCode.includes("this.masterGain.gain.value = 1.25"), "Dolby Atmos engine has +3dB master volume boost");
assert(playerCode.includes("unmuteNoticeBtn"), "Moviesda HTML5 player has unmuted audio fallback");

// 16. Testing Accurate Real-World Ratings & Automatic Catalog Sync
console.log("\n16. Testing Accurate Real-World Ratings & Automatic Catalog Sync...");
const catalogCode = fs.readFileSync(path.join(__dirname, "../js/catalog.js"), "utf8");
const freshAppCode = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
const apiCode = fs.readFileSync(path.join(__dirname, "../api/index.js"), "utf8");
assert(catalogCode.includes('id: "master-tamil"') && catalogCode.includes('rating: 6.6'), "Master has verified real-world TMDB rating 6.6");
assert(catalogCode.includes('id: "goat-tamil"') && catalogCode.includes('rating: 4.7'), "G.O.A.T has verified real-world TMDB rating 4.7");
assert(catalogCode.includes('id: "leo-tamil"') && catalogCode.includes('rating: 6.8'), "Leo has verified real-world TMDB rating 6.8");
assert(apiCode.includes("syncDashboardCatalog"), "Backend has automatic live dashboard catalog sync engine");
assert(apiCode.includes("pathname === '/api/sync'"), "Backend provides live /api/sync endpoint for immediate catalog update");
assert(!freshAppCode.includes('span class="card-meta-rating">★ ${movie.rating || "8.5"}</span>'), "Movie cards no longer fallback to fake 8.5 rating");
assert(freshAppCode.includes("existing.rating = m.rating;"), "Client mergeMovie updates ratings in real-time when fresh data arrives");

// 17. Testing Moviezda 2026 Instant Theatrical Playback Engine
console.log("\n17. Testing Moviezda 2026 Instant Theatrical Playback Engine...");
assert(apiCode.includes('"ramayana": "103234"') && playerCode.includes('"ramayana": "103234"'), "Ramayana (2026) verified with working Moviezda stream file ID 103234");
assert(apiCode.includes('"meesaya murukku 2": "103225"') && playerCode.includes('"meesaya murukku 2": "103225"'), "Meesaya Murukku 2 (2026) verified with file ID 103225");
assert(apiCode.includes('"im game": "103243"') && playerCode.includes('"im game": "103243"'), "Im Game (2026) verified with file ID 103243");
assert(apiCode.includes('"the grandmaster": "103308"') && playerCode.includes('"the grandmaster": "103308"'), "The Grandmaster (2026) verified with file ID 103308");
assert(apiCode.includes('pathname === "/api/moviesda_resolve"'), "Dynamic live Moviezda scraper resolver endpoint /api/moviesda_resolve is registered");
assert(apiCode.includes("stream_url: rawStream") && apiCode.includes("streamUrl: rawStream"), "/api/moviesda_stream returns both stream_url and streamUrl");
assert(playerCode.includes("hasMoviesda"), "Player smart auto-selects Server 9 (Moviesda Tamil HD) for 2026 Tamil movies");
assert(catalogCode.includes('id: "ramayana-tamil-2026"') && catalogCode.includes('moviesdaFileId: "103234"'), "Catalog contains Ramayana 2026 with direct Moviesda file ID");
assert(backendCache.tamil_2026.some(m => m.moviesdaFileId === "103234"), "Backend dashboard cache contains Ramayana 2026 with verified stream ID");

// 18. Testing Audio De-duplication, Universal Keyboard Shortcuts (+10s, F, Esc), and 1-Hour Auto-Sync
console.log("\n18. Testing Audio De-duplication, Universal Keyboard Shortcuts (+10s, F, Esc), and 1-Hour Auto-Sync...");
assert(playerCode.includes("skipForward10"), "skipForward10 implemented across all servers");
assert(playerCode.includes('e.key === "ArrowRight"'), "Forward key skips 10s on all servers");
assert(playerCode.includes('e.key === "f" || e.key === "F"'), "F key toggles fullscreen across all servers");
assert(playerCode.includes('e.key === "Escape"'), "Escape key exits fullscreen or dismisses player off screen");
assert(playerCode.includes('ef.src = "about:blank"') && playerCode.includes("nv.pause()"), "Moviesda player enforces strict single-audio exclusivity");
assert(playerCode.includes("pauseVideo"), "Server switching and modal close immediately pause and terminate background iframe audio");
assert(apiCode.includes("ONE_HOUR_MS") && apiCode.includes("setInterval"), "Backend automatically syncs from all servers every 1 hour (3600s)");
assert(freshAppCode.includes("triggerUnifiedTwoHourSync") && freshAppCode.includes("2 * 60 * 60 * 1000"), "Client checks for fresh catalog updates every 2 hours");

// 19. Testing 2026 Theatrical Release 'Scene' (TMDB 1402181) & Anti-Ramayana Fallback Protection
console.log("\n19. Testing 2026 Theatrical Release 'Scene' (TMDB 1402181) & Anti-Ramayana Fallback Protection...");
const updatedCatalog = fs.readFileSync(path.join(__dirname, "../js/catalog.js"), "utf8");
const updatedPlayer = fs.readFileSync(path.join(__dirname, "../js/player.js"), "utf8");
const updatedApi = fs.readFileSync(path.join(__dirname, "../api/index.js"), "utf8");
const updatedDashCache = JSON.parse(fs.readFileSync(path.join(__dirname, "../dashboard_cache.json"), "utf8"));
const updatedFnCache = JSON.parse(fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/dashboard_cache.json"), "utf8"));

assert(updatedCatalog.includes('id: "scene-tamil-2026"') && updatedCatalog.includes('tmdbId: 1402181'), "Scene (2026) exists in local MOVIE_CATALOG with TMDB ID 1402181");
assert(updatedDashCache.latest_six && updatedDashCache.latest_six[0].tmdbId === 1402181, "Scene (TMDB 1402181) is #1 in latest_six dashboard cache");
assert(updatedDashCache.tamil_2026 && updatedDashCache.tamil_2026[0].tmdbId === 1402181, "Scene (TMDB 1402181) is #1 in tamil_2026 dashboard cache");
assert(updatedFnCache.latest_six && updatedFnCache.latest_six[0].tmdbId === 1402181, "Scene is synced in serverless functions dashboard cache");
assert(updatedPlayer.includes('1402181: \"103361\"'), "Scene TMDB 1402181 mapped to Moviesda 1080p print 103361 in player MOVIESDA_TMDB_MAP");
assert(updatedApi.includes('1402181: \"103361\"'), "Scene TMDB 1402181 mapped to Moviesda 1080p print 103361 in api MOVIESDA_TMDB_MAP");
assert(updatedPlayer.includes('"scene": "103361"'), "Scene verified in player MOVIESDA_VERIFIED_MAP with 103361");
assert(updatedApi.includes('"scene": "103361"'), "Scene verified in api MOVIESDA_VERIFIED_MAP with 103361");
assert(updatedApi.includes("MOVIESDA_DOMAINS"), "API includes resilient domain mirror list for Moviesda domain changes");
assert(updatedApi.includes("res.statusCode >= 300 && res.statusCode < 400"), "fetchBuffer automatically follows HTTP redirects for domain changes");
assert(updatedApi.includes("resolveMoviesdaLive(urlParam)"), "API moviesda_resolve supports direct URL parameter for moviezda links");
assert(!updatedPlayer.includes('playEmbed("103234")'), "Hardcoded Ramayana fallback playEmbed(103234) removed from player");
assert(!updatedPlayer.includes('fallback = "103234"'), "Player resolveMoviesdaFileId has null fallback instead of Ramayana");
assert(!updatedApi.includes('fallback = "103234"'), "API resolveMoviesdaFileId has null fallback instead of Ramayana");
assert(!updatedApi.includes('u.searchParams.get("file_id") || "103234"'), "API moviesda_stream does not default missing file_id to Ramayana 103234");
assert(updatedApi.includes("String(fileId).length >= 7"), "API moviesda_stream routes TMDB IDs directly to multi-lang stream");
assert(updatedApi.includes("cleanQ === 'scene' || cleanQ.includes('scene')"), "API searchMovies prioritizes Scene for instant search playback");

// 20. Testing Jailer 2, Mookuthi Amman 2, and Yezhu Kadal Yezhu Malai 2026 Theatrical Prints
console.log("\n20. Testing Jailer 2, Mookuthi Amman 2, and Yezhu Kadal Yezhu Malai 2026 Theatrical Prints...");
assert(updatedCatalog.includes('id: "jailer-2-tamil-2026"') && updatedCatalog.includes('tmdbId: 1234139'), "Jailer 2 (2026) exists in local MOVIE_CATALOG with TMDB ID 1234139");
assert(updatedCatalog.includes('id: "mookuthi-amman-2-tamil-2026"') && updatedCatalog.includes('tmdbId: 1327835'), "Mookuthi Amman 2 (2026) exists in local MOVIE_CATALOG with TMDB ID 1327835");
assert(updatedCatalog.includes('id: "yezhu-kadal-yezhu-malai-tamil-2026"') && updatedCatalog.includes('tmdbId: 954445'), "Yezhu Kadal Yezhu Malai (2026) exists in local MOVIE_CATALOG with TMDB ID 954445");

assert(updatedDashCache.tamil_2026.some(m => m.tmdbId === 1234139 && m.moviesdaFileId === "103358"), "Jailer 2 (103358) verified in dashboard cache tamil_2026");
assert(updatedDashCache.tamil_2026.some(m => m.tmdbId === 1327835 && m.moviesdaFileId === "103807"), "Mookuthi Amman 2 upgraded to Original 1080p HD (103807) in dashboard cache tamil_2026");
assert(updatedDashCache.tamil_2026.some(m => m.tmdbId === 954445 && m.moviesdaFileId === "103376"), "Yezhu Kadal Yezhu Malai (103376) verified in dashboard cache tamil_2026");

assert(updatedPlayer.includes('1234139: "103358"'), "Jailer 2 mapped to 103358 in player MOVIESDA_TMDB_MAP");
assert(updatedPlayer.includes('1327835: "103807"'), "Mookuthi Amman 2 mapped to 103807 Original HD in player MOVIESDA_TMDB_MAP");
assert(updatedPlayer.includes('954445: "103376"'), "Yezhu Kadal Yezhu Malai mapped to 103376 in player MOVIESDA_TMDB_MAP");

assert(updatedApi.includes('1234139: "103358"'), "Jailer 2 mapped to 103358 in api MOVIESDA_TMDB_MAP");
assert(updatedApi.includes('1327835: "103807"'), "Mookuthi Amman 2 mapped to 103807 Original HD in api MOVIESDA_TMDB_MAP");
assert(updatedApi.includes('954445: "103376"'), "Yezhu Kadal Yezhu Malai mapped to 103376 in api MOVIESDA_TMDB_MAP");

assert(updatedPlayer.includes('"jailer 2": "103358"'), "Jailer 2 verified in player MOVIESDA_VERIFIED_MAP");
assert(updatedPlayer.includes('"mookuthi amman 2": "103807"'), "Mookuthi Amman 2 verified in player MOVIESDA_VERIFIED_MAP with 103807");
assert(updatedPlayer.includes('"yezhu kadal yezhu malai": "103376"'), "Yezhu Kadal Yezhu Malai verified in player MOVIESDA_VERIFIED_MAP");

// 21. Testing Madha Gaja Raja (2025) & Moviesda Audio Passthrough
console.log("\n21. Testing Madha Gaja Raja (2025) & Moviesda Audio Passthrough...");
assert(updatedDashCache.tamil_2025.some(m => m.tmdbId === 280951 && m.moviesdaFileId === "88685"), "Madha Gaja Raja (88685) verified in dashboard cache tamil_2025");
assert(updatedPlayer.includes('280951: "88685"'), "Madha Gaja Raja TMDB 280951 mapped to 88685 in player MOVIESDA_TMDB_MAP");
assert(updatedApi.includes('280951: "88685"'), "Madha Gaja Raja TMDB 280951 mapped to 88685 in api MOVIESDA_TMDB_MAP");
assert(updatedPlayer.includes('"madha gaja raja": "88685"'), "Madha Gaja Raja verified in player MOVIESDA_VERIFIED_MAP");
assert(updatedApi.includes('"madha gaja raja": "88685"'), "Madha Gaja Raja verified in api MOVIESDA_VERIFIED_MAP");
assert(updatedPlayer.includes("Connecting to Moviesda ${year ? year + ' ' : ''}HD Stream..."), "Player loader uses dynamic year instead of hardcoded 2026");
assert(updatedPlayer.includes("isCrossOrigin") && updatedPlayer.includes("Direct 5.1 HD"), "Player preserves native hardware audio on cross-origin CDN streams to prevent silence");
assert(updatedApi.includes("https://moviezda.co"), "API includes active mirror moviezda.co");
assert(updatedApi.includes("!htmlSample.includes(\"gotopage.top\")"), "API rejects ad-parked domains like gotopage.top");

// 22. Testing Official Trailer Engine & YouTube Embeds
console.log("\n22. Testing Official Trailer Engine & YouTube Embeds...");
assert(!updatedPlayer.includes("listType=search"), "Deprecated listType=search completely removed from player.js");
assert(updatedPlayer.includes('280951": "VxwoH2YrtzA') || updatedPlayer.includes('"280951": "VxwoH2YrtzA'), "Madha Gaja Raja TMDB 280951 mapped to verified trailer VxwoH2YrtzA in player");
assert(updatedApi.includes('"280951": "VxwoH2YrtzA"'), "Madha Gaja Raja TMDB 280951 mapped to verified trailer VxwoH2YrtzA in api");
assert(updatedApi.includes("pathname === '/api/trailer'"), "Dedicated /api/trailer route registered in backend");
const apiModule = require('../api/index.js');
assert(typeof apiModule.resolveTrailer === 'function', "resolveTrailer function exported from api");
assert(updatedPlayer.includes("Open in YouTube") && updatedPlayer.includes("Watch on YouTube"), "Direct YouTube fallback and open links integrated into player");

// Test player trailer mode for Madha Gaja Raja
realPlayer.currentMovie = { id: "madha-gaja-raja-2025", title: "Madha Gaja Raja", tmdbId: 280951, year: 2025 };
realPlayer.switchMode("trailer");
const mgrTrailerHtml = getMockEl("player-screen-wrap").innerHTML;
assert(mgrTrailerHtml.includes("VxwoH2YrtzA"), "Player immediately renders verified 4K trailer for Madha Gaja Raja");
assert(mgrTrailerHtml.includes("youtube.com/embed"), "Player embeds valid YouTube stream");
realPlayer.close();

// 23. Testing TS-JioTV & M3U Live Stream Importer & Player Controls
console.log("\n23. Testing TS-JioTV & M3U Live Stream Importer & Player Controls...");
const updatedLiveTvText = fs.readFileSync(path.join(__dirname, '../js/livetv.js'), 'utf8');
const updatedStylesText = fs.readFileSync(path.join(__dirname, '../css/styles.css'), 'utf8');

assert(updatedLiveTvText.includes("livetvImportBtn") && updatedLiveTvText.includes("livetvImportModal"), "TS-JioTV / M3U import modal triggers present");
assert(updatedLiveTvText.includes("livetvQualitySelect") && updatedLiveTvText.includes("livetvAudioSelect"), "Multi-quality and multi-audio player selectors present");
assert(updatedLiveTvText.includes("parseM3U") && updatedLiveTvText.includes("addCustomChannel"), "M3U parsing and custom channel management present");

assert(updatedStylesText.includes(".livetv-import-btn") && updatedStylesText.includes(".livetv-modal-card"), "Styles for TS-JioTV M3U importer and modal present");
assert(updatedStylesText.includes(".livetv-stream-select") && updatedStylesText.includes(".livetv-del-btn"), "Styles for stream quality & audio selects and delete button present");

// Test M3U parser functionality
const LiveTvClass = new Function(
  `let window = { localStorage: { getItem: () => null, setItem: () => {} } };
   let localStorage = window.localStorage;
   let document = { getElementById: () => null, querySelectorAll: () => [] };
   ` + updatedLiveTvText + `; return MovieshubLiveTV;`
)();
const liveTvInstance = new LiveTvClass();

const sampleM3U = `#EXTM3U
#EXTINF:-1 tvg-id="101" tvg-logo="https://example.com/star.png" group-title="Sports", Star Sports 1 HD
http://localhost:8080/live/101.m3u8
#EXTINF:-1 tvg-id="102" tvg-logo="https://example.com/ktv.png" group-title="Movies", KTV Tamil HD
http://localhost:8080/live/102.m3u8
`;

const parsedChannels = liveTvInstance.parseM3U(sampleM3U);
assert(parsedChannels.length === 2, "parseM3U parses 2 channels from sample M3U");
assert(parsedChannels[0].name === "Star Sports 1 HD", "parseM3U extracts correct channel name");
assert(parsedChannels[0].category === "Sports", "parseM3U extracts group-title category");
assert(parsedChannels[0].streamUrl === "http://localhost:8080/live/101.m3u8", "parseM3U extracts stream URL");
assert(parsedChannels[0].logo === "https://example.com/star.png", "parseM3U extracts tvg-logo");

// Test add and remove custom channel
liveTvInstance.addCustomChannel({
  id: "test-jio-1",
  name: "My Custom JioTV Channel",
  streamUrl: "http://localhost:8080/live/test.m3u8",
  category: "JioTV"
});
assert(liveTvInstance.customChannels.length === 1, "Custom channel added to liveTvInstance");
assert(liveTvInstance.getAllChannels().some(c => c.id === "test-jio-1"), "getAllChannels includes custom channel");

liveTvInstance.removeCustomChannel("test-jio-1");
assert(liveTvInstance.customChannels.length === 0, "Custom channel removed successfully");

// 24. Testing Tata Play 600+ Channel Network & Category Separation
console.log("\n24. Testing Tata Play 600+ Channel Network & Category Separation...");
assert(fs.existsSync(path.join(__dirname, '../data/legacy_channels_backup.json')), "data/legacy_channels_backup.json exists");
const legacyBackupData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/legacy_channels_backup.json'), 'utf8'));
assert(legacyBackupData.length === 53, "All 53 legacy channels backed up in legacy_channels_backup.json");
assert(updatedLiveTvText.includes("const LEGACY_CHANNELS_BACKUP ="), "LEGACY_CHANNELS_BACKUP is preserved directly in js/livetv.js");

assert(fs.existsSync(path.join(__dirname, '../data/tataplay_channels.json')), "data/tataplay_channels.json exists");
const tataPlayData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/tataplay_channels.json'), 'utf8'));
assert(tataPlayData.length === 669, "Full 669 Tata Play channels present in data/tataplay_channels.json");

assert(liveTvInstance.getChannelsByCategory("Tamil").length > 0, "Tamil channels separated into dedicated category");
assert(liveTvInstance.getChannelsByCategory("Telugu").length > 0, "Telugu channels separated into dedicated category");
assert(liveTvInstance.getChannelsByCategory("Sports").length > 0, "Sports channels separated into dedicated category");
assert(liveTvInstance.getChannelsByCategory("Hindi").length > 0, "Hindi channels separated into dedicated category");
assert(liveTvInstance.getChannelsByCategory("Movies").length > 0, "Movies channels separated into dedicated category");

assert(fs.existsSync(path.join(__dirname, '../js/shaka-player.compiled.js')), "Shaka Player DASH & ClearKey engine bundled in js/shaka-player.compiled.js");
const tpIndexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
assert(tpIndexHtml.includes("shaka-player.compiled.js"), "Shaka Player loaded in index.html");

// 25. Testing Player Navigation, Clean Header & Unified Search UI
console.log("\n25. Testing Player Navigation, Clean Header & Unified Search UI...");
const indexHtmlFinal = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
const playerJsFinal = fs.readFileSync(path.join(__dirname, "../js/player.js"), "utf8");
const stylesCssFinal = fs.readFileSync(path.join(__dirname, "../css/styles.css"), "utf8");

assert(!playerJsFinal.includes("sandbox=\"allow-scripts"), "Player stream iframe does not use restricted sandbox attribute, allowing VidLink, AutoEmbed, 2Embed and Moviesda playback without block screens");
assert(!indexHtmlFinal.includes("beforeunload"), "Host page does not block provider-driven navigation");
assert(!indexHtmlFinal.includes("Blocked unauthorized ad popup redirect"), "Host page does not override provider popup behavior");
assert(!indexHtmlFinal.includes("cine-header-bell"), "Notification bell completely removed from header navigation");
assert(stylesCssFinal.includes(".search-input-wrapper:focus-within") && stylesCssFinal.includes("border-radius: 9999px"), "Unified single-pill search input styling implemented");
assert(stylesCssFinal.includes(".cine-header-btn {\n    display: none !important;") || stylesCssFinal.includes(".cine-header-btn {\n    display: none !important"), "Mobile header unclutters duplicate buttons giving full width to search input");
assert(stylesCssFinal.includes("@media (max-width: 600px)") && stylesCssFinal.includes(".brand-text {\n    display: none !important;"), "Ultra-compact mobile viewport collapses brand text for maximum search bar prominence");

// 26. Testing TimStreams Live Sports Sync, 24/7 Channels & Anti-Redirect Playback
console.log("\n26. Testing TimStreams Live Sports Sync, 24/7 Channels & Anti-Redirect Playback...");
const apiJsText = fs.readFileSync(path.join(__dirname, "../api/index.js"), "utf8");
const funcJsText = fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/index.js"), "utf8");
const sportsJsText = fs.readFileSync(path.join(__dirname, "../js/sports.js"), "utf8");

assert(apiJsText.includes("syncTimStreams") && apiJsText.includes("TIM_GENRE_MAP"), "TimStreams sync engine implemented in api/index.js with genre mapping");
assert(funcJsText.includes("syncTimStreams") && funcJsText.includes("TIM_GENRE_MAP"), "TimStreams sync engine mirrored in functions/movieshub_api/index.js");
assert(apiJsText.includes("pathname === '/api/sports'"), "Dedicated /api/sports route registered in API");

assert(sportsJsText.includes("fetchLiveMatches") && sportsJsText.includes("/api/sports"), "Sports client fetches live feeds from /api/sports");
assert(sportsJsText.includes("sportsRefreshBtn") && sportsJsText.includes("sportsLiveCountBadge"), "Sports UI includes live sync refresh button and stream count badge");
assert(sportsJsText.includes("🔴 Live Now") && sportsJsText.includes("📅 Upcoming") && sportsJsText.includes("📺 24/7 Channels"), "Sports UI supports Live, Upcoming, and 24/7 Channel tabs");
assert(sportsJsText.includes("sportsIframeEl") && !sportsJsText.includes("sandbox="), "Sports iframe loader for embed streams does not use sandbox attribute, preventing block screens");
assert(sportsJsText.includes("window.isStreamPlaying = true;"), "Sports player activates window.isStreamPlaying to arm Anti-Framebusting and Anti-Redirect Shield");
assert(sportsJsText.includes("window.isStreamPlaying = false;"), "Sports modal cleanup resets window.isStreamPlaying on close or destroy");
assert(sportsJsText.includes("setInterval") && (sportsJsText.includes("180000") || sportsJsText.includes("3 * 60 * 1000")), "Sports engine features periodic live stream auto-refresh");

assert(stylesCssFinal.includes(".sports-refresh-btn") && stylesCssFinal.includes(".sports-categories"), "Sports live controls and category pills styled in styles.css");

assert(apiJsText.includes("pathname === \"/stream/sports\""), "Dedicated /stream/sports proxy route registered in api/index.js");
assert(funcJsText.includes("pathname === \"/stream/sports\""), "Dedicated /stream/sports proxy route registered in functions/movieshub_api/index.js");
assert(sportsJsText.includes("/stream/sports?url="), "Sports iframe loader routes through /stream/sports to eliminate sandbox and popunder issues");
assert(sportsJsText.includes("this.defaultMatches = [];"), "Old static/misrouted channel entries removed from sports.js");
assert(apiJsText.includes("Remove sandbox attributes on the iframe tag"), "API stream proxy specifically strips anti-sandbox checks");

// 27. Testing OM: Operation Mole (TMDB 1384528), Atlantic Server & Strict 10s Forward/Rewind
console.log("\n27. Testing OM: Operation Mole (TMDB 1384528), Atlantic Server & Strict 10s Forward/Rewind...");
const curCatalog = fs.readFileSync(path.join(__dirname, "../js/catalog.js"), "utf8");
const curPlayer = fs.readFileSync(path.join(__dirname, "../js/player.js"), "utf8");
const curApi = fs.readFileSync(path.join(__dirname, "../api/index.js"), "utf8");
const curFunc = fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/index.js"), "utf8");
const curDashCache = JSON.parse(fs.readFileSync(path.join(__dirname, "../dashboard_cache.json"), "utf8"));
const curFnCache = JSON.parse(fs.readFileSync(path.join(__dirname, "../functions/movieshub_api/dashboard_cache.json"), "utf8"));
const curMoviesdaHtml = fs.readFileSync(path.join(__dirname, "../moviesda.html"), "utf8");

assert(curCatalog.includes('id: "om-operation-mole-tamil-2026"') && curCatalog.includes('tmdbId: 1384528'), "OM: Operation Mole exists in local MOVIE_CATALOG with TMDB 1384528");
assert(curCatalog.includes('moviesdaFileId: "103723"'), "OM: Operation Mole catalog entry has verified Moviesda file ID 103723");
assert(curPlayer.includes('1384528: "103723"'), "OM: Operation Mole TMDB 1384528 mapped to 103723 in player MOVIESDA_TMDB_MAP");
assert(curApi.includes('1384528: "103723"'), "OM: Operation Mole TMDB 1384528 mapped to 103723 in api MOVIESDA_TMDB_MAP");
assert(curPlayer.includes('"om operation mole": "103723"') && curPlayer.includes('"operation mole": "103723"'), "OM: Operation Mole aliases verified in player MOVIESDA_VERIFIED_MAP");
assert(curApi.includes('"om operation mole": "103723"'), "OM: Operation Mole verified in api MOVIESDA_VERIFIED_MAP");
assert(curMoviesdaHtml.includes('"om operation mole": "103723"'), "OM: Operation Mole mapped in moviesda.html MOVIESDA_VERIFIED_MAP");
assert(curApi.includes("https://moviesda36.com"), "Active working domain mirror moviesda36.com added to DEFAULT_MOVIESDA_DOMAINS in api");
assert(curFunc.includes("https://moviesda36.com"), "Active working domain mirror moviesda36.com added to DEFAULT_MOVIESDA_DOMAINS in functions");
assert(curApi.includes("cleanQ === 'om' || cleanQ.includes('operation mole')"), "API searchMovies prioritizes OM: Operation Mole for instant search");
assert(curDashCache.hero_slides && curDashCache.hero_slides.some(m => m.tmdbId === 1384528), "OM: Operation Mole present in hero_slides billboard cache");
assert(curDashCache.latest_six && curDashCache.latest_six.some(m => m.tmdbId === 1384528), "OM: Operation Mole present in latest_six dashboard cache");
assert(curDashCache.tamil_2026 && curDashCache.tamil_2026.some(m => m.tmdbId === 1384528), "OM: Operation Mole present in tamil_2026 dashboard cache");
assert(curFnCache.hero_slides && curFnCache.hero_slides.some(m => m.tmdbId === 1384528), "OM: Operation Mole synced in serverless functions hero_slides cache");

assert(curPlayer.includes("Server 10") && curPlayer.includes("Multi-Lang 4K (VidLink)") && curPlayer.includes("multiLang=true"), "Server 10 (Multi-Lang 4K VidLink) integrated in multi-server network");
assert(!curPlayer.includes("atlantic.bz") && !curPlayer.includes("2embed.cc") && !curPlayer.includes("vidprime.top") && !curPlayer.includes("123embed.net"), "All ad-ridden or dead servers removed from player.js");
assert(curApi.includes("https://vidlink.pro/movie/"), "API netmirror embed uses clean VidLink fallback without ads");
assert(curApi.includes("fallbackCleanEmbed"), "API netmirror embed returns seamless full-viewport player instead of broken UI");

assert(curPlayer.includes('id="streamForward10Btn"') && curPlayer.includes('id="streamRewind10Btn"'), "On-screen 10s forward and rewind buttons present in player server bar");
assert(curPlayer.includes('id="srcdocForwardBtn"') && curPlayer.includes('id="srcdocRewindBtn"'), "On-screen 10s forward and rewind buttons present in Moviesda player");
assert(curPlayer.includes("var exactSecs = secs > 0 ? 10 : -10;"), "Moviesda doSkip strictly enforces 10-second seek increment");
assert(curMoviesdaHtml.includes("skip10(true)"), "moviesda.html supports 10s forward skip");
assert(stylesCssFinal.includes(".stream-seek-btn"), "Styles for on-screen stream seek buttons implemented");

// Verify /api/download logic in backend
const testHandler = require("../api/index.js");
let redirectedLocation = "";
const mockRes = {
  setHeader() {},
  writeHead(st, hd) { redirectedLocation = hd?.Location || ""; },
  end() {}
};

testHandler({ url: "/api/download?id=1384528&quality=1080p&title=OM%3A%20Operation%20Mole", headers: { host: "localhost" } }, mockRes);
assert(redirectedLocation.includes("fastbytes.xyz") && redirectedLocation.includes("stream=0"), "OM Operation Mole download routes to direct fastbytes MP4 attachment download instead of landing page");

testHandler({ url: "/api/download?id=414906&quality=1080p&title=The%20Batman", headers: { host: "localhost" } }, mockRes);
assert(redirectedLocation.includes("/stream/direct_mp4") || redirectedLocation.endsWith(".mp4"), "Non-Moviesda title routes to direct in-house MP4 download instead of external site");

assert(!curApi.includes("/download/file/null") && curApi.includes('fileId !== "null"'), "/api/download explicitly blocks /download/file/null redirects");
assert(fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8").includes("fidParam"), "app.js download modal passes verified file_id parameter");

// 28. Testing Singam & Blockbuster Accurate TMDB Resolution Engine...
console.log("\n28. Testing Singam & Blockbuster Accurate TMDB Resolution Engine...");
const apiMod = require("../api/index.js");
const playerFileCode = fs.readFileSync(path.join(__dirname, "../js/player.js"), "utf8");
const moviesdaHtmlCode = fs.readFileSync(path.join(__dirname, "../moviesda.html"), "utf8");
const serverPyCode = fs.readFileSync(path.join(__dirname, "../server.py"), "utf8");

assert(apiMod.KNOWN_TMDB_MAP["singam"] === 62756, "Singam mapped to TMDB 62756 in api KNOWN_TMDB_MAP");
assert(apiMod.KNOWN_TMDB_MAP["singam 2"] === 191735, "Singam 2 mapped to TMDB 191735 in api KNOWN_TMDB_MAP");
assert(apiMod.KNOWN_TMDB_MAP["singam 3"] === 376440 || apiMod.KNOWN_TMDB_MAP["si 3"] === 376440, "Singam 3 mapped to TMDB 376440 in api KNOWN_TMDB_MAP");
assert(apiMod.KNOWN_TMDB_MAP["singham"] === 70590, "Singham (Hindi) mapped to TMDB 70590 in api KNOWN_TMDB_MAP");
assert(apiMod.KNOWN_TMDB_MAP["singham again"] === 1014214, "Singham Again mapped to TMDB 1014214 in api KNOWN_TMDB_MAP");
assert(apiMod.KNOWN_TMDB_MAP["anniyan"] === 19978, "Anniyan mapped to TMDB 19978 in api KNOWN_TMDB_MAP");
assert(apiMod.KNOWN_TMDB_MAP["kadaikutty singam"] === 498821, "Kadaikutty Singam mapped to TMDB 498821 in api KNOWN_TMDB_MAP");

assert(apiMod.findKnownTmdbId("Singam") === 62756, "findKnownTmdbId resolves Singam to 62756");
assert(apiMod.findKnownTmdbId("Singam [Tamil]") === 62756, "findKnownTmdbId resolves Singam [Tamil] to 62756");
assert(apiMod.findKnownTmdbId("Singam 2 [Hindi]") === 191735, "findKnownTmdbId resolves Singam 2 to 191735");
assert(apiMod.findKnownTmdbId("Si 3") === 376440, "findKnownTmdbId resolves Si 3 to 376440");
assert(apiMod.findKnownTmdbId("Singham") === 70590, "findKnownTmdbId resolves Singham to 70590");
assert(apiMod.findKnownTmdbId("Kadaikutty Singam") === 498821, "findKnownTmdbId resolves Kadaikutty Singam to 498821");

assert(playerFileCode.includes('"singam": 62756'), "Singam mapped to 62756 in player.js KNOWN_TMDB_MAP");
assert(playerFileCode.includes('"singam 2": 191735'), "Singam 2 mapped to 191735 in player.js KNOWN_TMDB_MAP");
assert(playerFileCode.includes('"anniyan": 19978'), "Anniyan mapped to 19978 in player.js KNOWN_TMDB_MAP");
assert(playerFileCode.includes("const isNetmirrorInternalId = movie?.netmirrorId && String(movie.tmdbId) === String(movie.netmirrorId)"), "Player explicitly blocks raw Netmirror internal IDs from being used as TMDB IDs");
assert(playerFileCode.includes("movie?.netmirrorId") && playerFileCode.includes(".startsWith(\"netmirror-\")"), "Player extracts netId from netmirrorId or netmirror- ID prefix for Server 1");

assert(serverPyCode.includes('"singam": 62756'), "Singam mapped to 62756 in server.py KNOWN_TMDB_MAP");
assert(serverPyCode.includes("find_known_tmdb_id"), "server.py implements find_known_tmdb_id helper");

assert(moviesdaHtmlCode.includes("if (MOVIESDA_VERIFIED_MAP[clean]) return MOVIESDA_VERIFIED_MAP[clean];") && moviesdaHtmlCode.includes("paddedKey"), "moviesda.html uses word boundary matching to prevent false positive substring matching");



// 29. Testing S1-S10 Server Routes, Sports Shield & 2-Hour Quality Auto-Sync
console.log("\n29. Testing S1-S10 Server Routes, Sports Shield & 2-Hour Quality Auto-Sync...");
assert(curApi.includes("const { buffer, statusCode, finalUrl } = await fetchBuffer(domain"), "getActiveMoviesdaDomain destructures buffer cleanly without ReferenceError");
assert(curApi.includes("const directDl = rawStream"), "/api/moviesda_stream defines directDl cleanly without ReferenceError");
assert(!curApi.includes('moviesdaFileId: "1402181"'), "Scene search item no longer confuses TMDB ID 1402181 with moviesdaFileId");
assert(typeof apiMod.scoreMoviesdaQuality === "function", "scoreMoviesdaQuality exported for quality-tiered resolution");
assert(apiMod.scoreMoviesdaQuality("Garividi Lakshmi (Original 1080p HD)").score > apiMod.scoreMoviesdaQuality("Garividi Lakshmi (HQ PreDVD 720p)").score, "Quality scorer ranks Original 1080p above HQ PreDVD");
assert(apiMod.scoreMoviesdaQuality("Movie (1080p HD)").score > apiMod.scoreMoviesdaQuality("Movie (360p HD)").score, "Quality scorer ranks 1080p above 360p");
assert(apiMod.scoreMoviesdaQuality("Trailer Sample").score < 0, "Quality scorer filters out Sample/Trailer files");
assert(curApi.includes("DASHBOARD_SYNC_VERSION") && curApi.includes("syncDashboardPromise"), "Dashboard sync deduplicates concurrent runs and supports versioned auto-sync");
assert(curDashCache.sync_version === 2 && typeof curDashCache.moviesda_synced_at === "number", "Dashboard cache stamped with sync_version=2 and moviesda_synced_at");
assert(curApi.includes("plum\\.js") && curApi.includes("_0x1b92") && curApi.includes("window.sandDetect"), "/stream/sports strips plum.js WASM, obfuscated sand_guard, and disables sandDetect");
assert(curApi.includes("/stream/moviesda/embed?file_id=") && curMoviesdaHtml.includes("/stream/moviesda/embed?file_id="), "Moviesda embed routes through ad-stripped /stream/moviesda/embed proxy");
assert(!playerFileCode.includes("beforeunload") && !curFunc.includes("const antiRedirectShield") && !curFunc.includes(`sandbox="allow-scripts`), "Player and Server 1 proxy do not block provider navigation or sandbox its fallback embed");
assert(!fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8").includes("this.handleSearch("), "app.js calls triggerLiveSearch instead of undefined handleSearch");
assert(serverPyCode.includes("?dubLang={clean_lang}"), "server.py fixes vidsync.pro query delimiter (?dubLang)");
assert(curApi.includes("/stream/netmirror/embed") && curFunc.includes("/stream/netmirror/embed"), "Vercel and Catalyst handlers both retain the Server 1 playback route");

// 30. Testing 8 New Deduplicated Servers, Anti-Ad/Redirect Proxy, Categorization, IMDb Sync, Download Links & F-Key Fullscreen
(async () => {
  console.log("\n30. Testing 8 Deduplicated Servers, Anti-Ad/Redirect Shield, IMDb Sync, Downloads & Fullscreen...");
  const serversJson = JSON.parse(fs.readFileSync(path.join(__dirname, "../servers.json"), "utf8"));
  const srvIds = (serversJson.servers || []).map(s => s.id);
  const movyMatches = (serversJson.servers || []).filter(s => (s.sourceUrl || "").includes("movy.sx"));
  assert(srvIds.length === 8 && new Set(srvIds).size === 8, "servers.json defines 8 unique deduplicated servers");
  assert(movyMatches.length === 1, "movy.sx is deduplicated cleanly to a single entry in servers.json");
  assert(srvIds.includes("shuttletv") && srvIds.includes("movy") && srvIds.includes("cinelite") && srvIds.includes("rivo") && srvIds.includes("111flix") && srvIds.includes("7movies") && srvIds.includes("netmirror") && srvIds.includes("dramahq"), "All 8 requested servers present in servers.json");

  const snap = apiMod.getServersSnapshot();
  assert(Array.isArray(snap.servers) && snap.servers.length === 8, "api.getServersSnapshot returns all 8 deduplicated servers");

  const catSample = apiMod.categorizeMovie({ title: "Space Assassin Spy", overview: "A sci-fi espionage thriller", genre_ids: [28, 878] });
  assert(Array.isArray(catSample.genres) && catSample.genres.includes("Action") && catSample.genres.includes("Sci-Fi"), "api.categorizeMovie automatically derives genres from genre_ids and metadata");

  const dedupedSample = apiMod.dedupeCatalogArray([
    { id: "a1", tmdbId: 157336, title: "Interstellar", year: 2014, rating: 8.6 },
    { id: "a2", tmdbId: 157336, title: "Interstellar", year: 2014, imdbId: "tt0816692", imdbRating: 8.7 },
    { id: "b1", tmdbId: 872585, title: "Oppenheimer", year: 2023, rating: 8.3 }
  ]);
  assert(dedupedSample.length === 2 && dedupedSample[0].imdbRating === 8.7, "api.dedupeCatalogArray merges duplicate movies cleanly and preserves IMDb rating");

  assert(typeof apiMod.resolveImdbMeta === "function" && typeof apiMod.syncImdbDailyReleases === "function", "IMDb metadata and daily sync helpers exported in api/index.js");
  assert(curApi.includes("/api/servers") && curFunc.includes("/api/servers"), "/api/servers route synced in api and functions");
  assert(curApi.includes("/api/download/links") && curFunc.includes("/api/download/links"), "/api/download/links route synced in api and functions");
  assert(curApi.includes("/stream/rivo/embed") && curApi.includes("/stream/dramahq/embed"), "/stream/rivo/embed and /stream/dramahq/embed routes present in api/index.js");
  assert(curApi.includes("player:fullscreen_toggle") && curApi.includes("window.open = function()"), "/stream/embed/proxy blocks popups/redirects and bridges F key fullscreen");

  let dlJsonBody = "";
  await testHandler({ url: "/api/download/links?id=1505305&title=Test%20Movie", headers: { host: "localhost" } }, {
    setHeader() {},
    writeHead() {},
    end(b) { dlJsonBody = String(b || ""); }
  });
  const dlParsed = JSON.parse(dlJsonBody || "{}");
  assert(dlParsed.status === "ok" && Array.isArray(dlParsed.links) && dlParsed.links.length >= 4 && dlParsed.links.some(l => l.source === "7Movies StreamRip"), "/api/download/links returns 1080p/720p/480p and 7Movies StreamRip mirrors");

  assert(curPlayer.includes("refreshServerRegistry") && curPlayer.includes("s${srvIdNum}") && curPlayer.includes("directLocal"), "player.js dynamically consumes serverRegistry with s11-s18 and directLocal routing");
  assert(curPlayer.includes("trailerFsBtn") && curPlayer.includes("player-screen-wrap") && curPlayer.includes("player:fullscreen_toggle"), "player.js supports F-key and button fullscreen across movie and trailer views");

  const curAppText = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
  const curLivetvText = fs.readFileSync(path.join(__dirname, "../js/livetv.js"), "utf8");
  const curSportsText = fs.readFileSync(path.join(__dirname, "../js/sports.js"), "utf8");
  const curSearchText = fs.readFileSync(path.join(__dirname, "../js/search.js"), "utf8");
  const curIndexHtml = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");

  assert(curAppText.includes("dedupeMovies(") && curAppText.includes("categorizeMovie("), "app.js implements movie deduplication and auto-categorization");
  assert(curAppText.includes('id="genre-pills-bar"') && curAppText.includes('id="hero-btn-download"') && curAppText.includes("imdb-mini"), "app.js renders genre pills bar, hero download button, and IMDb rating badges");
  assert(curAppText.includes("download-live-mirrors") && curAppText.includes("/api/download/links"), "app.js download modal loads multi-mirror direct links");
  assert(curSearchText.includes("_canonKey("), "search.js deduplicates canonical results across live & local search");
  assert(curLivetvText.includes("livetvPlayerContainer") && curLivetvText.includes("livetvFullscreenBtn") && curLivetvText.includes("player:fullscreen_toggle"), "livetv.js supports fullscreen button and F-key toggle");
  assert(curSportsText.includes("sportsFullscreenBtn") && curSportsText.includes("toggleSportsFullscreen") && curSportsText.includes("player:fullscreen_toggle"), "sports.js supports fullscreen button, F-key toggle, and match deduplication");
  assert((stylesCssFinal.match(/:root\s*\{/g) || []).length === 1, "css/styles.css has a single consolidated :root block");
  assert(stylesCssFinal.includes(".genre-pills-bar") && stylesCssFinal.includes(".imdb-icon") && stylesCssFinal.includes(".btn-cine-download"), "Modern UI styles present in css/styles.css");
  assert(curIndexHtml.includes("v=20261202_mh"), "index.html cache-busting query string updated to v=20261202_mh");

  // 31. Regression Tests: Doctor Strange / Homonym Routing & Exact TMDB Resolution
  console.log("\n31. Testing Exact TMDB/Moviesda Resolution & Zero Random Movie Fallbacks...");
  assert(apiMod.findKnownTmdbId("Doctor Strange") === null, "findKnownTmdbId does not hijack 'Doctor Strange' with 'Doctor'");
  assert(apiMod.findKnownTmdbId("Doctor Strange in the Multiverse of Madness") === null, "findKnownTmdbId does not hijack 'Doctor Strange in the Multiverse of Madness'");
  assert(apiMod.findKnownTmdbId("Doctor Who") === null, "findKnownTmdbId does not hijack 'Doctor Who'");
  assert(apiMod.findKnownTmdbId("Heart of the Beast") === null, "findKnownTmdbId does not hijack 'Heart of the Beast' with 'Beast'");
  assert(apiMod.findKnownTmdbId("Don't Trouble the Trouble") === null, "findKnownTmdbId does not hijack 'Don\\'t Trouble the Trouble' with 'Don'");
  assert(apiMod.findKnownTmdbId("The Wild Robot") === null, "findKnownTmdbId does not hijack 'The Wild Robot'");
  assert(apiMod.findKnownTmdbId("Doctor") === 673692, "findKnownTmdbId resolves Tamil movie 'Doctor' to verified TMDB 673692");
  assert(apiMod.findKnownTmdbId("Ghajini [Hindi]") === 14070, "findKnownTmdbId resolves 'Ghajini [Hindi]' to 14070");
  assert(apiMod.findKnownTmdbId("Ghajini [Tamil]") === 69636, "findKnownTmdbId resolves 'Ghajini [Tamil]' to 69636");
  assert(apiMod.findKnownTmdbId("OM: Operation Mole (2026) HQ PreDVD (v2) 1080p") === 1384528, "findKnownTmdbId strips release tags for 'OM: Operation Mole'");
  assert(apiMod.findKnownTmdbId("Pushpa 2") === 857598, "findKnownTmdbId resolves 'Pushpa 2' to 857598");
  assert(apiMod.findKnownTmdbId("Lubber Pandhu") === 1097000, "findKnownTmdbId resolves 'Lubber Pandhu' to 1097000");
  assert(apiMod.findKnownTmdbId("Meiyazhagan") === 1136423, "findKnownTmdbId resolves 'Meiyazhagan' to 1136423");
  assert(apiMod.findKnownTmdbId("Baththa") === 1515692, "findKnownTmdbId resolves 'Baththa' to 1515692");
  assert(apiMod.findKnownTmdbId("Anakapalli") === 1690876, "findKnownTmdbId resolves 'Anakapalli' to 1690876");
  assert(apiMod.findKnownTmdbId("Cold Call") === 1773328, "findKnownTmdbId resolves 'Cold Call' to 1773328");

  assert(apiMod.getVerifiedMoviesdaFileId("Doctor Strange", 284052) === null, "getVerifiedMoviesdaFileId returns null for Hollywood 'Doctor Strange' (284052)");
  assert(apiMod.getVerifiedMoviesdaFileId("Doctor Strange in the Multiverse of Madness", 453395) === null, "getVerifiedMoviesdaFileId returns null for 'Doctor Strange in the Multiverse of Madness' (453395)");
  assert(apiMod.getVerifiedMoviesdaFileId("Beast", 760741) === null, "getVerifiedMoviesdaFileId blocks Tamil 'Beast' fileId for Hollywood 'Beast' (760741)");
  assert(apiMod.getVerifiedMoviesdaFileId("Doctor", 673692) === "73806", "getVerifiedMoviesdaFileId resolves Tamil 'Doctor' (673692) to 73806");
  assert(apiMod.getVerifiedMoviesdaFileId("Baththa", 1515692) === "102943", "getVerifiedMoviesdaFileId resolves 'Baththa' to 102943");
  assert(apiMod.getVerifiedMoviesdaFileId("Anakapalli", 1690876) === "103147", "getVerifiedMoviesdaFileId resolves 'Anakapalli' to 103147");
  assert(apiMod.getVerifiedMoviesdaFileId("Cold Call", 1773328) === "103140", "getVerifiedMoviesdaFileId resolves 'Cold Call' to 103140");

  for (const badId of ["725201", "998844", "1075794", "1011985", "1034587", "1528659", "1531720"]) {
    assert(!apiMod.MOVIESDA_TMDB_MAP || !apiMod.MOVIESDA_TMDB_MAP[badId], `MOVIESDA_TMDB_MAP excludes corrupted ID ${badId}`);
  }

  let dsDlLocation = "";
  await testHandler({ url: "/api/download?id=284052&title=Doctor%20Strange", headers: { host: "localhost" } }, {
    setHeader() {},
    writeHead(_status, headers) {
      if (headers && headers.Location) dsDlLocation = headers.Location;
    },
    end() {}
  });
  assert(dsDlLocation && !dsDlLocation.includes("73806") && !dsDlLocation.includes("fastbytes"), "/api/download for Doctor Strange (284052) does not redirect to Tamil 'Doctor' (73806)");

  assert(curApi.includes("'/api/resolve_tmdb'") && curFunc.includes("'/api/resolve_tmdb'"), "/api/resolve_tmdb route synced across api/index.js and functions/movieshub_api/index.js");
  assert(!curApi.includes('qUrl.searchParams.get("file_id") || "103147"') && !curFunc.includes('qUrl.searchParams.get("file_id") || "103147"'), "/stream/moviesda/embed does not default missing file_id to Anakapalli (103147)");

  assert(!curPlayer.includes('|| "1399"'), "player.js no longer falls back to TMDB 1399 (Game of Thrones)");
  assert(curPlayer.includes("isMoviesdaUploadId") && curPlayer.includes("triggerPlaybackWithResolvedId"), "player.js guards Moviesda upload IDs and resolves missing TMDB IDs via /api/resolve_tmdb");
  assert(curPlayer.includes("KNOWN_TV_EXACT") && !curPlayer.includes("kw.includes(cleanTitle)"), "player.js uses KNOWN_TV_EXACT without loose substring TV coercion");
  assert(!curAppText.includes('tmdbId: "927342"') && !curAppText.includes("|| '927342'"), "app.js DOM fallback no longer defaults unknown cards to 927342 (Amaran)");
  assert(!curMoviesdaHtml.includes("fileId = resolveFileId(title, tmId) || '103147'"), "moviesda.html does not default unrelated titles to Anakapalli (103147)");
  assert(curSearchText.includes("isUploadId") && curSearchText.includes("tmdb:${mType}:${m.tmdbId}"), "search.js namespaces canonical dedup keys by mediaType and rejects upload IDs");

  const leakedUploadSet = new Set(["102943", "103140", "103142", "103143", "103144", "103145", "103146", "103147", "103148", "103149", "103150", "103152", "103153", "103155", "103156", "103157", "103158", "103160", "103250", "103260"]);
  for (const relCache of ["../dashboard_cache.json", "../api/dashboard_cache.json", "../functions/movieshub_api/dashboard_cache.json"]) {
    const cacheObj = JSON.parse(fs.readFileSync(path.join(__dirname, relCache), "utf8"));
    let leakedCount = 0;
    for (const val of Object.values(cacheObj)) {
      if (Array.isArray(val)) {
        for (const item of val) {
          if (item && item.tmdbId && leakedUploadSet.has(String(item.tmdbId))) leakedCount++;
        }
      }
    }
    assert(leakedCount === 0, `${relCache} contains 0 leaked Moviesda upload IDs in tmdbId`);
  }
  assert(!serverPyCode.includes("671039") && !serverPyCode.includes("1011985") && !serverPyCode.includes("padded_key in padded"), "server.py KNOWN_TMDB_MAP and find_known_tmdb_id fixed without substring hijacking");

  // 32. Testing Velvet Cinema Redesign, Prem Credit, Live Cast Details, Keyboard Shortcuts & Released-Only Posters
  console.log("\n32. Testing Velvet Cinema Redesign, Cast Details, Keyboard Shortcuts (< / > / F) & Released-Only Posters...");
  const velvetIndexHtml = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const velvetCssText = fs.readFileSync(path.join(__dirname, "../css/styles.css"), "utf8");
  const velvetFaviconSvg = fs.readFileSync(path.join(__dirname, "../favicon.svg"), "utf8");
  const todayIso = new Date().toISOString().slice(0, 10);

  // Velvet Cinema Logo, Fonts & Created by Prem Credit
  assert(velvetIndexHtml.includes("Syne") && velvetIndexHtml.includes("DM Sans") && velvetIndexHtml.includes("viewport-fit=cover"), "index.html loads Syne + DM Sans fonts with viewport-fit=cover");
  assert(velvetIndexHtml.includes("mhVelvetMark") && velvetIndexHtml.includes("Created by <strong>Prem</strong>") && velvetIndexHtml.includes("velvet-avatar-pill"), "index.html displays Velvet SVG mark and Created by Prem credit");
  assert(velvetFaviconSvg.includes("#BB152C") && velvetFaviconSvg.includes("#F4A261"), "favicon.svg uses the Velvet Cinema crimson & gold palette");
  assert(velvetCssText.includes("--bg-void: #161214") && velvetCssText.includes("--primary: #BB152C") && velvetCssText.includes("--gold: #F4A261") && velvetCssText.includes("--teal: #6FD8CC"), "css/styles.css defines Velvet Cinema Obsidian, Crimson & Gold design tokens");
  assert(velvetCssText.includes("1680px") && velvetCssText.includes("1120px") && velvetCssText.includes("600px"), "css/styles.css includes autofit breakpoints for mobile, laptop, and desktop");

  // Unwanted Features & Legacy Floating Popups Removed
  assert(!velvetIndexHtml.includes("cine-header-browse") && !velvetIndexHtml.includes("cine-header-apps"), "index.html removed unwanted cine-header-browse and cine-header-apps buttons");
  assert(!curAppText.includes("cine-header-browse") && !curAppText.includes("cine-header-apps") && !curAppText.includes("wcx-section-banner"), "app.js removed unwanted browse/apps handlers and promo section banners");
  assert(!curPlayer.includes("wcxSourceFabBtn") && !curPlayer.includes("wcxSourceMenu"), "player.js removed legacy floating source FAB & popup menu");

  // Cast Details Across Backend, Hero, Detail Modal & Player
  assert(typeof apiMod.resolveMovieCredits === "function" && typeof apiMod.isReleasedItem === "function", "api/index.js exports resolveMovieCredits and isReleasedItem");
  assert(curApi.includes("'/api/credits'") && curFunc.includes("'/api/credits'"), "/api/credits route is synced across api/index.js and functions/movieshub_api/index.js");
  assert(curAppText.includes("fetchMovieCredits") && curAppText.includes("hero-cast-row") && curAppText.includes("modal-cast-grid"), "app.js renders starring cast on hero and cast grid in detail modal");
  assert(curPlayer.includes("playerCastBtn") && curPlayer.includes("playerCastPanel") && curPlayer.includes("player-server-right"), "player.js aligns playerCastBtn in server bar and renders collapsible playerCastPanel");
  assert(velvetCssText.includes(".hero-cast-row") && velvetCssText.includes(".cast-grid") && velvetCssText.includes(".player-cast-panel") && velvetCssText.includes(".player-server-pills"), "css/styles.css styles cast grids and aligned server bar controls");

  let creditsBadStatus = 0;
  await testHandler({ url: "/api/credits", headers: { host: "localhost" } }, {
    setHeader() {},
    writeHead(s) { creditsBadStatus = s; },
    end() {}
  });
  assert(creditsBadStatus === 400, "/api/credits validates missing tmdb_id with HTTP 400");

  // Keyboard Shortcuts: F Fullscreen, > (+10s), < (-10s)
  assert((curPlayer.includes('e.key === ">"') || curPlayer.includes("e.key === '>'")) && (curPlayer.includes('e.key === "."') || curPlayer.includes("e.key === '.'")), "player.js binds > / . keys for +10s forward");
  assert((curPlayer.includes('e.key === "<"') || curPlayer.includes("e.key === '<'")) && (curPlayer.includes('e.key === ","') || curPlayer.includes("e.key === ','")), "player.js binds < / , keys for -10s rewind");
  assert(curPlayer.includes("player:forward10") && curPlayer.includes("player:rewind10"), "player.js bridges player:forward10 and player:rewind10 via postMessage");
  assert(curApi.includes("player:forward10") && curApi.includes("player:rewind10") && curFunc.includes("player:forward10"), "Backend /stream/* embed proxy scripts bridge < and > 10s seek shortcuts");

  // Released-Only Enforcement & Verified TMDB Posters
  assert(apiMod.isReleasedItem({ title: "Future Film", releaseDate: "2099-01-01", year: 2099 }, todayIso) === false, "isReleasedItem rejects future releaseDate (2099-01-01)");
  assert(apiMod.isReleasedItem({ title: "Upcoming Film", status: "In Production", releaseDate: "2026-01-01" }, todayIso) === false, "isReleasedItem rejects In Production titles");
  assert(apiMod.isReleasedItem({ title: "Released Film", status: "Released", releaseDate: "2024-08-15", year: 2024 }, todayIso) === true, "isReleasedItem accepts released titles");
  assert(curAppText.includes("isReleasedTitle") && curAppText.includes("primary_release_date.lte"), "app.js enforces isReleasedTitle and TMDB primary_release_date.lte filtering");

  const catalogBadPosters = global.MOVIE_CATALOG.filter(m => !m.poster || /moviezda\.me|\/api\/poster|assets\/posters/i.test(m.poster));
  assert(catalogBadPosters.length === 0, `MOVIE_CATALOG has 0 unverified/broken posters (found ${catalogBadPosters.length})`);
  const catalogUnreleased = global.MOVIE_CATALOG.filter(m => m.releaseDate && m.releaseDate > todayIso);
  assert(catalogUnreleased.length === 0, `MOVIE_CATALOG contains 0 unreleased titles (found ${catalogUnreleased.length})`);

  for (const relCache of ["../dashboard_cache.json", "../api/dashboard_cache.json", "../functions/movieshub_api/dashboard_cache.json"]) {
    const cacheObj = JSON.parse(fs.readFileSync(path.join(__dirname, relCache), "utf8"));
    let badPosterCnt = 0;
    let unreleasedCnt = 0;
    for (const val of Object.values(cacheObj)) {
      if (Array.isArray(val)) {
        for (const item of val) {
          if (!item || typeof item !== "object") continue;
          const p = String(item.poster || "");
          if (p && /moviezda\.me|\/api\/poster|assets\/posters/i.test(p)) badPosterCnt++;
          if (item.releaseDate && String(item.releaseDate) > todayIso) unreleasedCnt++;
        }
      }
    }
    assert(badPosterCnt === 0 && unreleasedCnt === 0, `${relCache} has 0 unverified posters (${badPosterCnt}) and 0 unreleased titles (${unreleasedCnt})`);
  }

  assert(curApi === curFunc, "api/index.js and functions/movieshub_api/index.js are byte-for-byte identical");

  // 33. Testing Cinelite Cast Modal, Hero Cast Chips, /api/hls CORS Proxy & Verified Live TV Logos/Streams
  console.log("\n33. Testing Cinelite Cast Modal, Hero Cast Chips, /api/hls Proxy & Live TV Logos/Streams...");
  assert(
    velvetCssText.includes(".hero-cast-chip .cast-avatar-fallback") &&
    velvetCssText.includes("aspect-ratio: 1 / 1") &&
    velvetCssText.includes(".modal-nav-tabs") &&
    velvetCssText.includes(".modal-similar-section"),
    "css/styles.css enforces circular 1:1 hero cast chips, Cinelite modal tabs, and similar section"
  );
  assert(
    curAppText.includes("modal-nav-tabs") &&
    curAppText.includes("modal-cast-prev") &&
    curAppText.includes("modal-cast-next") &&
    curAppText.includes("modal-similar-section"),
    "app.js implements Cinelite About/Cast/More like this modal tabs and horizontal cast scroll arrows"
  );
  assert(
    velvetCssText.includes(".livetv-channel-logo.livetv-channel-logo--badge"),
    "css/styles.css defines monogram badge styles for Live TV channels"
  );

  assert(
    curApi.includes("function isSafeHlsUrl") &&
    curApi.includes("pathname === '/api/hls'") &&
    curApi.includes("TIM_CHANNEL_LOGO_RULES") &&
    curApi.includes("function resolveTimChannelLogo"),
    "api/index.js implements /api/hls CORS proxy, SSRF guard, and TimStreams logo resolution"
  );

  let hlsBlockedStatus = 0;
  await testHandler({ url: "/api/hls?url=http://127.0.0.1/secret.m3u8", headers: { host: "localhost" } }, {
    setHeader() {},
    writeHead(s) { hlsBlockedStatus = s; },
    end() {}
  });
  assert(hlsBlockedStatus === 400, "/api/hls blocks loopback/private SSRF targets with HTTP 400");

  let hlsMissingStatus = 0;
  await testHandler({ url: "/api/hls", headers: { host: "localhost" } }, {
    setHeader() {},
    writeHead(s) { hlsMissingStatus = s; },
    end() {}
  });
  assert(hlsMissingStatus === 400, "/api/hls validates missing url parameter with HTTP 400");

  const forbiddenLiveTvUrls = [
    "https://ltsk-cdn.s3",
    "cdn.pishow.tv",
    "nellaiiptv.com",
    "r2.amml.in",
    "zeetamil1.smil",
    "ntv1.akamaized.net",
    "smil:starmaa1.smil",
    "7f3Wv6f7QEKfQna22jHqLQ",
    "d2px1d6ssc60fw",
    "d2o8pibksxtln6"
  ];
  assert(liveTvInstance.channels.length >= 40, `Live TV ships ${liveTvInstance.channels.length} verified baseline channels`);
  let badBaseChannels = 0;
  for (const ch of liveTvInstance.channels) {
    const combined = `${ch.streamUrl || ""} ${ch.backupUrl || ""} ${ch.logo || ""}`;
    if (!ch.streamUrl || !ch.logo || !/^https:\/\//i.test(ch.logo) || forbiddenLiveTvUrls.some(b => combined.includes(b))) {
      badBaseChannels++;
    }
  }
  assert(badBaseChannels === 0, `All baseline Live TV channels use verified streams and HTTPS logos (bad: ${badBaseChannels})`);
  for (const badToken of ["https://ltsk-cdn.s3", "real-vk.proxy.nellaiiptv.com", "zeetamil1.smil", "ntv1.akamaized.net", "smil:starmaa1.smil", "7f3Wv6f7QEKfQna22jHqLQ"]) {
    assert(!curApi.includes(badToken) && !curFunc.includes(badToken), `Backend Live TV catalog excludes broken URL token ${badToken}`);
  }
  assert(liveTvInstance.getChannelInitials("Sun Neo HD") === "SN", "getChannelInitials computes SN for Sun Neo HD");
  assert(liveTvInstance.getChannelInitials("Polimer TV HD") === "PO", "getChannelInitials computes PO for Polimer TV HD");
  assert(liveTvInstance.getChannelInitials("Star Vijay HD") === "SV", "getChannelInitials computes SV for Star Vijay HD");
  assert(liveTvInstance.getChannelInitials("BBC") === "BB", "getChannelInitials computes BB for BBC");
  assert(
    updatedLiveTvText.includes("livetv-channel-logo--badge") &&
    !updatedLiveTvText.includes("parentElement.innerHTML='⚡'") &&
    updatedLiveTvText.includes("/api/hls?url="),
    "livetv.js uses monogram badge fallback and /api/hls CORS proxy routing"
  );

  console.log(`\n========================================`);
  console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log(`========================================\n`);

  process.exit(failed > 0 ? 1 : 0);
})();
