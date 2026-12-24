
const KNOWN_VERIFIED_POSTERS = {
  "om operation mole": { poster: "https://image.tmdb.org/t/p/w500/vFnFLqXjf7RQfkNxrrys43BZKxJ.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/gJqVeWZF537IUfjHlA7apBAJBBR.jpg", tmdbId: 1384528 },
  "om: operation mole": { poster: "https://image.tmdb.org/t/p/w500/vFnFLqXjf7RQfkNxrrys43BZKxJ.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/gJqVeWZF537IUfjHlA7apBAJBBR.jpg", tmdbId: 1384528 },
  "operation mole": { poster: "https://image.tmdb.org/t/p/w500/vFnFLqXjf7RQfkNxrrys43BZKxJ.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/gJqVeWZF537IUfjHlA7apBAJBBR.jpg", tmdbId: 1384528 },
  "john doe": { poster: "https://image.tmdb.org/t/p/w500/nt7ErINVZAJ3PIprfSYJJshaFJc.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/nt7ErINVZAJ3PIprfSYJJshaFJc.jpg", tmdbId: 1655020 },
  "aakhri sawal": { poster: "https://image.tmdb.org/t/p/w500/9CXBZH6sRJpFTMSaY3wj1jx98F4.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/akZ9jTTzvBOx3CeTVCo9WyhxL5q.jpg", tmdbId: 1600771 },
  "aazam": { poster: "https://image.tmdb.org/t/p/w500/9IdjgWe7XzSHflYWfIVTiZyDDYT.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/3Nqk8XuPe5PHYHWkD33BR0Aszus.jpg", tmdbId: 1038487 },
  "lakshmikanthan kolai vazhakku": { poster: "https://image.tmdb.org/t/p/w500/pGS1KRODHNYzR35slcgJp9NzMiP.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/zOwMpeSzfAQCxfhm2Me8cN1eBib.jpg", tmdbId: 1620357 },
  "tula pahta": { poster: "https://image.tmdb.org/t/p/w500/aR2nyTzFcKmWQ3JzlMeI5coz336.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/4bCNNgmeleTmhDGhjaQa1M2CBND.jpg", tmdbId: 1729796 },
  "anbil avan": { poster: "https://image.tmdb.org/t/p/w500/4sMOtNG5oMNfBOc3WwWYzEJ3tnw.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/uHSlzN0WbaNMgmmgkpQlod9hWje.jpg", tmdbId: 1431738 },
  "drones": { poster: "https://image.tmdb.org/t/p/w500/k14luImbnzAhFZzqFKgvVrnOF4D.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/7bIrEDdkZCMjLf2pz9YS8t8r2D2.jpg", tmdbId: 1728763 },
  "haiku": { poster: "https://image.tmdb.org/t/p/w500/7kdhwEauV07gbHXdlBtVp6AhqZk.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/40bzHa8LA48yUbXeh6TACnUcOu3.jpg", tmdbId: 1593350 },
  "418": { poster: "https://image.tmdb.org/t/p/w500/oaZFZQtqQFQOdSoaZanDeNQZc25.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/nJjd0EHP5VPWTdGsere75SaSY4j.jpg", tmdbId: 1606527 },
  "saayavanam": { poster: "https://image.tmdb.org/t/p/w500/tSuqCq3YYLS8VOdiU9ikKOBs5Tz.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/anz69m07H9b2zG5Hw5OSQ71dwxJ.jpg", tmdbId: 1310458 },
  "crazy kalyanam": { poster: "https://image.tmdb.org/t/p/w500/2PkDjtB12KHFE4tj7P1oVMHrCbO.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/4E7AhaPeYQbJQtumREm9IDo16bm.jpg", tmdbId: 1610188 },
  "cult": { poster: "https://image.tmdb.org/t/p/w500/8jPyjKZE2Bnm3esvDmWZyGA8mkr.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/uekvmfoHfefO1w1HDacdo8hvy8x.jpg", tmdbId: 1637705 },
  "kiku chiranjeevi": { poster: "https://image.tmdb.org/t/p/w500/uAlTYjwLAX9VCP8mSbKDiKzkqcS.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/gKq0JtdFQy1vp3A6nb0Tx264wYH.jpg", tmdbId: 1748499 },
  "premada oorali": { poster: "https://image.tmdb.org/t/p/w500/wJsUmiwuZ9eKnOiYLAVk8THFk7i.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/r22LSVD46wOY3rkavnM4gWc3sz2.jpg", tmdbId: 1735270 },
  "maaya oviyan": { poster: "https://image.tmdb.org/t/p/w500/LDWB8Fi60jcKKenbYI1BKccvKb.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/d3XwTdOmPFcgzYZiCuvwdfLhpI6.jpg", tmdbId: 1827056 },
  "sandakari": { poster: "https://image.tmdb.org/t/p/w500/uAxbv8F1m0J2sYUihklnRQpqge1.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/zHdeIe0REV8FdAalSR75HtWLDql.jpg", tmdbId: 1627516 },
  "pushpaka vimanam": { poster: "https://image.tmdb.org/t/p/w500/jd5vrm1WnNJ1ifTqajKGEJexzzI.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/i5rbYSbN7kvhOnr0u2pxOHusMrv.jpg", tmdbId: 878470 },
  "gandhi talks": { poster: "https://image.tmdb.org/t/p/w500/p4iQT3s97T3gQOLhTj0UplzYMOj.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/4Cqad6ZpWJRhBumGE1QwHs9pVuB.jpg", tmdbId: 786567 },
  "ramayana": { poster: "https://image.tmdb.org/t/p/w500/vBQ7wks68OhJKlb3RnXSl2yXBXK.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/prbMZ3DPf8taS6JYQd6igPnm2mA.jpg", tmdbId: 656908 },
  "yezhu kadal yezhu malai": { poster: "https://image.tmdb.org/t/p/w500/wdWQA1IVCYiTTEZMSnWl1tzhBd3.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/iipz8h0FT6pKI29A6DfRunYuLok.jpg", tmdbId: 954445 },
  "meesaya murukku 2": { poster: "https://image.tmdb.org/t/p/w500/r86ozGJdc85H0rWLnqhEBOqajsq.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/8iG6naruSFn4CuSWB01F0JuImCc.jpg", tmdbId: 1538457 },
  "im game": { poster: "https://image.tmdb.org/t/p/w500/pHek88ShMFFkueZ6GsrfsN0sc2L.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/qBq5WnciKVDc9gaVyP7pKKNeveY.jpg", tmdbId: 1250502 },
  "the grandmaster": { poster: "https://image.tmdb.org/t/p/w500/nNIs1H0l9R806SDjctrqrfa7a9w.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/7jkY32fe9P7uzYTzw73blp7eg01.jpg", tmdbId: 1735058 },
  "nooru kodi vaanavil": { poster: "https://image.tmdb.org/t/p/w500/gSJodOp12s5qFU3pO9Cz1sjQSYZ.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/oiFiQY14r8mcqCfNmnaPLBzdbnJ.jpg", tmdbId: 926867 },
  "7 star boys": { poster: "https://image.tmdb.org/t/p/w500/8Zgs2vSzItEXpBtrpmyxB5M4YUJ.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/pF33Py5zpWnCjp4ahmhgsofpLhZ.jpg", tmdbId: 1819399 },
  "angelina": { poster: "https://image.tmdb.org/t/p/w500/eEluGkC5pWjIzBxriZFSA5VYYWn.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/eEluGkC5pWjIzBxriZFSA5VYYWn.jpg", tmdbId: 602437 },
  "all pass": { poster: "https://image.tmdb.org/t/p/w500/sQiLftJQCZPjZuzpn8Xzb5I6tlW.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/tKRDOQrGawdeVws7GT3kiJDsl63.jpg", tmdbId: 1786905 },
  "cold call": { poster: "https://image.tmdb.org/t/p/w500/nARglbGFgqIwxxlsIZUrJCQI4lp.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/3jl6rEDFk45qCw2gxNiqeo0rZwM.jpg", tmdbId: 1773328 },
  "anakapalli": { poster: "https://image.tmdb.org/t/p/w500/gwyOrA2t78PT5xrayNRvqZisTpZ.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/tQEWJC6Mnjlltjwgpv8s0BgPOdF.jpg", tmdbId: 1690876 },
  "angamaly diaries": { poster: "https://image.tmdb.org/t/p/w500/fwxgQakS3vUQIzgJMphQWHxAqr2.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/f789yQcfWfBYTkVzo0ZGTodT40T.jpg", tmdbId: 442000 },
  "garividi lakshmi": { poster: "https://image.tmdb.org/t/p/w500/qhZ01fVnKZ39zSboOgHWZ648wxa.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/lqE6OluU5yliQRH6bnEsXZT94O7.jpg", tmdbId: 1555847 },
  "happy journey": { poster: "https://image.tmdb.org/t/p/w500/hN2I3bWNDorwrBaYzr4ocNFVDJP.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/z5LNU5zbxDDTlhEzhubUXPXgio.jpg", tmdbId: 1772904 },
  "mayookha": { poster: "https://image.tmdb.org/t/p/w500/7DPJPa3IX8jgthqK8sSnENrVzhA.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/qg1rZSV4aIkAlNchhyYIlPsxjtU.jpg", tmdbId: 1620668 },
  "anomie": { poster: "https://image.tmdb.org/t/p/w500/j0ZLUMdBimCAkblfcaBlrGzzYoq.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/pztQG3jKVQEgf8JZAVKLt885EyG.jpg", tmdbId: 1309121 },
  "sathyavan savithiri": { poster: "https://image.tmdb.org/t/p/w500/6CTZmOW9YrHxxaYjK56rB8DvefR.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/4bNoP82L9EX7aM78tJYj9T6PPoC.jpg", tmdbId: 1540824 },
  "dilwali diwali": { poster: "https://image.tmdb.org/t/p/w500/cV31QO65DA6mk4Hd6S7QncVq85T.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/jjq0mxPwmyYVGgpIze98WLRoODI.jpg", tmdbId: 1810711 },
  "kauriburir the cursed temple": { poster: "https://image.tmdb.org/t/p/w500/7KTHqELZMK3Vl1uD607UFBdSEV4.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/aNssC8DYVDAta9o6n5OtowepKTe.jpg", tmdbId: 341165 },
  "notebook 90s kadhal flashback": { poster: "https://image.tmdb.org/t/p/w500/a7c1LwcYrRMPe5MF6JY1jP6PC5J.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/o7PjdakHY2bmsUhzzfkZiWXo6zQ.jpg", tmdbId: 339004 },
  "heart beat": { poster: "https://image.tmdb.org/t/p/w500/aHEr565AkKrwC7Q18u3OEjGavyj.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/t0btQjhAnL0z6I4QYB5KEPyl5Gb.jpg", tmdbId: 248064 },
  "bigg boss": { poster: "https://image.tmdb.org/t/p/w500/ev0pJtwCG0oeaQHSO2VToMEPyne.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/1Oh6jcDYkjtndtgWw58Afh3qyEt.jpg", tmdbId: 130780 },
  "aot": { poster: "https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg", tmdbId: 1429 },
  "attack on titan": { poster: "https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg", tmdbId: 1429 },
  "scene": { poster: "https://image.tmdb.org/t/p/w500/kfc4w3OX8QsFm8f9MPUdmGheNl3.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/zYiUafcGC7JqK01GYbkimBYNaUR.jpg", tmdbId: 1402181 },
  "house of the dragon": { poster: "https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg", tmdbId: 94997 },
  "house of dragon": { poster: "https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg", tmdbId: 94997 },
  "avengers doomsday": { poster: "https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/tXNt66khUBZcusc22INKCeGRr4l.jpg", tmdbId: 1003596 },
  "avengers: doomsday": { poster: "https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/tXNt66khUBZcusc22INKCeGRr4l.jpg", tmdbId: 1003596 },
  "dune part three": { poster: "https://image.tmdb.org/t/p/w500/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/Ab0xvjvnZIbqKUItfX08jf1qH17.jpg", tmdbId: 1170608 },
  "dune: part three": { poster: "https://image.tmdb.org/t/p/w500/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/Ab0xvjvnZIbqKUItfX08jf1qH17.jpg", tmdbId: 1170608 },
  "jailer 2": { poster: "https://image.tmdb.org/t/p/w500/n5P9sL1bL7t9N3Z4J0l0bU6zS0j.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/96p762z17h63c0dU5Q12vX0kH0M.jpg", tmdbId: 1234139 },
  "mookuthi amman 2": { poster: "https://image.tmdb.org/t/p/w500/m1y2W6d8S4B6q9j5b7e5D8eL1J8.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/n0p1E9h4L3t5T5J5c4g7y0a2P9k.jpg", tmdbId: 1327835 },
  "madha gaja raja": { poster: "https://image.tmdb.org/t/p/w500/y4w7dH4eJ3k9Q4y4W4w6J4v8K1N.jpg", backdrop: "https://image.tmdb.org/t/p/w1280/t1e6K7q2n3L8v3R8f7p4b8R2Q0P.jpg", tmdbId: 280951 }
};

/**
 * Movieshub Main Application Controller
 * Created by Prem
 */

class MovieshubApp {
  constructor() {
    this.creditsCache = new Map();
    this.catalog = [...MOVIE_CATALOG].filter(m => this.isReleasedTitle(m));
    this.movieMap = new Map();
    this.catalog.forEach(m => this.registerMovie(m));
    this.activeLanguage = "all"; // 'all', 'tamil', 'english', 'hindi', 'telugu', 'malayalam'
    this.activeGenre = "All";
    this.activeView = "home"; // 'home', 'tamil', 'english', 'hindi', 'mylist'
    this.searchQuery = "";
    
    // Device-Based Local Storage with Isolation
    this.refreshStorageKeys();
    this.myList = this.loadMyList();
    this.continueWatching = this.loadContinueWatching();

    this.loadedLanguages = new Set(["all"]);

    this.searchEngine = new MovieshubSearchEngine(this.catalog);
    this.player = new MovieshubPlayer();
    this.liveTv = new MovieshubLiveTV();
    this.sports = new MovieshubSports();

    this.heroCarouselMovies = [];
    this.currentHeroIndex = 0;
    this.heroInterval = null;
    this.lastCacheSync = localStorage.getItem("movieshub_dash_last_sync") || 0;
    this.setupTwoHourRefresh();

    this.init();
  }

  init() {
    this.renderHeader();
    this.renderLanguageBar();
    this.renderMainContent();
    this.bindSearchEvents();
    this.bindGlobalEvents();
    this.initProfileManagerUI();

    const hash = (window.location.hash || "").replace("#", "");
    if (["home", "movies", "shows", "anime", "livetv", "sports", "mylist"].includes(hash)) {
      this.switchView(hash);
    }

    // Auto-sync on startup: check if new day or if 2 hours elapsed
    const todayDateStr = new Date().toDateString();
    const lastClientSyncDay = localStorage.getItem("movieshub_last_sync_date");
    const lastClientSyncTimestamp = parseInt(localStorage.getItem("movieshub_dash_last_sync") || "0", 10);
    const isClientTwoHoursOld = !lastClientSyncTimestamp || (Date.now() - lastClientSyncTimestamp >= 2 * 60 * 60 * 1000);
    const needsDailySync = (lastClientSyncDay !== todayDateStr) || isClientTwoHoursOld;
    this.loadDashboardData(false, needsDailySync);

    // Auto-refresh when tab becomes active / focused if day changed or 2 hours elapsed
    let lastTabFocusSync = Date.now();
    const checkTabFocusSync = () => {
      const now = Date.now();
      const last = parseInt(localStorage.getItem("movieshub_dash_last_sync") || "0", 10);
      const today = new Date().toDateString();
      const dayChanged = localStorage.getItem("movieshub_last_sync_date") !== today;
      const expired = now - last >= 2 * 60 * 60 * 1000;
      if (dayChanged || expired || (now - lastTabFocusSync > 10 * 60 * 1000)) {
        lastTabFocusSync = now;
        this.loadDashboardData(true, dayChanged || expired);
        if (expired && this.liveTv && typeof this.liveTv.loadTataPlayChannels === "function") {
          this.liveTv.loadTataPlayChannels(true);
        }
        if (expired && this.sports && typeof this.sports.fetchLiveMatches === "function") {
          this.sports.fetchLiveMatches(true);
        }
      }
    };
    window.addEventListener("focus", checkTabFocusSync);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkTabFocusSync();
    });
  }

  /* ================= RELEASE FILTER & LIVE CAST CREDITS ================= */
  normalizePosterKey(title) {
    return String(title || "").toLowerCase().replace(/[:!?.',\-]+/g, " ").replace(/\s+/g, " ").trim();
  }

  resolveKnownPosterEntry(title) {
    if (!title) return null;
    const raw = String(title).toLowerCase().trim();
    const norm = this.normalizePosterKey(title);
    return KNOWN_VERIFIED_POSTERS[raw] || KNOWN_VERIFIED_POSTERS[norm] || null;
  }

  isBadOrStalePosterUrl(url) {
    const s = String(url || "");
    if (!s) return true;
    return /moviezda|moviesda|\/api\/poster|assets\/posters|t9Xke5724fqW3429TkW0ZqSc0HG|etjA69vk09hmvclXbtTwqqKmPt8/i.test(s);
  }

  isReleasedTitle(m) {
    if (!m || !m.title) return false;
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayYear = new Date().getFullYear();
    const status = String(m.status || "").toLowerCase().trim();
    if (["planned", "in production", "post production", "rumored", "canceled", "upcoming"].includes(status)) {
      return false;
    }
    const rel = String(m.releaseDate || m.release_date || m.first_air_date || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(rel) && rel > todayStr) {
      return false;
    }
    if (m.year && Number(m.year) > todayYear) {
      return false;
    }
    return true;
  }

  getCastInitials(name) {
    const parts = String(name || "A").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "A";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  renderHeroCastHtml(movie) {
    const cast = Array.isArray(movie?.cast) ? movie.cast.slice(0, 4) : [];
    if (cast.length === 0) return "";
    return `
      <span class="hero-cast-label">Starring</span>
      ${cast.map(c => {
        const name = typeof c === "string" ? c : (c.name || "");
        const profile = typeof c === "object" && c.profile ? c.profile : "";
        if (!name) return "";
        const safeName = name.replace(/["<>]/g, "");
        return `
          <span class="hero-cast-chip">
            ${profile
              ? `<img src="${profile}" alt="${safeName}" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='grid';" /><span class="cast-avatar-fallback" style="display:none;width:24px;height:24px;font-size:9px;">${this.getCastInitials(name)}</span>`
              : `<span class="cast-avatar-fallback" style="width:24px;height:24px;font-size:9px;">${this.getCastInitials(name)}</span>`}
            <span>${safeName}</span>
          </span>
        `;
      }).join("")}
    `;
  }

  renderModalCastGridHtml(movie, isLoading = false) {
    const cast = Array.isArray(movie?.cast) ? movie.cast.slice(0, 12) : [];
    if (cast.length === 0) {
      return isLoading
        ? `<div class="cast-empty-note">Fetching verified cast &amp; crew from TMDB...</div>`
        : `<div class="cast-empty-note">Cast details unavailable for this title.</div>`;
    }
    return cast.map(c => {
      const name = typeof c === "string" ? c : (c.name || "Actor");
      const role = typeof c === "object" ? (c.character || c.role || "") : "";
      const profile = typeof c === "object" && c.profile ? c.profile : "";
      const safeName = name.replace(/["<>]/g, "");
      const safeRole = String(role || "Cast").replace(/["<>]/g, "");
      return `
        <div class="cast-card" title="${safeName}${safeRole ? " as " + safeRole : ""}">
          ${profile
            ? `<img class="cast-avatar" src="${profile}" alt="${safeName}" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='grid';" /><div class="cast-avatar-fallback" style="display:none;">${this.getCastInitials(name)}</div>`
            : `<div class="cast-avatar-fallback">${this.getCastInitials(name)}</div>`}
          <div class="cast-info">
            <div class="cast-name">${safeName}</div>
            <div class="cast-role">${safeRole}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  async fetchMovieCredits(movie) {
    if (!movie || !movie.title) return null;
    const isFakeUpload = Boolean(
      (movie.moviesdaFileId && movie.tmdbId && String(movie.tmdbId) === String(movie.moviesdaFileId)) ||
      (String(movie.id || "").startsWith("mz-") && movie.tmdbId && String(movie.tmdbId) === String(movie.id).slice(3))
    );
    const tid = (!isFakeUpload && movie.tmdbId && Number(movie.tmdbId) > 0) ? String(movie.tmdbId) : "";
    const mType = (movie.mediaType === "tv" || movie.isTv) ? "tv" : "movie";
    const cacheKey = tid ? `${mType}:${tid}` : `t:${movie.title.toLowerCase().trim()}`;

    if (this.creditsCache.has(cacheKey)) {
      const cached = this.creditsCache.get(cacheKey);
      if (cached && Array.isArray(cached.cast) && cached.cast.length > 0 && (!Array.isArray(movie.cast) || typeof movie.cast[0] === "string")) {
        movie.cast = cached.cast;
      }
      if (cached && cached.director && !movie.director) movie.director = cached.director;
      if (cached && cached.runtime && !movie.duration) movie.duration = cached.runtime;
      return cached;
    }

    if (!tid) {
      return { director: movie.director || "", runtime: movie.duration || "", cast: Array.isArray(movie.cast) ? movie.cast : [] };
    }

    try {
      const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
      const res = await fetch(`${pfx}/api/credits?tmdb_id=${encodeURIComponent(tid)}&type=${encodeURIComponent(mType)}`);
      if (res.ok) {
        const data = await res.json();
        const normalized = {
          director: data.director || movie.director || "",
          runtime: data.runtime || movie.duration || "",
          overview: data.overview || movie.overview || "",
          genres: Array.isArray(data.genres) && data.genres.length > 0 ? data.genres : (movie.genres || []),
          cast: Array.isArray(data.cast) && data.cast.length > 0 ? data.cast : (Array.isArray(movie.cast) ? movie.cast : [])
        };
        if (normalized.cast.length > 0) movie.cast = normalized.cast;
        if (normalized.director) movie.director = normalized.director;
        if (normalized.runtime) movie.duration = normalized.runtime;
        if (normalized.overview && (!movie.overview || normalized.overview.length > movie.overview.length)) {
          movie.overview = normalized.overview;
        }
        if (normalized.genres.length > 0) movie.genres = normalized.genres;
        movie._creditsHydrated = true;
        this.creditsCache.set(cacheKey, normalized);
        return normalized;
      }
    } catch (e) {
      // Quiet failover to local cast metadata
    }
    return { director: movie.director || "", runtime: movie.duration || "", cast: Array.isArray(movie.cast) ? movie.cast : [] };
  }

  /* ================= MOVIE REGISTRY & LOOKUP ================= */
  registerMovie(m) {
    if (!m || !m.title || !this.isReleasedTitle(m)) return;
    const isFakeUploadTmdb = (obj) => Boolean(
      (obj.moviesdaFileId && obj.tmdbId && String(obj.tmdbId) === String(obj.moviesdaFileId)) ||
      (String(obj.id || "").startsWith("mz-") && obj.tmdbId && String(obj.tmdbId) === String(obj.id).slice(3))
    );
    const knownEntry = this.resolveKnownPosterEntry(m.title);
    if (knownEntry) {
      if (this.isBadOrStalePosterUrl(m.poster)) {
        m.poster = knownEntry.poster;
      }
      if (!m.backdrop || this.isBadOrStalePosterUrl(m.backdrop)) {
        m.backdrop = knownEntry.backdrop || knownEntry.poster || m.poster;
      }
      if (knownEntry.tmdbId && (!m.tmdbId || m.tmdbId < 10000 || isFakeUploadTmdb(m))) {
        m.tmdbId = knownEntry.tmdbId;
      }
    } else {
      if (m.poster && /moviezda|moviesda|t9Xke5724fqW3429TkW0ZqSc0HG|etjA69vk09hmvclXbtTwqqKmPt8/i.test(m.poster)) {
        m.poster = "";
      }
      if (m.backdrop && /moviezda|moviesda|t9Xke5724fqW3429TkW0ZqSc0HG|etjA69vk09hmvclXbtTwqqKmPt8/i.test(m.backdrop)) {
        m.backdrop = m.poster || "";
      }
    }
    const mType = m.mediaType || "movie";
    if (m.id) {
      const strId = String(m.id);
      this.movieMap.set(strId, m);
      if (strId.startsWith("tmdb-") && !isFakeUploadTmdb(m)) {
        const rawTid = strId.replace("tmdb-", "");
        this.movieMap.set(`tmdb:${mType}:${rawTid}`, m);
        if (!this.movieMap.has(rawTid)) this.movieMap.set(rawTid, m);
      }
    }
    if (m.tmdbId && Number(m.tmdbId) > 0 && !isFakeUploadTmdb(m)) {
      const tidKey = `tmdb:${mType}:${m.tmdbId}`;
      this.movieMap.set(tidKey, m);
      if (!this.movieMap.has(String(m.tmdbId))) {
        this.movieMap.set(String(m.tmdbId), m);
      }
    }
    const cleanTitle = (m.title || "").toLowerCase().trim();
    if (cleanTitle) this.movieMap.set(`t:${cleanTitle}:${m.year || ""}:${mType}`, m);
  }

  getMovieById(id, fallbackCard = null) {
    if (!id && !fallbackCard) return null;
    const strId = String(id || "").trim();

    // 1. Direct from movieMap
    if (strId && this.movieMap.has(strId)) return this.movieMap.get(strId);
    if (strId.startsWith("tmdb-") && this.movieMap.has(strId.replace("tmdb-", ""))) {
      return this.movieMap.get(strId.replace("tmdb-", ""));
    }

    // 2. Main catalog search
    let found = this.catalog.find(c => c.id === strId || String(c.id) === strId || (!strId.startsWith("netmirror-") && !strId.startsWith("mz-") && c.tmdbId && String(c.tmdbId) === strId));
    if (found) {
      this.registerMovie(found);
      return found;
    }

    // 3. Continue watching
    if (this.continueWatching) {
      found = this.continueWatching.find(c => c.id === strId || String(c.id) === strId || (!strId.startsWith("netmirror-") && !strId.startsWith("mz-") && c.tmdbId && String(c.tmdbId) === strId));
      if (found) {
        this.registerMovie(found);
        return found;
      }
    }

    // 4. Dashboard cache all sections
    if (this.dashboardData) {
      const allSections = [
        ...(this.dashboardData.tamil_2026 || []),
        ...(this.dashboardData.tamil_2025 || []),
        ...(this.dashboardData.tamil_2024 || []),
        ...(this.dashboardData.latest_six || []),
        ...(this.dashboardData.trending || []),
        ...(this.dashboardData.latest || []),
        ...(this.dashboardData.shows || []),
        ...(this.dashboardData.anime || []),
        ...(this.dashboardData.all || [])
      ];
      if (this.dashboardData.languages && typeof this.dashboardData.languages === "object") {
        Object.values(this.dashboardData.languages).forEach(arr => {
          if (Array.isArray(arr)) allSections.push(...arr);
        });
      }
      found = allSections.find(c => c && (c.id === strId || String(c.id) === strId || (!strId.startsWith("netmirror-") && !strId.startsWith("mz-") && c.tmdbId && String(c.tmdbId) === strId)));
      if (found) {
        this.registerMovie(found);
        return found;
      }
    }

    // 5. Fallback reconstruction from DOM card element if present
    if (fallbackCard) {
      const titleEl = fallbackCard.querySelector(".card-title-permanent, .card-title");
      const title = titleEl ? titleEl.textContent.trim() : (fallbackCard.querySelector(".card-img")?.getAttribute("alt") || "Movie");
      const poster = fallbackCard.querySelector(".card-img")?.getAttribute("src") || "";
      const lang = fallbackCard.querySelector(".card-lang-badge")?.textContent || "Tamil";
      const isNonTmdbPrefix = strId.startsWith("netmirror-") || strId.startsWith("mz-");
      const cleanNumId = strId.replace("tmdb-", "");
      const parsedTmdb = (!isNonTmdbPrefix && /^\d+$/.test(cleanNumId) && parseInt(cleanNumId, 10) > 0) ? parseInt(cleanNumId, 10) : null;
      const reconstructed = {
        id: strId || (parsedTmdb ? `tmdb-${parsedTmdb}` : `title-${title.toLowerCase().replace(/[^a-z0-9]/g, "")}`),
        tmdbId: parsedTmdb,
        title: title,
        poster: poster,
        language: lang,
        year: null,
        rating: 8.0
      };
      this.registerMovie(reconstructed);
      return reconstructed;
    }

    return null;
  }

  categorizeMovie(m) {
    if (!m || typeof m !== "object") return m;
    const GENRE_ID_MAP = {
      28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
      99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
      27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
      53: "Thriller", 10752: "War", 37: "Western", 10759: "Action", 10765: "Sci-Fi"
    };
    const genres = new Set(Array.isArray(m.genres) ? m.genres.filter(Boolean) : []);
    if (Array.isArray(m.genre_ids)) {
      m.genre_ids.forEach(gid => { if (GENRE_ID_MAP[gid]) genres.add(GENRE_ID_MAP[gid]); });
    }
    const text = `${m.title || ""} ${m.overview || ""}`.toLowerCase();
    if (genres.size === 0) {
      if (/\b(war|action|fight|spy|agent|operation|police|cop|gangster|mafia|jailer|assassin)\b/i.test(text)) genres.add("Action");
      if (/\b(murder|crime|heist|detective|investigation|cartel|syndicate)\b/i.test(text)) genres.add("Crime");
      if (/\b(thriller|mystery|killer|suspense|hostage|missing)\b/i.test(text)) genres.add("Thriller");
      if (/\b(comedy|hilarious|funny|laugh|school|college|friends)\b/i.test(text)) genres.add("Comedy");
      if (/\b(love|romance|romantic|marriage|wedding|heart)\b/i.test(text)) genres.add("Romance");
      if (/\b(ghost|haunted|curse|evil|horror|madness|demon|occult)\b/i.test(text)) genres.add("Horror");
      if (/\b(space|galaxy|future|alien|sci-fi|time travel|robot|2898)\b/i.test(text)) genres.add("Sci-Fi");
      if (/\b(biography|biopic|true story|major)\b/i.test(text)) genres.add("Biography");
      if (genres.size === 0) genres.add("Drama");
    }
    m.genres = Array.from(genres);
    if (!m.mediaType) {
      m.mediaType = (m.isTv || m.isAnime || (m.genres.includes("Animation") && (m.seasons || m.episodes))) ? "tv" : "movie";
    }
    return m;
  }

  dedupeMovies(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Map();
    const out = [];
    for (const raw of list) {
      if (!raw || !raw.title || !this.isReleasedTitle(raw)) continue;
      const m = this.categorizeMovie(raw);
      const isUploadId = Boolean((m.moviesdaFileId && m.tmdbId && String(m.tmdbId) === String(m.moviesdaFileId)) || (String(m.id || "").startsWith("mz-") && m.tmdbId && String(m.tmdbId) === String(m.id).slice(3)));
      const mType = m.mediaType || "movie";
      const tmdbKey = (!isUploadId && m.tmdbId && Number(m.tmdbId) > 0) ? `tmdb:${mType}:${m.tmdbId}` : "";
      const imdbKey = (m.imdbId && String(m.imdbId).startsWith("tt")) ? `imdb:${String(m.imdbId).toLowerCase()}` : "";
      const titleKey = `${String(m.title).toLowerCase().replace(/[^a-z0-9]/g, "")}::${m.year || ""}::${mType}`;
      const matchKey = [tmdbKey, imdbKey, titleKey].find(k => k && seen.has(k));
      if (matchKey) {
        const ex = seen.get(matchKey);
        if (m.imdbId && !ex.imdbId) ex.imdbId = m.imdbId;
        if (m.imdbRating && !ex.imdbRating) ex.imdbRating = m.imdbRating;
        if (m.moviesdaFileId && !ex.moviesdaFileId) ex.moviesdaFileId = m.moviesdaFileId;
        if (typeof m.rating === "number" && (typeof ex.rating !== "number" || m.rating > ex.rating)) ex.rating = m.rating;
        if (Array.isArray(m.genres) && m.genres.length > (ex.genres || []).length) ex.genres = m.genres;
        continue;
      }
      if (tmdbKey) seen.set(tmdbKey, m);
      if (imdbKey) seen.set(imdbKey, m);
      if (titleKey) seen.set(titleKey, m);
      seen.set(m.id || titleKey, m);
      out.push(m);
    }
    return out;
  }

  /* ================= 2-HOUR DASHBOARD SYNC ================= */
  async loadDashboardData(silent = false, force = false) {
    try {
      const TWO_HOURS = 2 * 60 * 60 * 1000;
      const lastSyncTs = parseInt(localStorage.getItem("movieshub_dash_last_sync") || "0", 10);
      const lastSyncDay = localStorage.getItem("movieshub_last_sync_date");
      const shouldForce = Boolean(
        force ||
        !lastSyncTs ||
        (Date.now() - lastSyncTs >= TWO_HOURS) ||
        (lastSyncDay !== new Date().toDateString())
      );
      const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
      const url = `${pfx}/api/dashboard?t=${Date.now()}${shouldForce ? "&refresh=1" : ""}`;
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        this.dashboardData = data;
        localStorage.setItem("movieshub_last_sync_date", new Date().toDateString());
        localStorage.setItem("movieshub_dash_last_sync", Date.now());
        let addedCount = 0;

        const mergeMovie = (m, shouldPrepend = false) => {
          if (!m || !m.title || !this.isReleasedTitle(m)) return;
          this.categorizeMovie(m);
          this.registerMovie(m);
          const normTitle = String(m.title).toLowerCase().replace(/[^a-z0-9]/g, "");
          const existing = this.catalog.find(c =>
            (c.tmdbId && m.tmdbId && String(c.tmdbId) === String(m.tmdbId)) ||
            (c.imdbId && m.imdbId && String(c.imdbId).toLowerCase() === String(m.imdbId).toLowerCase()) ||
            (c.id && m.id && c.id === m.id) ||
            (c.title && m.title && String(c.title).toLowerCase().replace(/[^a-z0-9]/g, "") === normTitle && (!c.year || !m.year || c.year === m.year))
          );
          if (!existing) {
            if (shouldPrepend) {
              this.catalog.unshift(m);
            } else {
              this.catalog.push(m);
            }
            addedCount++;
          } else {
            if (m.rating && (typeof m.rating === "number" || m.rating === "NEW")) {
              existing.rating = m.rating;
            }
            if (m.imdbId && !existing.imdbId) existing.imdbId = m.imdbId;
            if (m.imdbRating && !existing.imdbRating) existing.imdbRating = m.imdbRating;
            if (m.year && m.year > (existing.year || 0)) existing.year = m.year;
            if (m.releaseDate && (!existing.releaseDate || m.releaseDate > existing.releaseDate)) existing.releaseDate = m.releaseDate;
            if (m.match) existing.match = m.match;
            if (m.moviesdaFileId) existing.moviesdaFileId = m.moviesdaFileId;
            if (Array.isArray(m.qualities) && m.qualities.length > 0) existing.qualities = m.qualities;
            if (m.platformBadge) existing.platformBadge = m.platformBadge;
            if (typeof m.isTheatrePrint === "boolean") existing.isTheatrePrint = m.isTheatrePrint;
            if (m.overview && m.overview.length > (existing.overview || "").length) existing.overview = m.overview;
            if (Array.isArray(m.cast) && m.cast.length > 0 && (!Array.isArray(existing.cast) || existing.cast.length === 0)) existing.cast = m.cast;
            if (m.director && !existing.director) existing.director = m.director;
            if (Array.isArray(m.genres) && m.genres.length > 0) existing.genres = Array.from(new Set([...(existing.genres || []), ...m.genres]));
            if (m.backdrop && this.isBadOrStalePosterUrl(existing.backdrop) && !this.isBadOrStalePosterUrl(m.backdrop)) existing.backdrop = m.backdrop;
            if (m.poster && this.isBadOrStalePosterUrl(existing.poster) && !this.isBadOrStalePosterUrl(m.poster)) existing.poster = m.poster;
          }
        };

        if (Array.isArray(data.hero)) data.hero.forEach(m => mergeMovie(m, false));
        (data.latest_six || []).forEach(m => mergeMovie(m, false));
        (data.trending || []).forEach(m => mergeMovie(m, false));
        (data.tamil_2026 || []).forEach(m => mergeMovie(m, false));
        (data.all || []).forEach(m => mergeMovie(m, false));
        (data.tamil_2025 || []).forEach(m => mergeMovie(m, false));
        (data.tamil_2024 || []).forEach(m => mergeMovie(m, false));
        if (Array.isArray(data.shows)) data.shows.forEach(m => { m.mediaType = "tv"; m.isTv = true; mergeMovie(m, false); });
        if (Array.isArray(data.anime)) data.anime.forEach(m => { m.mediaType = "tv"; m.isTv = true; m.isAnime = true; mergeMovie(m, false); });

        if (data.languages && typeof data.languages === "object") {
          Object.values(data.languages).forEach(arr => {
            if (Array.isArray(arr)) arr.forEach(m => mergeMovie(m, false));
          });
        }

        const todayIso = new Date().toISOString().slice(0, 10);
        const hasAllLanguages = data.languages &&
          Array.isArray(data.languages.english) && data.languages.english.length > 0 &&
          Array.isArray(data.languages.hindi) && data.languages.hindi.length > 0 &&
          Array.isArray(data.languages.telugu) && data.languages.telugu.length > 0 &&
          Array.isArray(data.languages.malayalam) && data.languages.malayalam.length > 0;

        if (!hasAllLanguages || data.last_synced_date !== todayIso || !Array.isArray(data.latest_six) || data.latest_six.length < 6) {
          await this.syncClientSideLiveReleases((m) => mergeMovie(m, true));
        }

        // Guarantee zero movie duplication, released-only & complete genre auto-classification
        this.catalog = this.dedupeMovies(this.catalog).filter(m => this.isReleasedTitle(m));
        this.catalog.forEach(m => this.registerMovie(m));

        // Daily IMDb synchronization check for newly released movies & fresh IMDb ratings
        const ONE_DAY = 24 * 60 * 60 * 1000;
        if (!data.imdb_synced_at || (Date.now() - Number(data.imdb_synced_at) > ONE_DAY)) {
          fetch(`${pfx}/api/dashboard?refresh=1&imdb=1&t=${Date.now()}`, { cache: "no-store" })
            .then(r => r.ok ? r.json() : null)
            .then(fresh => {
              if (fresh && Array.isArray(fresh.latest_six)) {
                fresh.latest_six.forEach(m => mergeMovie(m, true));
                (fresh.all || []).forEach(m => mergeMovie(m, false));
                this.catalog = this.dedupeMovies(this.catalog).filter(m => this.isReleasedTitle(m));
                this.catalog.forEach(m => this.registerMovie(m));
                if (this.searchEngine) this.searchEngine.catalog = this.catalog;
                if (!this.searchQuery && ["home", "movies"].includes(this.activeView)) {
                  this.renderMainContent();
                }
              }
            })
            .catch(() => {});
        }

        if (this.searchEngine) {
          this.searchEngine.catalog = this.catalog;
        }

        if (!this.searchQuery && ["home", "movies", "shows", "anime"].includes(this.activeView)) {
          this.renderMainContent();
          if (addedCount > 0 && !silent) this.showToast(`Synced ${addedCount} latest releases`);
        }
      } else {
        await this.syncClientSideLiveReleases();
      }
    } catch (e) {
      await this.syncClientSideLiveReleases();
    }
  }

  async syncClientSideLiveReleases(mergeMovie) {
    let internalMerge = false;
    if (typeof mergeMovie !== "function") {
      internalMerge = true;
      mergeMovie = (m) => {
        if (!m || !m.title || !this.isReleasedTitle(m)) return;
        this.categorizeMovie(m);
        this.registerMovie(m);
        const normTitle = String(m.title).toLowerCase().replace(/[^a-z0-9]/g, "");
        const existing = this.catalog.find(c =>
          (c.tmdbId && m.tmdbId && String(c.tmdbId) === String(m.tmdbId)) ||
          (c.id && m.id && c.id === m.id) ||
          (c.title && m.title && String(c.title).toLowerCase().replace(/[^a-z0-9]/g, "") === normTitle && (!c.year || !m.year || c.year === m.year))
        );
        if (!existing) {
          this.catalog.unshift(m);
        } else {
          if (m.moviesdaFileId) existing.moviesdaFileId = m.moviesdaFileId;
          if (m.isTheatrePrint) existing.isTheatrePrint = true;
          if (m.rating && (typeof m.rating === "number" || m.rating === "NEW")) existing.rating = m.rating;
          if (m.releaseDate && (!existing.releaseDate || m.releaseDate > existing.releaseDate)) existing.releaseDate = m.releaseDate;
          if (m.poster && this.isBadOrStalePosterUrl(existing.poster) && !this.isBadOrStalePosterUrl(m.poster)) existing.poster = m.poster;
          if (m.backdrop && this.isBadOrStalePosterUrl(existing.backdrop) && !this.isBadOrStalePosterUrl(m.backdrop)) existing.backdrop = m.backdrop;
        }
      };
    }
    try {
      const tmdbKey = "3cb41ecea3bf606c56552db3d17adefd";
      const todayStr = new Date().toISOString().slice(0, 10);
      const currentYear = new Date().getFullYear();
      const paths = [
        `/3/movie/now_playing?api_key=${tmdbKey}&page=1`,
        `/3/discover/movie?api_key=${tmdbKey}&primary_release_date.gte=${currentYear}-09-01&primary_release_date.lte=${todayStr}&sort_by=primary_release_date.desc&vote_count.gte=2&page=1`,
        `/3/discover/movie?api_key=${tmdbKey}&with_original_language=ta&primary_release_year=${currentYear}&primary_release_date.lte=${todayStr}&sort_by=primary_release_date.desc`,
        `/3/discover/movie?api_key=${tmdbKey}&with_original_language=te&primary_release_year=${currentYear}&primary_release_date.lte=${todayStr}&sort_by=popularity.desc`,
        `/3/discover/movie?api_key=${tmdbKey}&with_original_language=ml&primary_release_year=${currentYear}&primary_release_date.lte=${todayStr}&sort_by=popularity.desc`,
        `/3/discover/movie?api_key=${tmdbKey}&with_original_language=hi&primary_release_year=${currentYear}&primary_release_date.lte=${todayStr}&sort_by=popularity.desc`,
        `/3/discover/movie?api_key=${tmdbKey}&with_original_language=en&primary_release_year=${currentYear}&primary_release_date.lte=${todayStr}&sort_by=popularity.desc`
      ];
      const langMap = { ta: "Tamil", te: "Telugu", ml: "Malayalam", hi: "Hindi", en: "English" };
      const fetchTmdbPath = async (p) => {
        for (const base of ["https://tmdb.imdb3.shop", "https://api.themoviedb.org"]) {
          try {
            const r = await fetch(base + p);
            if (!r.ok) continue;
            const j = await r.json();
            if (j && Array.isArray(j.results) && j.results.length > 0) return j;
          } catch (_) {}
        }
        return null;
      };

      const responses = await Promise.allSettled(paths.map(fetchTmdbPath));
      const freshCollected = [];
      responses.forEach(res => {
        if (res.status === "fulfilled" && res.value && Array.isArray(res.value.results)) {
          const items = res.value.results;
          items.forEach(item => {
            if (!item || !item.id || !item.poster_path) return;
            const relDate = item.release_date || item.first_air_date || "";
            if (relDate && relDate > todayStr) return;
            const origLang = item.original_language || "en";
            const langName = langMap[origLang] || "English";
            const title = item.title || item.name || "Movie";
            const year = parseInt((relDate || String(currentYear)).slice(0, 4), 10) || currentYear;
            const vote = (item.vote_count >= 5 && item.vote_average > 0)
              ? Math.round(item.vote_average * 10) / 10
              : "NEW";
            const poster = `https://image.tmdb.org/t/p/w500${item.poster_path}`;
            const backdrop = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : poster;

            const movieObj = {
              id: `tmdb-${item.id}`,
              tmdbId: item.id,
              title: title,
              nativeTitle: item.original_title || title,
              language: langName,
              languageBadge: langName,
              year: year,
              releaseDate: relDate || `${year}-01-01`,
              rating: vote,
              match: "98%",
              maturity: "U/A 16+",
              duration: "2h 30m",
              genre_ids: item.genre_ids || [],
              genres: [],
              qualities: ["4K", "1080p"],
              platform: "Direct",
              platformBadge: "MOVIESHUB",
              platformColor: "#BB152C",
              poster: poster,
              backdrop: backdrop,
              mediaType: "movie",
              overview: item.overview || `${title} (${year}) - Latest high definition release.`
            };

            const tLower = (title || "").toLowerCase();
            if (item.id === 1234139 || tLower.includes("jailer 2")) {
              movieObj.moviesdaFileId = "103358";
              movieObj.isTheatrePrint = true;
              movieObj.qualities = ["1080p HD", "720p HD", "Original HD Print"];
              movieObj.platformBadge = "ORIGINAL 1080P HD";
            } else if (item.id === 1327835 || tLower.includes("mookuthi amman 2")) {
              movieObj.moviesdaFileId = "103807";
              movieObj.isTheatrePrint = false;
              movieObj.qualities = ["1080p HD", "720p HD", "Original HD Print"];
              movieObj.platformBadge = "ORIGINAL 1080P HD";
            } else if (item.id === 954445 || tLower.includes("yezhu kadal")) {
              movieObj.moviesdaFileId = "103376";
              movieObj.isTheatrePrint = true;
              movieObj.qualities = ["1080p HD", "720p HD", "Original HD Print"];
              movieObj.platformBadge = "ORIGINAL 1080P HD";
            } else if (item.id === 1402181 || tLower === "scene") {
              movieObj.moviesdaFileId = "103361";
              movieObj.isTheatrePrint = true;
            }
            this.categorizeMovie(movieObj);
            this.registerMovie(movieObj);
            freshCollected.push(movieObj);
            if (typeof mergeMovie === "function") {
              mergeMovie(movieObj);
            }
          });
        }
      });

      if (freshCollected.length > 0 && this.dashboardData) {
        const sortedFresh = this.dedupeMovies([...freshCollected, ...(this.dashboardData.latest_six || [])])
          .filter(m => this.isReleasedTitle(m) && (m.year || 0) >= currentYear - 1 && !this.isBadOrStalePosterUrl(m.poster))
          .sort((a, b) => String(b.releaseDate || "").localeCompare(String(a.releaseDate || "")));
        if (sortedFresh.length > 0) {
          this.dashboardData.latest_six = sortedFresh.slice(0, 12);
          this.dashboardData.last_synced_date = todayStr;
        }
      }

      if (internalMerge) {
        this.catalog = this.dedupeMovies(this.catalog).filter(m => this.isReleasedTitle(m));
        this.catalog.forEach(m => this.registerMovie(m));
        if (this.searchEngine) this.searchEngine.catalog = this.catalog;
        if (!this.searchQuery && (this.activeView === "home" || this.activeView === "movies")) {
          this.renderMainContent();
        }
      }
    } catch (e) {
      // Non-fatal client fallback
    }
  }

  async fetchLanguageMovies(lang) {
    if (!lang || lang === "all") return;
    try {
      const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
      const res = await fetch(`${pfx}/api/movies?lang=${encodeURIComponent(lang)}&page=1`);
      if (res.ok) {
        const data = await res.json();
        const results = data.results || [];
        let added = 0;
        results.forEach(m => {
          if (!m || !m.title) return;
          const existing = this.catalog.find(c =>
            (c.tmdbId && m.tmdbId && String(c.tmdbId) === String(m.tmdbId)) ||
            (c.id && m.id && c.id === m.id) ||
            (c.title && m.title && c.title.toLowerCase() === m.title.toLowerCase())
          );
          if (!existing) {
            this.catalog.push(m);
            added++;
          } else {
            if (m.moviesdaFileId) existing.moviesdaFileId = m.moviesdaFileId;
            if (m.isTheatrePrint) existing.isTheatrePrint = true;
          }
        });

        this.loadedLanguages.add(lang);
        if (this.searchEngine) this.searchEngine.catalog = this.catalog;

        if (added > 0 && this.activeLanguage === lang && !this.searchQuery) {
          this.renderMainContent();
        }
      }
    } catch (e) {
      // Quiet failover
    }
  }

  /* ================= DEVICE LOCAL STORAGE: WATCHLIST ================= */
  loadMyList() {
    try {
      const stored = localStorage.getItem(this.myListKey);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  saveMyList() {
    try {
      localStorage.setItem(this.myListKey, JSON.stringify(this.myList));
    } catch (e) {}
    this.updateMyListBadge();
  }

  updateMyListBadge() {
    const count = this.myList.length;
    const badge = document.getElementById("nav-mylist-count");
    if (badge) {
      badge.textContent = count;
    }
    const mobileBadge = document.getElementById("mobile-mylist-count");
    if (mobileBadge) {
      mobileBadge.textContent = count;
      mobileBadge.style.display = count > 0 ? "inline-flex" : "none";
    }
    const mobileHeaderCount = document.getElementById("mobile-watchlist-count");
    if (mobileHeaderCount) {
      mobileHeaderCount.textContent = count;
    }
  }

  /* ================= DEVICE LOCAL STORAGE: CONTINUE WATCHING ================= */
  loadContinueWatching() {
    try {
      const stored = localStorage.getItem(this.continueWatchingKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}
    return [];
  }

  saveContinueWatching() {
    try {
      localStorage.setItem(this.continueWatchingKey, JSON.stringify(this.continueWatching));
    } catch (e) {}
  }

  addToContinueWatching(movie) {
    if (!movie) return;
    const movieId = movie.id || `tmdb-${movie.tmdbId}`;
    this.continueWatching = this.continueWatching.filter(m => m.id !== movieId && m.tmdbId !== movie.tmdbId);
    
    const progress = movie.progressPercent || 25;
    const item = {
      id: movieId,
      tmdbId: movie.tmdbId,
      title: movie.title,
      poster: movie.poster,
      backdrop: movie.backdrop || movie.poster,
      year: movie.year || 2026,
      language: movie.language || "Cinema",
      mediaType: movie.mediaType || "movie",
      moviesdaFileId: movie.moviesdaFileId || null,
      qualities: movie.qualities || ["1080p HD", "720p HD"],
      platformBadge: movie.platformBadge || "MOVIESHUB",
      isTheatrePrint: Boolean(movie.isTheatrePrint),
      overview: movie.overview || "",
      progressPercent: progress,
      rating: movie.rating || 8.5,
      updatedAt: Date.now()
    };
    this.continueWatching.unshift(item);
    this.continueWatching = this.continueWatching.slice(0, 16);
    this.saveContinueWatching();

    if (!this.searchQuery && this.activeView === "home") {
      this.renderMainContent();
    }
  }

  removeFromContinueWatching(movieId) {
    this.continueWatching = this.continueWatching.filter(m => m.id !== movieId && String(m.tmdbId) !== String(movieId));
    this.saveContinueWatching();
    this.renderMainContent();
    this.showToast("Removed from Continue Watching");
  }

  /* ================= DOWNLOAD MODAL SYSTEM ================= */
  openDownloadModal(movie) {
    if (!movie) return;
    const modal = document.getElementById("download-modal");
    if (!modal) return;

    modal.innerHTML = `
      <div class="download-modal-backdrop" id="download-backdrop"></div>
      <div class="download-modal-box">
        <button class="download-close-btn" id="download-close">✕</button>
        <div class="download-header">
          <div class="download-icon-circle">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F4A261" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </div>
          <div>
            <h3 style="font-size:20px;font-weight:800;color:#fff;margin-bottom:4px;">Download ${movie.title}</h3>
            <p style="font-size:13px;color:#9ca3af;">${movie.language} • ${movie.year || 2026} • Multi-Audio & Subtitles</p>
          </div>
        </div>

        <div class="download-options-list">
          <div class="download-opt-card" data-quality="4K" data-id="${movie.tmdbId || movie.id}">
            <div class="download-opt-left">
              <span class="download-badge-4k">4K UHD</span>
              <div>
                <strong style="font-size:14px;color:#fff;">2160p Ultra HD (Dolby Atmos 5.1)</strong>
                <span class="download-opt-meta">MKV / MP4 • High Bitrate • ~4.2 GB</span>
              </div>
            </div>
            <button class="btn-start-download">Download 4K</button>
          </div>

          <div class="download-opt-card" data-quality="1080p" data-id="${movie.tmdbId || movie.id}">
            <div class="download-opt-left">
              <span class="download-badge-fhd">1080p</span>
              <div>
                <strong style="font-size:14px;color:#fff;">1080p Full HD (Recommended)</strong>
                <span class="download-opt-meta">MP4 • Dual Audio • ~1.8 GB</span>
              </div>
            </div>
            <button class="btn-start-download">Download 1080p</button>
          </div>

          <div class="download-opt-card" data-quality="moviesda" data-id="${movie.tmdbId || movie.id}" style="border:1px solid rgba(244,162,97,0.45);background:rgba(244,162,97,0.08);">
            <div class="download-opt-left">
              <span class="download-badge-4k">MOVIESDA</span>
              <div>
                <strong style="font-size:14px;color:#fff;">Moviesda 2026 Master (Watermark Removed)</strong>
                <span class="download-opt-meta">Direct MP4 • 1080p/720p Clean Print • ~1.2 GB</span>
              </div>
            </div>
            <button class="btn-start-download">Fast Download</button>
          </div>

          <div class="download-opt-card" data-quality="720p" data-id="${movie.tmdbId || movie.id}">
            <div class="download-opt-left">
              <span class="download-badge-hd">720p</span>
              <div>
                <strong style="font-size:14px;color:#fff;">720p Mobile HD</strong>
                <span class="download-opt-meta">MP4 • Fast Download • ~850 MB</span>
              </div>
            </div>
            <button class="btn-start-download">Download 720p</button>
          </div>
        </div>

        <div id="download-live-mirrors" class="download-live-mirrors" style="margin:12px 0 4px;">
          <div style="font-size:11px;color:#9ca3af;margin-bottom:6px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;">Live Multi-Server Download Mirrors (7Movies / Moviesda / Direct)</div>
          <div id="download-live-mirrors-list" style="display:flex;flex-wrap:wrap;gap:8px;">
            <span style="font-size:12px;color:#71717a;">Resolving direct mirrors...</span>
          </div>
        </div>

        <div class="download-footer">
          <span style="color:#22c55e;font-size:12px;font-weight:700;">Direct multi-server download • Zero ads • Built-in fast mirrors</span>
          <span style="color:#aaa;font-size:12px;">Created by <strong>Prem</strong></span>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");

    const pfxMirrors = (typeof window !== "undefined" && window.API_PREFIX) || "";
    const rawIdForMirrors = movie.tmdbId || String(movie.id || "").replace(/^(tmdb|netmirror)-/, "");
    const fidQuery = movie.moviesdaFileId ? `&file_id=${encodeURIComponent(movie.moviesdaFileId)}` : "";
    if (typeof fetch === "function") {
      fetch(`${pfxMirrors}/api/download/links?id=${encodeURIComponent(rawIdForMirrors)}&title=${encodeURIComponent(movie.title || "")}&type=${encodeURIComponent(movie.mediaType || "movie")}${fidQuery}`)
        .then(r => r.ok ? r.json() : null)
        .then(d => {
          const listEl = document.getElementById("download-live-mirrors-list");
          if (!listEl) return;
          const links = Array.isArray(d?.links) ? d.links : [];
          if (links.length === 0) {
            listEl.innerHTML = `<span style="font-size:12px;color:#9ca3af;">Use any quality option above for instant direct download.</span>`;
            return;
          }
          listEl.innerHTML = links.map(l => `
            <a href="${l.url}" download="${(movie.title || "Movie").replace(/["<>]/g, "")} (${movie.year || 2026}) - ${l.quality || "HD"}.mp4" style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:8px;background:rgba(34,197,94,0.14);border:1px solid rgba(34,197,94,0.38);color:#4ade80;font-size:12px;font-weight:700;text-decoration:none;">
              <span>⬇ ${l.label}</span>
              <span style="opacity:0.75;font-size:11px;">(${l.quality || "HD"})</span>
            </a>
          `).join("");
        })
        .catch(() => {
          const listEl = document.getElementById("download-live-mirrors-list");
          if (listEl) listEl.innerHTML = `<span style="font-size:12px;color:#9ca3af;">Direct mirror ready via quality buttons above.</span>`;
        });
    }

    document.getElementById("download-close").addEventListener("click", () => modal.classList.add("hidden"));
    document.getElementById("download-backdrop").addEventListener("click", () => modal.classList.add("hidden"));

    modal.querySelectorAll(".btn-start-download").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".download-opt-card");
        const quality = card.dataset.quality;
        btn.textContent = "Starting...";
        btn.disabled = true;

        const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
        const rawTmId = movie.tmdbId || String(movie.id || "").replace(/^(tmdb|netmirror)-/, "");
        const fidParam = movie.moviesdaFileId ? `&file_id=${encodeURIComponent(movie.moviesdaFileId)}` : "";
        const downloadUrl = `${pfx}/api/download?id=${encodeURIComponent(rawTmId)}&quality=${encodeURIComponent(quality)}&title=${encodeURIComponent(movie.title || "")}${fidParam}`;
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.setAttribute("download", `${movie.title} (${movie.year || 2026}) - ${quality} Movieshub.mp4`);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        setTimeout(() => {
          btn.textContent = "✓ Downloading";
          this.showToast(`Starting ${quality} download for ${movie.title}`);
          setTimeout(() => modal.classList.add("hidden"), 1200);
        }, 800);
      });
    });
  }

  /* ================= HEADER & NAVIGATION ================= */
  renderHeader() {
    const header = document.getElementById("movieshub-header");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 30) {
        header.classList.add("header-scrolled");
      } else {
        header.classList.remove("header-scrolled");
      }
    });

    // Nav Links & Mobile Nav Items
    document.querySelectorAll(".nav-link, .mobile-nav-item").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const view = link.dataset.view;
        const lang = link.dataset.lang;

        if (view) {
          this.switchView(view);
        } else if (lang) {
          this.selectLanguage(lang);
        } else {
          this.switchView("movies");
        }
      });
    });

    // Brand Logo Click -> Reset to Home
    const logo = document.getElementById("brand-logo");
    if (logo) {
      logo.addEventListener("click", (e) => {
        e.preventDefault();
        const searchInput = document.getElementById("live-search-input");
        if (searchInput) searchInput.value = "";
        const mobileSearchInput = document.getElementById("mobile-search-input");
        if (mobileSearchInput) mobileSearchInput.value = "";
        const mobileClearBtn = document.getElementById("mobile-search-clear");
        if (mobileClearBtn) mobileClearBtn.style.display = "none";
        this.searchQuery = "";
        this.activeView = "home";
        this.selectLanguage("all");
      });
    }

    this.updateMyListBadge();
  }

  /* ================= LANGUAGE FILTER BAR ================= */
  renderLanguageBar() {
    const bar = document.getElementById("language-filter-bar");
    if (!bar) return;

    bar.innerHTML = `
      <div class="lang-container">
        <span class="lang-heading">Select Language:</span>
        <div class="lang-pills">
          ${LANGUAGES.map(l => `
            <button class="lang-pill ${this.activeLanguage === l.id ? "active" : ""}" data-lang="${l.id}">
              <span class="pill-flag">${l.flag}</span>
              <span class="pill-title">${l.name}</span>
              ${l.native ? `<span class="pill-native">${l.native}</span>` : ""}
            </button>
          `).join("")}
        </div>
        <div class="genre-filter-wrap">
          <select class="genre-select" id="genre-select" title="Filter by Genre">
            ${GENRES.map(g => `<option value="${g}" ${this.activeGenre === g ? "selected" : ""}>${g === "All" ? "All Genres" : g}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="genre-pills-bar" id="genre-pills-bar">
        ${GENRES.map(g => `<button type="button" class="genre-pill ${this.activeGenre === g ? "active" : ""}" data-genre="${g}">${g === "All" ? "✨ All Genres" : g}</button>`).join("")}
      </div>
    `;

    // Bind language pill clicks
    bar.querySelectorAll(".lang-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        const lang = pill.dataset.lang;
        this.selectLanguage(lang);
      });
    });

    const genreSelect = document.getElementById("genre-select");
    const syncGenrePills = (selectedGenre) => {
      bar.querySelectorAll(".genre-pill").forEach(gp => {
        gp.classList.toggle("active", gp.dataset.genre === selectedGenre);
      });
      if (genreSelect) genreSelect.value = selectedGenre;
    };

    // Bind genre select
    if (genreSelect) {
      genreSelect.addEventListener("change", (e) => {
        this.activeGenre = e.target.value;
        syncGenrePills(this.activeGenre);
        this.renderMainContent();
      });
    }

    // Bind quick genre pills
    bar.querySelectorAll(".genre-pill").forEach(gp => {
      gp.addEventListener("click", () => {
        this.activeGenre = gp.dataset.genre || "All";
        syncGenrePills(this.activeGenre);
        this.renderMainContent();
      });
    });
  }

  switchLanguage(langId) { this.selectLanguage(langId); }

  selectLanguage(langId) {
    this.activeLanguage = (langId || "all").toLowerCase();
    if (!["home", "movies", "shows", "anime"].includes(this.activeView)) {
      this.activeView = "movies";
    }
    this.searchQuery = "";

    const hero = document.getElementById("hero-banner");
    const langBar = document.getElementById("language-filter-bar");
    if (hero) hero.style.display = "block";
    if (langBar) langBar.style.display = "block";
    if (this.liveTv) this.liveTv.destroy();
    if (this.sports) this.sports.destroy();

    const searchInput = document.getElementById("live-search-input");
    if (searchInput) searchInput.value = "";
    const clearBtn = document.getElementById("search-clear-btn");
    if (clearBtn) clearBtn.style.display = "none";
    const mobileSearchInput = document.getElementById("mobile-search-input");
    if (mobileSearchInput) mobileSearchInput.value = "";
    const mobileClearBtn = document.getElementById("mobile-search-clear");
    if (mobileClearBtn) mobileClearBtn.style.display = "none";

    // Update pill states
    document.querySelectorAll(".lang-pill").forEach(p => {
      if (p.dataset.lang === this.activeLanguage) {
        p.classList.add("active");
      } else {
        p.classList.remove("active");
      }
    });

    // Update nav links
    document.querySelectorAll(".nav-link, .mobile-nav-item").forEach(l => {
      if (l.dataset.view === this.activeView) l.classList.add("active");
      else l.classList.remove("active");
    });

    const langObj = LANGUAGES.find(l => l.id === this.activeLanguage);
    const langName = langObj ? langObj.name : "All Collection";
    this.showToast(`Displaying ${langName}`);

    this.renderMainContent();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (this.activeLanguage !== "all") {
      this.fetchLanguageMovies(this.activeLanguage);
    }
  }

  switchView(viewName) {
    this.activeView = viewName;
    document.querySelectorAll(".nav-link, .mobile-nav-item").forEach(l => {
      if (l.dataset.view === viewName) l.classList.add("active");
      else l.classList.remove("active");
    });

    const hero = document.getElementById("hero-banner");
    const langBar = document.getElementById("language-filter-bar");
    const main = document.getElementById("main-content-area");

    if (viewName === "livetv") {
      if (hero) hero.style.display = "none";
      if (langBar) langBar.style.display = "none";
      if (this.sports) this.sports.destroy();
      this.liveTv.render(main);
    } else if (viewName === "sports") {
      if (hero) hero.style.display = "none";
      if (langBar) langBar.style.display = "none";
      if (this.liveTv) this.liveTv.destroy();
      this.sports.render(main);
    } else if (viewName === "mylist") {
      if (hero) hero.style.display = "none";
      if (langBar) langBar.style.display = "none";
      if (this.liveTv) this.liveTv.destroy();
      if (this.sports) this.sports.destroy();
      this.renderMainContent();
    } else {
      if (hero) hero.style.display = "block";
      if (langBar) langBar.style.display = (viewName === "shows" || viewName === "anime") ? "none" : "block";
      if (this.liveTv) this.liveTv.destroy();
      if (this.sports) this.sports.destroy();
      this.renderMainContent();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ================= LIVE SEARCH ================= */
  bindSearchEvents() {
    const searchInput = document.getElementById("live-search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    const searchWrapper = document.querySelector(".search-input-wrapper");
    const mobileToggle = document.getElementById("mobile-search-toggle");
    const mobileSearchBar = document.getElementById("mobile-search-bar");
    const mobileSearchInput = document.getElementById("mobile-search-input");
    const mobileClearBtn = document.getElementById("mobile-search-clear");

    if (!searchInput) return;

    const applySearchInput = (rawValue) => {
      this.searchQuery = String(rawValue || "").trim();
      if (searchInput.value !== rawValue) searchInput.value = rawValue;
      if (mobileSearchInput && mobileSearchInput.value !== rawValue) {
        mobileSearchInput.value = rawValue;
      }
      if (clearBtn) {
        clearBtn.style.display = this.searchQuery ? "inline-flex" : "none";
      }
      if (mobileClearBtn) {
        mobileClearBtn.style.display = this.searchQuery ? "inline-flex" : "none";
      }

      if (this.activeView === "livetv") {
        this.liveTv.searchQuery = this.searchQuery;
        this.liveTv.renderChannelList();
        return;
      }
      if (this.activeView === "sports") {
        this.sports.searchQuery = this.searchQuery;
        const grid = document.getElementById("sportsGrid");
        if (grid) grid.innerHTML = this.sports.renderCardsHtml(this.sports.getFilteredMatches());
        this.sports.bindCardClicks();
        return;
      }

      this.triggerLiveSearch(this.searchQuery);
    };

    if (searchWrapper) {
      searchWrapper.addEventListener("click", () => searchInput.focus());
    }

    searchInput.addEventListener("input", () => {
      applySearchInput(searchInput.value);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        applySearchInput("");
        searchInput.blur();
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        applySearchInput("");
        searchInput.focus();
      });
    }

    if (mobileToggle && mobileSearchBar) {
      mobileToggle.addEventListener("click", () => {
        const isHidden = mobileSearchBar.hasAttribute("hidden");
        if (isHidden) {
          mobileSearchBar.removeAttribute("hidden");
          mobileToggle.setAttribute("aria-expanded", "true");
          if (mobileSearchInput) {
            setTimeout(() => mobileSearchInput.focus(), 40);
          }
        } else {
          mobileSearchBar.setAttribute("hidden", "");
          mobileToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (mobileSearchInput) {
      mobileSearchInput.addEventListener("input", () => {
        applySearchInput(mobileSearchInput.value);
      });
      mobileSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          applySearchInput("");
          if (mobileSearchBar) mobileSearchBar.setAttribute("hidden", "");
          mobileSearchInput.blur();
        }
      });
    }

    if (mobileClearBtn) {
      mobileClearBtn.addEventListener("click", () => {
        applySearchInput("");
        if (mobileSearchInput) mobileSearchInput.focus();
      });
    }

    // Keyboard shortcut '/' or Cmd+K
    window.addEventListener("keydown", (e) => {
      if ((e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) &&
          document.activeElement !== searchInput &&
          document.activeElement !== mobileSearchInput &&
          document.getElementById("movieshub-player-modal")?.classList.contains("hidden")) {
        e.preventDefault();
        if (window.innerWidth <= 600 && mobileSearchBar && mobileSearchInput) {
          mobileSearchBar.removeAttribute("hidden");
          mobileSearchInput.focus();
        } else {
          searchInput.focus();
        }
      }
    });
  }

  triggerLiveSearch(query) {
    if (!query || !query.trim()) {
      this.renderMainContent();
      return;
    }

    const main = document.getElementById("main-content-area");
    if (!main) return;

    const cleanQuery = query.trim();

    // Search across full global database (all languages)
    this.searchEngine.searchLive(cleanQuery, "all", (results, isComplete) => {
      if (this.searchQuery !== cleanQuery) return;

      const searchTitle = `Search Results for "${cleanQuery}"`;
      const emptyMsg = isComplete
        ? `No movies found matching "${cleanQuery}". Try checking your spelling or search another title.`
        : `Searching all movies for "${cleanQuery}"...`;

      this.renderGrid(main, searchTitle, results, emptyMsg);
    });
  }

  /* ================= CATALOG / SEARCH GRID RENDERER ================= */
  renderGrid(container, title, items, emptyMessage) {
    if (!container) return;

    if (!items || items.length === 0) {
      container.innerHTML = `
        <div class="grid-page-header">
          <h1 class="grid-page-title">${title}</h1>
          <span class="grid-page-count">0 titles</span>
        </div>
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <div style="font-size: 16px; font-weight: 600; color: #fff;">${emptyMessage || "No movies found"}</div>
          <div style="font-size: 13px; color: #9ca3af;">Try checking your spelling or searching for another title, actor, or genre.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="grid-page-header">
        <h1 class="grid-page-title">${title}</h1>
        <span class="grid-page-count">${items.length} ${items.length === 1 ? "title" : "titles"}</span>
      </div>
      <div class="movies-catalog-grid">
        ${items.map(m => this.renderMovieCard(m)).join("")}
      </div>
    `;

    this.bindCardEvents(container);
  }

  /* ================= MAIN CONTENT RENDERER ================= */
  renderMainContent() {
    const main = document.getElementById("main-content-area");
    if (!main) return;

    // 1. Search Query ALWAYS takes highest priority!
    if (this.searchQuery) {
      this.triggerLiveSearch(this.searchQuery);
      return;
    }

    let items = this.catalog;

    // 2. View: Watchlist
    if (this.activeView === "mylist") {
      items = items.filter(m => this.myList.includes(m.id));
      this.renderGrid(main, "My Watchlist", items, "Your watchlist is empty. Add movies or shows to watch later!");
      return;
    }

    // 3. View: Segregated TV Shows (Watched.cx style)
    if (this.activeView === "shows") {
      this.renderShowsSections(main);
      return;
    }

    // 4. View: Segregated Anime (Watched.cx style)
    if (this.activeView === "anime") {
      this.renderAnimeSections(main);
      return;
    }

    // 5. Language view: Dedicated Tamil Showcase (2026, 2025, 2024)
    if (this.activeLanguage === "tamil") {
      this.renderTamilSections(main);
      return;
    }

    // 6. Language view for non-Tamil languages (English, Hindi, Telugu, Malayalam)
    if (this.activeLanguage !== "all") {
      let langItems = this.catalog.filter(m => (m.language || "").toLowerCase() === this.activeLanguage);
      if (this.activeView === "movies") {
        langItems = langItems.filter(m => m.mediaType !== "tv");
      }

      if (this.dashboardData && this.dashboardData.languages) {
        const matchKey = Object.keys(this.dashboardData.languages).find(k => k.toLowerCase() === this.activeLanguage);
        if (matchKey && Array.isArray(this.dashboardData.languages[matchKey])) {
          this.dashboardData.languages[matchKey].forEach(m => {
            if (!langItems.some(c => (c.tmdbId && m.tmdbId && String(c.tmdbId) === String(m.tmdbId)) || (c.title && c.title.toLowerCase() === m.title.toLowerCase()))) {
              langItems.push(m);
            }
          });
        }
      }

      if (this.activeGenre !== "All") {
        langItems = langItems.filter(m => (m.genres || []).includes(this.activeGenre));
      }
      langItems = this.dedupeMovies(langItems);

      const langObj = LANGUAGES.find(l => l.id === this.activeLanguage);
      const langTitle = `${langObj ? langObj.name : ""} ${this.activeView === "movies" ? "Movies" : "Blockbusters"} (${langObj ? langObj.native || "" : ""})`;
      this.renderGrid(main, langTitle, langItems, `No titles found in ${this.activeLanguage}.`);
      return;
    }

    // 7. Segregated Movies View (excludes TV series)
    if (this.activeView === "movies") {
      this.renderMoviesOnlySections(main);
      return;
    }

    // 8. Home View (All Languages + Shows + Anime Showcase + Hero Billboard)
    this.renderAllLanguagesHome(main);
  }

  async fetchAndCacheSegregatedType(type = "shows") {
    try {
      const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
      const res = await fetch(`${pfx}/api/shows?type=${encodeURIComponent(type)}&page=1`);
      if (!res.ok) return [];
      const data = await res.json();
      const list = Array.isArray(data?.results) ? data.results : [];
      list.forEach(m => {
        m.mediaType = "tv";
        m.isTv = true;
        if (type === "anime") m.isAnime = true;
        this.registerMovie(m);
        if (!this.catalog.some(c => (c.tmdbId && m.tmdbId && String(c.tmdbId) === String(m.tmdbId)) || c.id === m.id)) {
          this.catalog.push(m);
        }
      });
      return list;
    } catch (e) {
      return [];
    }
  }

  renderShowsSections(container) {
    const showsFromDash = Array.isArray(this.dashboardData?.shows) ? this.dashboardData.shows : [];
    const showsFromCat = this.catalog.filter(m => m.mediaType === "tv" && !m.isAnime && (m.language || "").toLowerCase() !== "japanese");
    let uniqueShows = this.dedupeMovies([...showsFromDash, ...showsFromCat]);
    if (this.activeGenre && this.activeGenre !== "All") {
      uniqueShows = uniqueShows.filter(m => (m.genres || []).includes(this.activeGenre));
    }

    if (uniqueShows.length < 10 && !this._fetchedShowsOnce) {
      this._fetchedShowsOnce = true;
      this.fetchAndCacheSegregatedType("shows").then(list => {
        if (list.length > 0 && this.activeView === "shows") this.renderMainContent();
      });
    }

    const heroShows = uniqueShows.filter(m => m.backdrop || m.poster).slice(0, 10);
    container.innerHTML = `
      ${heroShows.length > 0 ? this.setupHeroCarousel(heroShows) : ""}
      <section class="content-row">
        <div class="row-header">
          <h2>🔥 Trending Series &amp; Originals</h2>
          <span class="row-subtitle">${uniqueShows.length} Shows • Episodes &amp; Multi-Source</span>
        </div>
        <div class="cards-grid">
          ${uniqueShows.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>
    `;
    if (heroShows.length > 0) this.bindHeroCarousel();
    this.bindCardEvents(container);
  }

  renderAnimeSections(container) {
    const animeFromDash = Array.isArray(this.dashboardData?.anime) ? this.dashboardData.anime : [];
    const animeFromCat = this.catalog.filter(m => m.isAnime || ((m.genres || []).includes("Animation") && m.mediaType === "tv") || (m.language || "").toLowerCase() === "japanese");
    let uniqueAnime = this.dedupeMovies([...animeFromDash, ...animeFromCat]);
    if (this.activeGenre && this.activeGenre !== "All") {
      uniqueAnime = uniqueAnime.filter(m => (m.genres || []).includes(this.activeGenre));
    }

    if (uniqueAnime.length < 10 && !this._fetchedAnimeOnce) {
      this._fetchedAnimeOnce = true;
      this.fetchAndCacheSegregatedType("anime").then(list => {
        if (list.length > 0 && this.activeView === "anime") this.renderMainContent();
      });
    }

    const heroAnime = uniqueAnime.filter(m => m.backdrop || m.poster).slice(0, 10);
    container.innerHTML = `
      ${heroAnime.length > 0 ? this.setupHeroCarousel(heroAnime) : ""}
      <section class="content-row">
        <div class="row-header">
          <h2>⚡ Popular Anime Series</h2>
          <span class="row-subtitle">${uniqueAnime.length} Anime • Sub &amp; Multi-Audio Episodes</span>
        </div>
        <div class="cards-grid">
          ${uniqueAnime.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>
    `;
    if (heroAnime.length > 0) this.bindHeroCarousel();
    this.bindCardEvents(container);
  }

  renderMoviesOnlySections(container) {
    let moviesOnly = this.dedupeMovies(this.catalog.filter(m => m.mediaType !== "tv"));
    if (this.activeGenre !== "All") {
      moviesOnly = moviesOnly.filter(m => (m.genres || []).includes(this.activeGenre));
    }
    const scoreMovie = (m) => {
      const y = m.year || 2024;
      const rel = String(m.releaseDate || m.release_date || "");
      const relDays = /^\d{4}-\d{2}-\d{2}$/.test(rel) ? (Math.floor(Date.parse(rel) / 86400000) || (y * 366)) : (y * 366);
      const r = (typeof m.rating === "number" && !isNaN(m.rating)) ? m.rating : (m.rating === "NEW" ? 8.5 : parseFloat(m.rating) || 7.5);
      return y * 1000000 + relDays * 10 + r;
    };
    const sorted = [...moviesOnly].sort((a, b) => scoreMovie(b) - scoreMovie(a));
    const heroMovies = sorted.filter(m => m.backdrop || m.poster).slice(0, 10);
    const tamilMovies = sorted.filter(m => m.language === "Tamil");
    const englishMovies = sorted.filter(m => m.language === "English");
    const hindiMovies = sorted.filter(m => m.language === "Hindi");
    const teluguMovies = sorted.filter(m => m.language === "Telugu");
    const malayalamMovies = sorted.filter(m => m.language === "Malayalam");

    container.innerHTML = `
      ${heroMovies.length > 0 ? this.setupHeroCarousel(heroMovies) : ""}
      <section class="content-row">
        <div class="row-header"><h2>🔥 Latest &amp; Trending Movies</h2><span class="row-subtitle">${sorted.length} Released Movies • Daily Synced</span></div>
        <div class="cards-carousel">${sorted.slice(0, 24).map(m => this.renderMovieCard(m)).join("")}</div>
      </section>
      <section class="content-row">
        <div class="row-header"><h2>🔴 Tamil Movies (${tamilMovies.length})</h2><button class="view-all-lang-btn" data-lang="tamil">View All →</button></div>
        <div class="cards-carousel">${tamilMovies.slice(0, 20).map(m => this.renderMovieCard(m)).join("")}</div>
      </section>
      <section class="content-row">
        <div class="row-header"><h2>🔵 Hollywood & English (${englishMovies.length})</h2><button class="view-all-lang-btn" data-lang="english">View All →</button></div>
        <div class="cards-carousel">${englishMovies.slice(0, 20).map(m => this.renderMovieCard(m)).join("")}</div>
      </section>
      <section class="content-row">
        <div class="row-header"><h2>🟠 Hindi Movies (${hindiMovies.length})</h2><button class="view-all-lang-btn" data-lang="hindi">View All →</button></div>
        <div class="cards-carousel">${hindiMovies.slice(0, 20).map(m => this.renderMovieCard(m)).join("")}</div>
      </section>
      <section class="content-row">
        <div class="row-header"><h2>🌸 Telugu & Malayalam (${teluguMovies.length + malayalamMovies.length})</h2><button class="view-all-lang-btn" data-lang="telugu">View All →</button></div>
        <div class="cards-carousel">${[...teluguMovies.slice(0, 12), ...malayalamMovies.slice(0, 12)].map(m => this.renderMovieCard(m)).join("")}</div>
      </section>
    `;
    if (heroMovies.length > 0) this.bindHeroCarousel();
    container.querySelectorAll(".view-all-lang-btn").forEach(btn => {
      btn.addEventListener("click", () => this.switchLanguage(btn.dataset.lang));
    });
    this.bindCardEvents(container);
  }

  async triggerUnifiedTwoHourSync(manual = false) {
    const btn = document.getElementById("syncNowBtn");
    if (btn) btn.classList.add("syncing");
    try {
      const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
      await Promise.allSettled([
        fetch(`${pfx}/api/sync?t=${Date.now()}`, { cache: "no-store" }),
        this.loadDashboardData(!manual, true),
        this.liveTv && typeof this.liveTv.loadTataPlayChannels === "function" ? this.liveTv.loadTataPlayChannels(true) : Promise.resolve(),
        this.sports && typeof this.sports.fetchLiveMatches === "function" ? this.sports.fetchLiveMatches(true) : Promise.resolve()
      ]);
      if (manual) {
        this.showToast("✓ Synced Movies, Shows, Anime, Live TV & Sports (Next auto-sync in 2h)");
      }
    } finally {
      if (btn) btn.classList.remove("syncing");
    }
  }

  setupTwoHourRefresh() {
    const TWO_HOURS = 2 * 60 * 60 * 1000;
    setInterval(() => {
      this.triggerUnifiedTwoHourSync(false);
    }, TWO_HOURS);
  }

  getSafeMediaUrl(m, preferBackdrop = true) {
    if (!m) return "";
    const known = this.resolveKnownPosterEntry(m.title);
    const primary = preferBackdrop ? m.backdrop : m.poster;
    const secondary = preferBackdrop ? m.poster : m.backdrop;
    if (primary && !this.isBadOrStalePosterUrl(primary)) return primary;
    if (known) {
      if (preferBackdrop && known.backdrop) return known.backdrop;
      if (known.poster) return known.poster;
    }
    if (secondary && !this.isBadOrStalePosterUrl(secondary)) return secondary;
    const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
    return `${pfx}/api/poster?title=${encodeURIComponent(m.title || "Movie")}&year=${m.year || 2026}`;
  }

  setupHeroCarousel(heroMovies) {
    if (!heroMovies || heroMovies.length === 0) return "";
    this.heroCarouselMovies = heroMovies.slice(0, 10);
    this.currentHeroIndex = 0;

    const m = this.heroCarouselMovies[0];
    const isSaved = this.myList.includes(m.id);
    const len = this.heroCarouselMovies.length;
    const next1 = this.heroCarouselMovies[1 % len] || m;
    const next2 = this.heroCarouselMovies[2 % len] || m;

    const cleanHeroTitle = String(m.title || "Movie").replace(/[<>"']/g, "");
    const cleanNext1 = String(next1.title || "Movie").replace(/[<>"']/g, "");
    const cleanNext2 = String(next2.title || "Movie").replace(/[<>"']/g, "");
    const heroBgUrl = this.getSafeMediaUrl(m, true);
    const next1ImgUrl = this.getSafeMediaUrl(next1, true);
    const next2ImgUrl = this.getSafeMediaUrl(next2, true);

    const ratingNum = parseFloat(m.imdbRating || m.rating);
    const ratingVal = (!isNaN(ratingNum) && ratingNum > 0)
      ? ratingNum.toFixed(1)
      : (m.rating === "NEW" ? "8.8" : "7.4");
    const votesCount = m.voteCount || (m.year >= 2026 ? "460" : "1.2k");
    const genres = (Array.isArray(m.genres) && m.genres.length > 0)
      ? m.genres.slice(0, 6)
      : ["Action", "Adventure", "Thriller", "Drama"];

    return `
      <!-- Velvet Cinema Featured Hero Billboard -->
      <section class="hero-billboard cinecat-hero" id="hero-billboard-section">
        <img class="hero-backdrop-img" id="hero-backdrop-img" src="${heroBgUrl}" alt="${cleanHeroTitle}" onerror="handlePosterError(this, '${cleanHeroTitle}', '${m.year || 2026}')" />
        <button class="hero-arrow prev" id="hero-arrow-prev" title="Previous Movie" aria-label="Previous">‹</button>
        <button class="hero-arrow next" id="hero-arrow-next" title="Next Movie" aria-label="Next">›</button>

        <div class="hero-content" id="hero-content-box">
          <div class="hero-kicker">★ Featured • Daily Synced</div>
          <h1 class="hero-title cine-hero-title" id="hero-title">${m.title}</h1>

          <div class="hero-cine-meta" id="hero-cine-meta">
            <span class="tmdb-pill">
              <span class="tmdb-icon imdb-icon">IMDb</span>
              <span class="tmdb-score" id="hero-tmdb-score">${ratingVal}</span>
              <span class="tmdb-votes" id="hero-tmdb-votes">(${votesCount})</span>
            </span>
            <span class="meta-separator">•</span>
            <span class="hero-meta-year" id="hero-badge-year">${m.year || 2026}</span>
            <span class="meta-separator">•</span>
            <span class="hero-meta-lang" id="hero-badge-lang">${m.language || "Tamil"} Cinema</span>
          </div>

          <p class="hero-synopsis cine-hero-synopsis" id="hero-synopsis">${m.overview || ""}</p>
          <div class="hero-cast-row" id="hero-cast-row">${this.renderHeroCastHtml(m)}</div>

          <div class="hero-buttons cine-hero-buttons">
            <button class="btn-cine-play" id="hero-btn-play">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              <span>Play Now</span>
            </button>
            <button class="btn-cine-info" id="hero-btn-info">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>More Info</span>
            </button>
            <button class="btn-cine-download" id="hero-btn-download" title="Download Movie">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download</span>
            </button>
            <button class="btn-cine-icon" id="hero-btn-trailer" title="Watch Trailer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="17" y1="7" x2="22" y2="7"/></svg>
            </button>
            <button class="btn-cine-icon ${isSaved ? "in-list" : ""}" id="hero-btn-list" title="Add to My List">
              ${isSaved
                ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4A261" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
                : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`}
            </button>
          </div>

          <div class="cine-genre-tags" id="hero-genre-tags">
            ${genres.map(g => `<span class="cine-genre-tag" data-genre="${g}">${g}</span>`).join("")}
            <span class="cine-genre-tag more" data-genre="more">+ More</span>
          </div>
        </div>

        <!-- Stacked Upcoming Slide Preview Cards -->
        <div class="hero-preview-stack" id="hero-preview-stack">
          <div class="hero-preview-card" id="hero-prev-card-1" title="Next: ${cleanNext1}">
            <img src="${next1ImgUrl}" alt="${cleanNext1}" class="preview-card-img" id="hero-prev-img-1" onerror="handlePosterError(this, '${cleanNext1}', '${next1.year || 2026}')" />
            <div class="preview-card-overlay">
              <span class="preview-card-title" id="hero-prev-title-1">${next1.title}</span>
            </div>
          </div>
          <div class="hero-preview-card" id="hero-prev-card-2" title="Next: ${cleanNext2}">
            <img src="${next2ImgUrl}" alt="${cleanNext2}" class="preview-card-img" id="hero-prev-img-2" onerror="handlePosterError(this, '${cleanNext2}', '${next2.year || 2026}')" />
            <div class="preview-card-overlay">
              <span class="preview-card-title" id="hero-prev-title-2">${next2.title}</span>
            </div>
          </div>
        </div>

        <!-- 10 Indicator Dots for Daily Top 10 Releases -->
        <div class="hero-indicators" id="hero-indicators">
          ${this.heroCarouselMovies.map((_, i) => `<div class="hero-dot ${i === 0 ? "active" : ""}" data-index="${i}"></div>`).join("")}
        </div>
      </section>
    `;
  }

  bindHeroCarousel() {
    if (!this.heroCarouselMovies || this.heroCarouselMovies.length === 0) return;
    const section = document.getElementById("hero-billboard-section");
    if (!section) return;

    if (this.heroInterval) clearInterval(this.heroInterval);

    const updateSlide = (idx) => {
      this.currentHeroIndex = (idx + this.heroCarouselMovies.length) % this.heroCarouselMovies.length;
      const m = this.heroCarouselMovies[this.currentHeroIndex];
      if (!m) return;

      const heroImg = document.getElementById("hero-backdrop-img");
      if (heroImg) {
        delete heroImg.dataset.proxyTried;
        heroImg.onerror = () => handlePosterError(heroImg, m.title, m.year || 2026);
        heroImg.alt = m.title || "Movie";
        heroImg.src = this.getSafeMediaUrl(m, true);
      }

      const titleEl = document.getElementById("hero-title");
      if (titleEl) titleEl.textContent = m.title;

      const synEl = document.getElementById("hero-synopsis");
      if (synEl) synEl.textContent = m.overview || "";

      const castRowEl = document.getElementById("hero-cast-row");
      if (castRowEl) {
        castRowEl.innerHTML = this.renderHeroCastHtml(m);
        if (!Array.isArray(m.cast) || m.cast.length === 0 || typeof m.cast[0] === "string") {
          const slideIdx = this.currentHeroIndex;
          this.fetchMovieCredits(m).then(() => {
            if (this.currentHeroIndex === slideIdx) {
              const target = document.getElementById("hero-cast-row");
              if (target) target.innerHTML = this.renderHeroCastHtml(m);
            }
          });
        }
      }

      const scoreEl = document.getElementById("hero-tmdb-score");
      if (scoreEl) {
        const rNum = parseFloat(m.imdbRating || m.rating);
        scoreEl.textContent = (!isNaN(rNum) && rNum > 0)
          ? rNum.toFixed(1)
          : (m.rating === "NEW" ? "8.8" : "7.4");
      }

      const votesEl = document.getElementById("hero-tmdb-votes");
      if (votesEl) votesEl.textContent = `(${m.voteCount || (m.year >= 2026 ? "460" : "1.2k")})`;

      const yearEl = document.getElementById("hero-badge-year");
      if (yearEl) yearEl.textContent = m.year || 2026;

      const langEl = document.getElementById("hero-badge-lang");
      if (langEl) langEl.textContent = `${m.language || "Tamil"} Cinema`;

      // Update genre tags
      const genresEl = document.getElementById("hero-genre-tags");
      if (genresEl) {
        const genres = (Array.isArray(m.genres) && m.genres.length > 0)
          ? m.genres.slice(0, 6)
          : ["Action", "Adventure", "Thriller", "Drama"];
        genresEl.innerHTML = genres.map(g => `<span class="cine-genre-tag" data-genre="${g}">${g}</span>`).join("") + `<span class="cine-genre-tag more" data-genre="more">+ More</span>`;
      }

      // Update stacked preview cards
      const len = this.heroCarouselMovies.length;
      const n1 = this.heroCarouselMovies[(this.currentHeroIndex + 1) % len];
      const n2 = this.heroCarouselMovies[(this.currentHeroIndex + 2) % len];

      const pImg1 = document.getElementById("hero-prev-img-1");
      const pTitle1 = document.getElementById("hero-prev-title-1");
      if (pImg1 && n1) {
        delete pImg1.dataset.proxyTried;
        pImg1.onerror = () => handlePosterError(pImg1, n1.title, n1.year || 2026);
        pImg1.alt = n1.title || "Movie";
        pImg1.src = this.getSafeMediaUrl(n1, true);
      }
      if (pTitle1 && n1) pTitle1.textContent = n1.title;

      const pImg2 = document.getElementById("hero-prev-img-2");
      const pTitle2 = document.getElementById("hero-prev-title-2");
      if (pImg2 && n2) {
        delete pImg2.dataset.proxyTried;
        pImg2.onerror = () => handlePosterError(pImg2, n2.title, n2.year || 2026);
        pImg2.alt = n2.title || "Movie";
        pImg2.src = this.getSafeMediaUrl(n2, true);
      }
      if (pTitle2 && n2) pTitle2.textContent = n2.title;

      // Update dots
      document.querySelectorAll(".hero-dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === this.currentHeroIndex);
      });

      const isSaved = this.myList.includes(m.id);
      const listBtn = document.getElementById("hero-btn-list");
      if (listBtn) {
        listBtn.className = `btn-cine-icon ${isSaved ? "in-list" : ""}`;
        listBtn.innerHTML = isSaved
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4A261" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
      }
    };

    const firstHero = this.heroCarouselMovies[0];
    if (firstHero && (!Array.isArray(firstHero.cast) || firstHero.cast.length === 0 || typeof firstHero.cast[0] === "string")) {
      this.fetchMovieCredits(firstHero).then(() => {
        if (this.currentHeroIndex === 0) {
          const target = document.getElementById("hero-cast-row");
          if (target) target.innerHTML = this.renderHeroCastHtml(firstHero);
        }
      });
    }

    const nextSlide = () => updateSlide(this.currentHeroIndex + 1);
    const prevSlide = () => updateSlide(this.currentHeroIndex - 1);

    this.heroInterval = setInterval(nextSlide, 5000);

    section.addEventListener("mouseenter", () => {
      if (this.heroInterval) clearInterval(this.heroInterval);
    });
    section.addEventListener("mouseleave", () => {
      if (this.heroInterval) clearInterval(this.heroInterval);
      this.heroInterval = setInterval(nextSlide, 5000);
    });

    // Touch swipe support (Mobile, Tablet & Touchscreen Laptops)
    let touchStartX = 0;
    let touchStartY = 0;
    section.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches.length > 0) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
      if (this.heroInterval) clearInterval(this.heroInterval);
    }, { passive: true });

    section.addEventListener("touchend", (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;
      if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0) nextSlide();
        else prevSlide();
      }
      if (this.heroInterval) clearInterval(this.heroInterval);
      this.heroInterval = setInterval(nextSlide, 5000);
    }, { passive: true });

    const prevBtn = document.getElementById("hero-arrow-prev");
    const nextBtn = document.getElementById("hero-arrow-next");
    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); prevSlide(); });
    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); nextSlide(); });

    // Preview cards click to jump
    const card1 = document.getElementById("hero-prev-card-1");
    const card2 = document.getElementById("hero-prev-card-2");
    if (card1) card1.addEventListener("click", (e) => {
      e.stopPropagation();
      updateSlide(this.currentHeroIndex + 1);
    });
    if (card2) card2.addEventListener("click", (e) => {
      e.stopPropagation();
      updateSlide(this.currentHeroIndex + 2);
    });

    // Genre tags click
    section.addEventListener("click", (e) => {
      const tag = e.target.closest(".cine-genre-tag");
      if (tag && tag.dataset.genre) {
        const g = tag.dataset.genre;
        if (g === "more") {
          const lBar = document.getElementById("language-filter-bar");
          if (lBar) lBar.scrollIntoView({ behavior: "smooth" });
        } else {
          const sInput = document.getElementById("live-search-input");
          if (sInput) {
            sInput.value = g;
            this.triggerLiveSearch(g);
          }
        }
      }
    });

    document.querySelectorAll(".hero-dot").forEach(dot => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(dot.dataset.index, 10);
        if (!isNaN(idx)) updateSlide(idx);
      });
    });

    const btnPlay = document.getElementById("hero-btn-play");
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        const m = this.heroCarouselMovies[this.currentHeroIndex];
        if (m) this.player.open(m, "movie");
      });
    }

    const btnDl = document.getElementById("hero-btn-download");
    if (btnDl) {
      btnDl.addEventListener("click", () => {
        const m = this.heroCarouselMovies[this.currentHeroIndex];
        if (m) this.openDownloadModal(m);
      });
    }

    const btnTrailer = document.getElementById("hero-btn-trailer");
    if (btnTrailer) {
      btnTrailer.addEventListener("click", () => {
        const m = this.heroCarouselMovies[this.currentHeroIndex];
        if (m) this.player.open(m, "trailer");
      });
    }

    const btnInfo = document.getElementById("hero-btn-info");
    if (btnInfo) {
      btnInfo.addEventListener("click", () => {
        const m = this.heroCarouselMovies[this.currentHeroIndex];
        if (m) this.openDetailModal(m);
      });
    }

    const btnList = document.getElementById("hero-btn-list");
    if (btnList) {
      btnList.addEventListener("click", () => {
        const m = this.heroCarouselMovies[this.currentHeroIndex];
        if (m) {
          this.toggleMyList(m.id);
          updateSlide(this.currentHeroIndex);
        }
      });
    }
  }

    renderTamilSections(container) {
    const byGenre = (arr) => (this.activeGenre && this.activeGenre !== "All")
      ? arr.filter(m => (m.genres || []).includes(this.activeGenre))
      : arr;
    const allTamilList = byGenre(this.dedupeMovies(this.catalog.filter(m => m.language === "Tamil")));
    // Sort Tamil movies by year (latest 2026/2025 first) then rating
    const sortedTamil = [...allTamilList].sort((a, b) => {
      if ((b.year || 0) !== (a.year || 0)) return (b.year || 0) - (a.year || 0);
      return (b.rating || 0) - (a.rating || 0);
    });

    const tamilHeroMovies = (this.dashboardData && this.dashboardData.tamil_2026 && this.dashboardData.tamil_2026.length > 0)
      ? this.dedupeMovies(this.dashboardData.tamil_2026.filter(m => (m.backdrop || m.poster))).slice(0, 10)
      : sortedTamil.slice(0, 10);
    const latestTamil = sortedTamil.slice(0, 6);

    const tamil2026 = byGenre(this.dedupeMovies(
      (this.dashboardData && this.dashboardData.tamil_2026 && this.dashboardData.tamil_2026.length > 0)
        ? this.dashboardData.tamil_2026
        : this.catalog.filter(m => m.language === "Tamil" && m.year === 2026)
    ));

    const tamil2025 = byGenre(this.dedupeMovies(
      (this.dashboardData && this.dashboardData.tamil_2025 && this.dashboardData.tamil_2025.length > 0)
        ? this.dashboardData.tamil_2025
        : this.catalog.filter(m => m.language === "Tamil" && m.year === 2025)
    ));

    const tamil2024 = byGenre(this.dedupeMovies(
      (this.dashboardData && this.dashboardData.tamil_2024 && this.dashboardData.tamil_2024.length > 0)
        ? this.dashboardData.tamil_2024
        : this.catalog.filter(m => m.language === "Tamil" && m.year === 2024)
    ));

    const allTamil = allTamilList;

    container.innerHTML = `
      <!-- Dedicated Tamil Hero Carousel -->
      ${this.setupHeroCarousel(tamilHeroMovies)}

      <!-- Cinecat Top 10 Section (Screenshot 2) -->
      <section class="top10-section">
        <div class="top10-header-row">
          <div class="top10-title-wrap">
            <h2 class="top10-heading">Top 10</h2>
            <div class="top10-filter-pills" id="top10-tamil-pills">
              <button class="top10-pill active" data-tab="movies">Movies</button>
              <button class="top10-pill" data-tab="theatre">Theatrical</button>
              <button class="top10-pill" data-tab="picks">Editor Picks</button>
            </div>
          </div>
          <a href="#tamil" class="top10-view-more">View more <span class="view-more-arrow">→</span></a>
        </div>
        <div class="cards-carousel top10-carousel" id="top10-tamil-carousel">
          ${sortedTamil.slice(0, 10).map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <div class="category-header-wrap" style="padding: 16px 4% 0;">
        <h1 style="font-size: 28px; font-weight: 800; color: #fff; margin-bottom: 6px;">Tamil Cinema (தமிழ்)</h1>
        <p style="color: #9ca3af; font-size: 14px; margin: 0;">Stream & Download Latest 2026, 2025, and 2024 Tamil Blockbusters in 1080p Ultra HD</p>
      </div>

      <!-- 🔥 JUST ADDED • LATEST TAMIL BLOCKBUSTERS -->
      <section class="content-row">
        <div class="row-header">
          <h2>🔥 Just Added • Latest Tamil Blockbusters</h2>
          <span class="row-subtitle">Hottest theatrical & streaming releases in Ultra HD</span>
        </div>
        <div class="cards-carousel">
          ${latestTamil.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 2026 Tamil -->
      ${tamil2026.length > 0 ? `
      <section class="content-row">
        <div class="row-header">
          <h2>🌟 2026 Tamil Cinema</h2>
          <span class="row-subtitle">Newest theatrical premieres & 2026 releases</span>
        </div>
        <div class="cards-carousel">
          ${tamil2026.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- 2025 Tamil -->
      ${tamil2025.length > 0 ? `
      <section class="content-row">
        <div class="row-header">
          <h2>🎬 2025 Tamil Hits</h2>
          <span class="row-subtitle">Blockbusters of 2025: Coolie, Xtreme, Flashback</span>
        </div>
        <div class="cards-carousel">
          ${tamil2025.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- ⚔️ Multi-Audio Series & TV Shows -->
      <section class="content-row">
        <div class="row-header">
          <h2>⚔️ Multi-Audio Series & TV Shows</h2>
          <span class="row-subtitle">Game of Thrones, House of the Dragon in Tamil & English Multi-Audio</span>
        </div>
        <div class="cards-carousel">
          ${this.catalog.filter(m => m.mediaType === "tv").map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- All Tamil -->
      <section class="content-row">
        <div class="row-header">
          <h2>🔥 Complete Tamil Collection (${allTamil.length})</h2>
          <span class="row-subtitle">Browse full library of Tamil movies</span>
        </div>
        <div class="cards-grid">
          ${allTamil.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>
    `;

    this.bindHeroCarousel();
    this.bindCardEvents();
  }

  renderPremiereCard(movie) {
    if (!movie) return "";
    this.registerMovie(movie);
    const backdropSrc = this.getSafeMediaUrl(movie, true);
    const cleanTitle = String(movie.title || "Movie").replace(/[<>"']/g, "");
    const ratingNum = parseFloat(movie.imdbRating || movie.rating);
    const ratingText = (!isNaN(ratingNum) && ratingNum > 0)
      ? `IMDb ${ratingNum.toFixed(1)}`
      : (movie.rating === "NEW" || (movie.year && movie.year >= 2026) ? "NEW RELEASE" : "4K UHD");
    const qualityTag = ((movie.qualities && movie.qualities[0]) || "4K UHD").toUpperCase();

    return `
      <div class="premiere-card" data-id="${movie.id}">
        <div class="premiere-poster-wrap">
          <img src="${backdropSrc}" alt="${cleanTitle}" loading="lazy" onerror="handlePosterError(this, '${cleanTitle}', '${movie.year || 2026}')" />
        </div>
        <div class="premiere-meta-col">
          <div class="premiere-badges">
            <span class="premiere-pill">${movie.language || "Cinema"}</span>
            <span class="premiere-pill premiere-pill--gold">${ratingText}</span>
            <span class="premiere-pill premiere-pill--gold">${qualityTag}</span>
          </div>
          <h3 class="premiere-title" title="${cleanTitle}">${movie.title}</h3>
          <p class="premiere-sub">${movie.overview || `${movie.title} (${movie.year || 2026}) • Now streaming on Movieshub.`}</p>
          <div class="premiere-footer">
            <span class="row-subtitle">${movie.year || 2026} • ${movie.duration || "2h 20m"}</span>
            <button type="button" class="premiere-watch-btn">
              <span class="material-symbols-outlined" aria-hidden="true">play_circle</span>
              <span>Watch</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  renderAllLanguagesHome(container) {
    // Sort weight prioritizing newest releaseDate, year (2026/2025), and valid rating
    const getSortScore = (m) => {
      const y = m.year || 2024;
      const rel = String(m.releaseDate || m.release_date || "");
      const relDays = /^\d{4}-\d{2}-\d{2}$/.test(rel)
        ? (Math.floor(Date.parse(rel) / 86400000) || (y * 366))
        : (y * 366);
      const r = (typeof m.rating === "number" && !isNaN(m.rating))
        ? m.rating
        : (m.rating === "NEW" ? 8.5 : parseFloat(m.rating) || 7.0);
      const idBoost = m.moviesdaFileId ? 30 : 0;
      return y * 1000000 + relDays * 10 + r + idBoost;
    };
    const sortByLatest = (arr) => [...arr].sort((a, b) => getSortScore(b) - getSortScore(a));

    const byGenre = (arr) => (this.activeGenre && this.activeGenre !== "All")
      ? arr.filter(m => (m.genres || []).includes(this.activeGenre))
      : arr;

    const sortedCatalog = sortByLatest(byGenre(this.dedupeMovies([...this.catalog]
      .filter(m => (m.backdrop || m.poster)))));

    // Dynamic Top 10 Blockbusters for Auto-Rotating Hero Billboard
    let heroCandidates = [];
    if (this.dashboardData?.hero && Array.isArray(this.dashboardData.hero) && this.dashboardData.hero.length > 0) {
      heroCandidates = this.dashboardData.hero.filter(m => (m.backdrop || m.poster));
    } else if (this.dashboardData?.trending && Array.isArray(this.dashboardData.trending) && this.dashboardData.trending.length > 0) {
      heroCandidates = this.dashboardData.trending.filter(m => (m.backdrop || m.poster));
    } else if (this.dashboardData?.latest_six && Array.isArray(this.dashboardData.latest_six) && this.dashboardData.latest_six.length > 0) {
      heroCandidates = this.dashboardData.latest_six.filter(m => (m.backdrop || m.poster));
    }
    heroCandidates = [...(this.dashboardData?.latest_six || []).slice(0, 4), ...heroCandidates, ...sortedCatalog];
    const cleanHeroList = byGenre(this.dedupeMovies(heroCandidates)).slice(0, 10);
    const top5Imdb = cleanHeroList;

    // Fresh Latest Releases across all languages (sorted newest releaseDate first, >= 2025 only)
    const dashLatestSix = (this.dashboardData && Array.isArray(this.dashboardData.latest_six) && this.dashboardData.latest_six.length > 0)
      ? this.dashboardData.latest_six.filter(m => (m.year || 2026) >= 2025)
      : [];
    const latestPool = [
      ...dashLatestSix,
      ...(this.dashboardData?.tamil_2026 || []),
      ...sortedCatalog.filter(m => (m.year || 0) >= 2025)
    ].filter(m => (m.year || 2026) >= 2025);
    const latestSix = sortByLatest(byGenre(this.dedupeMovies(latestPool))).slice(0, 12);
    const premierePicks = (latestSix.length >= 2 ? latestSix : sortedCatalog).slice(0, 2);

    const tamil2026 = sortByLatest(byGenre(this.dedupeMovies(
      (this.dashboardData && this.dashboardData.tamil_2026 && this.dashboardData.tamil_2026.length > 0)
        ? [...this.dashboardData.tamil_2026, ...this.catalog.filter(m => m.language === "Tamil" && m.year === 2026)]
        : this.catalog.filter(m => m.language === "Tamil" && m.year === 2026)
    )));

    const tamil2025 = sortByLatest(byGenre(this.dedupeMovies(
      (this.dashboardData && this.dashboardData.tamil_2025 && this.dashboardData.tamil_2025.length > 0)
        ? this.dashboardData.tamil_2025
        : this.catalog.filter(m => m.language === "Tamil" && m.year === 2025)
    )));

    const top10 = byGenre(this.dedupeMovies(this.catalog.filter(m => m.trendingRank || m.rating >= 8.0))).slice(0, 10);
    const tamilMovies = sortByLatest(byGenre(this.dedupeMovies(this.catalog.filter(m => m.language === "Tamil"))));
    const englishMovies = sortByLatest(byGenre(this.dedupeMovies(this.catalog.filter(m => m.language === "English"))));
    const hindiMovies = sortByLatest(byGenre(this.dedupeMovies(this.catalog.filter(m => m.language === "Hindi"))));
    const teluguMovies = sortByLatest(byGenre(this.dedupeMovies(this.catalog.filter(m => m.language === "Telugu"))));
    const malayalamMovies = sortByLatest(byGenre(this.dedupeMovies(this.catalog.filter(m => m.language === "Malayalam"))));

    container.innerHTML = `
      <!-- Velvet Cinema Featured Hero Billboard -->
      ${this.setupHeroCarousel(top5Imdb)}

      <!-- Velvet Tonight's Premiere Dual Spotlight -->
      ${premierePicks.length > 0 ? `
      <section class="premiere-section">
        <div class="row-header">
          <h2>🎬 Tonight's Premiere</h2>
          <span class="row-subtitle">Curated Velvet Cinema spotlight • 4K Ultra HD</span>
        </div>
        <div class="premiere-grid">
          ${premierePicks.map(m => this.renderPremiereCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- Just Added • Latest Releases (6-Column Velvet Grid) -->
      ${latestSix.length > 0 ? `
      <section class="content-row">
        <div class="row-header">
          <h2>🔥 Just Added • Latest Releases</h2>
          <span class="row-subtitle">Synced live from IMDb &amp; TMDB • ${latestSix.length} Fresh Titles</span>
        </div>
        <div class="velvet-just-added-grid">
          ${latestSix.slice(0, 6).map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- Velvet Top 10 Section -->
      <section class="top10-section">
        <div class="top10-header-row">
          <div class="top10-title-wrap">
            <h2 class="top10-heading">Top 10</h2>
            <div class="top10-filter-pills" id="top10-main-pills">
              <button class="top10-pill active" data-tab="movies">Movies</button>
              <button class="top10-pill" data-tab="tv">TV Shows</button>
              <button class="top10-pill" data-tab="picks">Editor Picks</button>
            </div>
          </div>
          <a href="#movies" class="top10-view-more">View more <span class="view-more-arrow">→</span></a>
        </div>
        <div class="cards-carousel top10-carousel" id="top10-main-carousel">
          ${top10.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 2. CONTINUE WATCHING -->
      ${this.continueWatching.length > 0 ? `
      <section class="content-row">
        <div class="row-header">
          <h2>▶️ Continue Watching</h2>
          <span class="row-subtitle">Resume your recent playback on this device</span>
        </div>
        <div class="cards-carousel">
          ${this.continueWatching.map(m => this.renderContinueWatchingCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- 3. 2026 TAMIL CINEMA -->
      ${tamil2026.length > 0 ? `
      <section class="content-row">
        <div class="row-header">
          <h2>🌟 2026 Tamil Cinema</h2>
          <span class="row-subtitle">Newest theatrical premieres &amp; 2026 releases</span>
        </div>
        <div class="cards-carousel">
          ${tamil2026.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- 4. 2025 TAMIL HITS -->
      ${tamil2025.length > 0 ? `
      <section class="content-row">
        <div class="row-header">
          <h2>🎬 2025 Tamil Hits</h2>
          <span class="row-subtitle">Blockbusters of 2025: Coolie, Xtreme, Flashback</span>
        </div>
        <div class="cards-carousel">
          ${tamil2025.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- 5. WORLD TV & MULTI-AUDIO SERIES (Game of Thrones, House of the Dragon) -->
      <section class="content-row">
        <div class="row-header">
          <h2>⚔️ World TV &amp; Multi-Audio Series</h2>
          <button class="view-all-lang-btn" data-view-jump="shows">View All Shows →</button>
        </div>
        <div class="cards-carousel">
          ${this.catalog.filter(m => m.mediaType === "tv" && !m.isAnime).slice(0, 20).map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 5b. ANIME SERIES -->
      ${((this.dashboardData?.anime && this.dashboardData.anime.length > 0) || this.catalog.some(m => m.isAnime)) ? `
      <section class="content-row">
        <div class="row-header">
          <h2>✨ Trending Anime Series</h2>
          <button class="view-all-lang-btn" data-view-jump="anime">View All Anime →</button>
        </div>
        <div class="cards-carousel">
          ${(this.dashboardData?.anime && this.dashboardData.anime.length > 0 ? this.dashboardData.anime : this.catalog.filter(m => m.isAnime)).slice(0, 18).map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>` : ""}

      <!-- 6. TOP 10 IN MOVIESHUB TODAY -->
      <section class="content-row">
        <div class="row-header">
          <h2>🏆 Top 10 in Movieshub Today</h2>
          <span class="row-subtitle">Most streamed cinema blockbusters</span>
        </div>
        <div class="cards-carousel">
          ${top10.map((m, idx) => this.renderTop10Card(m, idx + 1)).join("")}
        </div>
      </section>

      <!-- 7. TAMIL BLOCKBUSTERS (ALL) -->
      <section class="content-row">
        <div class="row-header">
          <h2>🔴 Tamil Cinema (தமிழ்)</h2>
          <button class="view-all-lang-btn" data-lang="tamil">View All Tamil (${tamilMovies.length}) →</button>
        </div>
        <div class="cards-carousel">
          ${tamilMovies.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 8. HOLLYWOOD & GLOBAL HITS -->
      <section class="content-row">
        <div class="row-header">
          <h2>🔵 Hollywood &amp; Global Hits</h2>
          <button class="view-all-lang-btn" data-lang="english">View All English (${englishMovies.length}) →</button>
        </div>
        <div class="cards-carousel">
          ${englishMovies.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 9. HINDI CINEMA -->
      <section class="content-row">
        <div class="row-header">
          <h2>🟠 Bollywood &amp; Hindi Cinema (हिंदी)</h2>
          <button class="view-all-lang-btn" data-lang="hindi">View All Hindi (${hindiMovies.length}) →</button>
        </div>
        <div class="cards-carousel">
          ${hindiMovies.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 10. TELUGU BLOCKBUSTERS -->
      <section class="content-row">
        <div class="row-header">
          <h2>🌸 Tollywood &amp; Telugu Hits (తెలుగు)</h2>
          <button class="view-all-lang-btn" data-lang="telugu">View All Telugu (${teluguMovies.length}) →</button>
        </div>
        <div class="cards-carousel">
          ${teluguMovies.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>

      <!-- 11. MALAYALAM MASTERPIECES -->
      <section class="content-row">
        <div class="row-header">
          <h2>🟣 Mollywood &amp; Malayalam Cinema (മലയാളം)</h2>
          <button class="view-all-lang-btn" data-lang="malayalam">View All Malayalam (${malayalamMovies.length}) →</button>
        </div>
        <div class="cards-carousel">
          ${malayalamMovies.map(m => this.renderMovieCard(m)).join("")}
        </div>
      </section>
    `;

    this.bindHeroCarousel();

    // View All buttons
    container.querySelectorAll(".view-all-lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.viewJump) {
          this.switchView(btn.dataset.viewJump);
          return;
        }
        const lang = btn.dataset.lang;
        this.switchLanguage(lang);
      });
    });

    this.bindCardEvents();
  }

  renderMovieCard(movie) {
    if (movie) {
      this.registerMovie(movie);
    }
    const isSaved = this.myList.includes(movie.id);
    const posterSrc = this.getSafeMediaUrl(movie, false);
    const cleanTitle = (movie.title || "Movie").replace(/[<>"']/g, "");
    const displayTitle = this.searchQuery ? this.searchEngine.highlightMatch(movie.title, this.searchQuery) : movie.title;
    const isAnimeCard = Boolean(movie.isAnime || ((movie.genres || []).includes("Animation") && movie.mediaType === "tv"));
    const isTvCard = Boolean(movie.mediaType === "tv" || movie.isTv);
    const typeBadgeHtml = isAnimeCard
      ? `<span class="card-type-badge anime">ANIME</span>`
      : (isTvCard ? `<span class="card-type-badge tv">SHOW</span>` : "");

    return `
      <div class="movie-card" data-id="${movie.id}">
        <div class="card-media">
          <img class="card-img" src="${posterSrc}" alt="${cleanTitle}" loading="lazy" onerror="handlePosterError(this, '${cleanTitle}', '${movie.year || 2026}')" />
          <span class="card-lang-badge">${movie.language}</span>
          ${typeBadgeHtml}
          <span class="card-quality-badge ${((movie.qualities && movie.qualities.some(q => q.toLowerCase().includes("theatre") || q.toLowerCase().includes("pre-hd"))) || movie.isTheatrePrint) ? "theatre" : ""}">${((movie.qualities && movie.qualities.some(q => q.toLowerCase().includes("theatre") || q.toLowerCase().includes("pre-hd"))) || movie.isTheatrePrint) ? "THEATRE PRINT" : ((movie.qualities && movie.qualities[0]) || "4K")}</span>
          
          <div class="card-media-overlay">
            <div class="card-actions">
              <button class="card-btn-play" title="Play Movie (1-Click)">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </button>
              <button class="card-btn-download" title="Download Movie">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </button>
              <button class="card-btn-list ${isSaved ? "in-list" : ""}" title="${isSaved ? "Remove from List" : "Add to List"}">
                ${isSaved
                  ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4A261" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
                  : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
                }
              </button>
              <button class="card-btn-info" title="More Info">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Title, Year and IMDb Rating ALWAYS visible underneath poster -->
        <div class="card-info-permanent">
          <h3 class="card-title-permanent" title="${movie.title}">${displayTitle}</h3>
          <div class="card-meta-permanent">
            <span class="card-meta-year">${movie.year || "2026"}</span>
            <span class="card-meta-lang">${movie.language}</span>
            <span class="card-meta-rating"><span class="imdb-mini">IMDb</span> ${(parseFloat(movie.imdbRating || movie.rating) > 0) ? parseFloat(movie.imdbRating || movie.rating).toFixed(1) : ((movie.rating === "NEW" || (movie.year && movie.year >= 2026)) ? "NEW" : "7.5")}</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= CONTINUE WATCHING CARD ================= */
  renderContinueWatchingCard(item) {
    const bannerSrc = this.getSafeMediaUrl(item, true);
    const cleanTitle = (item.title || "Movie").replace(/[<>"']/g, "");
    const progress = item.progressPercent || 30;

    return `
      <div class="continue-card" data-id="${item.id}">
        <div class="continue-media">
          <img class="continue-img" src="${bannerSrc}" alt="${cleanTitle}" loading="lazy" onerror="handlePosterError(this, '${cleanTitle}', '${item.year || 2026}')" />
          <button class="continue-remove-btn" title="Remove from Continue Watching" data-remove-id="${item.id}">✕</button>
          <div class="continue-play-overlay">
            <div class="continue-play-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
          </div>
          <div class="continue-progress-track">
            <div class="continue-progress-fill" style="width: ${progress}%;"></div>
          </div>
        </div>
        <div class="continue-details">
          <h4 class="continue-title" title="${item.title}">${item.title}</h4>
          <div class="continue-meta">
            <span>${item.language} • ${item.year}</span>
            <span style="color:#F4A261;font-weight:700;">${progress}% Watched</span>
          </div>
        </div>
      </div>
    `;
  }

  renderTop10Card(movie, rank) {
    const posterSrc = this.getSafeMediaUrl(movie, false);
    const cleanTitle = (movie.title || "Movie").replace(/[<>"']/g, "");

    return `
      <div class="top10-item" data-id="${movie.id}">
        <span class="top10-rank">${rank}</span>
        <div class="top10-media">
          <img src="${posterSrc}" alt="${cleanTitle}" loading="lazy" onerror="handlePosterError(this, '${cleanTitle}', '${movie.year || 2026}')" />
          <span class="card-lang-badge">${movie.language}</span>
          <button class="top10-play-btn" title="Play Movie (1-Click)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </button>
        </div>
        <div class="top10-title">${movie.title}</div>
      </div>
    `;
  }

  /* ================= 1-CLICK INSTANT PLAY CARD EVENT BINDINGS ================= */
  bindCardEvents(container = document.getElementById("main-content-area")) {
    if (!container) return;
    // Premiere Spotlight Cards -> 1-Click Instant Play
    container.querySelectorAll(".premiere-card").forEach(card => {
      const id = card.dataset.id;
      const movie = this.getMovieById(id, card);
      if (!movie) return;

      const watchBtn = card.querySelector(".premiere-watch-btn");
      if (watchBtn) {
        watchBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.player.open(movie, "movie");
        });
      }
      card.addEventListener("click", () => {
        this.player.open(movie, "movie");
      });
    });

    // Continue Watching Cards -> 1-Click Instant Play
    container.querySelectorAll(".continue-card").forEach(card => {
      const id = card.dataset.id;
      const removeBtn = card.querySelector(".continue-remove-btn");
      if (removeBtn) {
        removeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const remId = removeBtn.dataset.removeId;
          this.removeFromContinueWatching(remId);
        });
      }

      card.addEventListener("click", () => {
        let movie = this.catalog.find(m => m.id === id || String(m.tmdbId) === String(id));
        if (!movie) {
          const cw = this.continueWatching.find(m => m.id === id);
          if (cw) movie = cw;
        }
        if (movie) {
          this.player.open(movie, "movie");
        }
      });
    });

    // Movie Cards -> 1-Click Instant Play on card click!
    container.querySelectorAll(".movie-card").forEach(card => {
      const id = card.dataset.id;
      const movie = this.getMovieById(id, card);
      if (!movie) return;

      const playBtn = card.querySelector(".card-btn-play");
      if (playBtn) {
        playBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.player.open(movie, "movie");
        });
      }

      const dlBtn = card.querySelector(".card-btn-download");
      if (dlBtn) {
        dlBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.openDownloadModal(movie);
        });
      }

      const listBtn = card.querySelector(".card-btn-list");
      if (listBtn) {
        listBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.toggleMyList(movie.id);
          this.renderMainContent();
        });
      }

      const infoBtn = card.querySelector(".card-btn-info");
      if (infoBtn) {
        infoBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.openDetailModal(movie);
        });
      }

      // 1-Click Instant Play: Clicking the card or poster directly launches playback!
      card.addEventListener("click", () => {
        this.player.open(movie, "movie");
      });
    });

    // Top 10 items -> 1-Click Instant Play
    container.querySelectorAll(".top10-item").forEach(item => {
      const id = item.dataset.id;
      const movie = this.getMovieById(id, item);
      if (!movie) return;

      const playBtn = item.querySelector(".top10-play-btn");
      if (playBtn) {
        playBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.player.open(movie, "movie");
        });
      }

      item.addEventListener("click", () => {
        this.player.open(movie, "movie");
      });
    });
  }

  /* ================= MOVIE DETAIL MODAL ================= */
  openDetailModal(movie) {
    const modal = document.getElementById("movie-detail-modal");
    if (!modal) return;

    const isSaved = this.myList.includes(movie.id);
    const bannerBg = this.getSafeMediaUrl(movie, true);
    const hasInitialCast = Array.isArray(movie.cast) && movie.cast.length > 0;

    modal.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop"></div>
      <div class="modal-box">
        <button class="modal-close" id="modal-close" title="Close">✕</button>
        <div class="modal-banner" style="background-image: linear-gradient(to top, #110D0F 5%, rgba(17, 13, 15, 0.45) 60%, rgba(17, 13, 15, 0.85) 100%), url('${bannerBg}');">
          <div class="modal-banner-info">
            <span class="badge-lang">${movie.language} Cinema</span>
            <h1 class="modal-title">${movie.title}</h1>
            <div class="modal-banner-btns">
              <button class="btn-main-play" id="modal-play-btn">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                <span>Play Movie</span>
              </button>
              <button class="btn-main-info" id="modal-download-btn" style="background:#6FD8CC;color:#06221e;font-weight:800;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>Download</span>
              </button>
              <button class="btn-main-info" id="modal-trailer-btn" style="background:rgba(255,255,255,0.15);color:#fff;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>
                <span>Trailer</span>
              </button>
              <button class="btn-main-watchlist ${isSaved ? "in-list" : ""}" id="modal-watchlist-btn">
                ${isSaved ? "✓ In Watchlist" : "+ Add to Watchlist"}
              </button>
            </div>
          </div>
        </div>

        <div class="modal-nav-tabs" id="modal-nav-tabs" role="tablist">
          <button type="button" class="modal-nav-tab active" data-tab="about" role="tab" aria-selected="true">About</button>
          <button type="button" class="modal-nav-tab" data-tab="cast" role="tab" aria-selected="false">Cast</button>
          <button type="button" class="modal-nav-tab" data-tab="similar" role="tab" aria-selected="false">More like this</button>
        </div>

        <div class="modal-body">
          <div class="modal-body-left" id="modal-about-left">
            <div class="modal-tags">
              <span class="tag-match">${movie.match || "98% Match"}</span>
              <span class="tag-year">${movie.year || 2026}</span>
              ${(parseFloat(movie.imdbRating || movie.rating) > 0)
                ? `<span class="tag-rating" style="background:rgba(245,197,24,0.18);border:1px solid #f5c518;color:#f5c518;padding:2px 8px;border-radius:4px;font-weight:800;font-size:12px;">IMDb ★ ${parseFloat(movie.imdbRating || movie.rating).toFixed(1)}</span>`
                : (movie.rating === 'NEW' || (movie.year && movie.year >= 2026)
                  ? `<span class="tag-rating" style="background:rgba(59,130,246,0.2);border:1px solid #3b82f6;color:#60a5fa;padding:2px 8px;border-radius:4px;font-weight:700;font-size:12px;">🆕 New Release</span>`
                  : `<span class="tag-rating" style="background:rgba(245,197,24,0.18);border:1px solid #f5c518;color:#f5c518;padding:2px 8px;border-radius:4px;font-weight:800;font-size:12px;">IMDb ★ ${movie.rating || '7.5'}</span>`
                )
              }
              <span class="tag-maturity">${movie.maturity || "U/A 16+"}</span>
              <span class="tag-duration">${movie.duration || "2h 30m"}</span>
              <span class="tag-quality">4K Ultra HD</span>
              <span class="tag-sound">Dolby Atmos</span>
            </div>

            <p class="modal-desc" id="modal-overview-text">${movie.overview}</p>
          </div>

          <div class="modal-body-right" id="modal-about-right">
            <div class="meta-row">
              <span class="meta-label">Language:</span>
              <span class="meta-value">${movie.language} ${movie.nativeTitle ? `(${movie.nativeTitle})` : ""}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Genres:</span>
              <span class="meta-value" id="modal-genres-value">${(movie.genres || []).join(", ")}</span>
            </div>
            <div class="meta-row" id="modal-director-row" style="${movie.director ? "" : "display:none;"}">
              <span class="meta-label">Director:</span>
              <span class="meta-value" id="modal-director-value">${movie.director || ""}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Rating:</span>
              <span class="meta-value" style="color:#6FD8CC;font-weight:700;">★ ${movie.rating} / 10</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Curator:</span>
              <span class="meta-value" style="color:#F4A261;font-weight:700;">Created by Prem</span>
            </div>
          </div>

          <div class="modal-cast-section" id="modal-cast-section">
            <div class="modal-cast-heading">
              <div class="modal-cast-title-wrap">
                <h4>Cast</h4>
                <span class="modal-cast-sub" id="modal-cast-sub">${hasInitialCast ? `${movie.cast.length} people` : "Loading cast..."}</span>
              </div>
              <div class="cast-scroll-controls">
                <button type="button" class="cast-scroll-btn" id="modal-cast-prev" aria-label="Scroll cast left">&#8592;</button>
                <button type="button" class="cast-scroll-btn" id="modal-cast-next" aria-label="Scroll cast right">&#8594;</button>
              </div>
            </div>
            <div class="cast-grid" id="modal-cast-grid">
              ${this.renderModalCastGridHtml(movie, !hasInitialCast)}
            </div>
          </div>

          <div class="modal-similar-section" id="modal-similar-section" style="display:none;">
            <div class="modal-cast-heading">
              <div class="modal-cast-title-wrap">
                <h4>More Like This</h4>
                <span class="modal-cast-sub">Similar ${movie.language || ""} &amp; genre picks</span>
              </div>
            </div>
            <div class="modal-similar-grid" id="modal-similar-grid"></div>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    const similarPool = this.catalog
      .filter(m => m && m.id !== movie.id && m.title !== movie.title && (m.language === movie.language || (m.genres || []).some(g => (movie.genres || []).includes(g))))
      .slice(0, 8);
    const similarGrid = document.getElementById("modal-similar-grid");
    if (similarGrid) {
      similarGrid.innerHTML = similarPool.length > 0
        ? similarPool.map(sim => {
          const cleanSimTitle = String(sim.title || "Movie").replace(/[<>"']/g, "");
          return `
          <div class="modal-similar-card" data-sim-id="${sim.id}">
            <img src="${this.getSafeMediaUrl(sim, false)}" alt="${cleanSimTitle}" loading="lazy" onerror="handlePosterError(this, '${cleanSimTitle}', '${sim.year || 2026}')" />
            <div class="modal-similar-title">${sim.title}</div>
            <div class="modal-similar-sub">${sim.year || 2026} &bull; ${sim.language || "Cinema"}</div>
          </div>
        `;
        }).join("")
        : `<div class="cast-empty-note">More titles coming soon.</div>`;
      similarGrid.querySelectorAll(".modal-similar-card").forEach(cardEl => {
        cardEl.addEventListener("click", () => {
          const target = this.getMovieById(cardEl.dataset.simId);
          if (target) this.openDetailModal(target);
        });
      });
    }

    const castPrevBtn = document.getElementById("modal-cast-prev");
    const castNextBtn = document.getElementById("modal-cast-next");
    const castGridEl = document.getElementById("modal-cast-grid");
    if (castPrevBtn && castGridEl) {
      castPrevBtn.addEventListener("click", () => castGridEl.scrollBy({ left: -340, behavior: "smooth" }));
    }
    if (castNextBtn && castGridEl) {
      castNextBtn.addEventListener("click", () => castGridEl.scrollBy({ left: 340, behavior: "smooth" }));
    }

    const navTabs = document.getElementById("modal-nav-tabs");
    const aboutLeftEl = document.getElementById("modal-about-left");
    const aboutRightEl = document.getElementById("modal-about-right");
    const castSecEl = document.getElementById("modal-cast-section");
    const similarSecEl = document.getElementById("modal-similar-section");
    if (navTabs) {
      navTabs.querySelectorAll(".modal-nav-tab").forEach(tabBtn => {
        tabBtn.addEventListener("click", () => {
          navTabs.querySelectorAll(".modal-nav-tab").forEach(b => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          tabBtn.classList.add("active");
          tabBtn.setAttribute("aria-selected", "true");
          const tab = tabBtn.dataset.tab;
          if (tab === "about") {
            if (aboutLeftEl) aboutLeftEl.style.display = "";
            if (aboutRightEl) aboutRightEl.style.display = "";
            if (castSecEl) castSecEl.style.display = "";
            if (similarSecEl) similarSecEl.style.display = "none";
          } else if (tab === "cast") {
            if (aboutLeftEl) aboutLeftEl.style.display = "none";
            if (aboutRightEl) aboutRightEl.style.display = "none";
            if (castSecEl) castSecEl.style.display = "";
            if (similarSecEl) similarSecEl.style.display = "none";
          } else if (tab === "similar") {
            if (aboutLeftEl) aboutLeftEl.style.display = "none";
            if (aboutRightEl) aboutRightEl.style.display = "none";
            if (castSecEl) castSecEl.style.display = "none";
            if (similarSecEl) similarSecEl.style.display = "";
          }
        });
      });
    }

    this.fetchMovieCredits(movie).then(credits => {
      if (modal.classList.contains("hidden")) return;
      const grid = document.getElementById("modal-cast-grid");
      const sub = document.getElementById("modal-cast-sub");
      const dirRow = document.getElementById("modal-director-row");
      const dirVal = document.getElementById("modal-director-value");
      const overviewEl = document.getElementById("modal-overview-text");
      const genresEl = document.getElementById("modal-genres-value");
      if (grid) grid.innerHTML = this.renderModalCastGridHtml(movie, false);
      if (sub && Array.isArray(movie.cast) && movie.cast.length > 0) sub.textContent = `${movie.cast.length} people`;
      else if (sub) sub.textContent = "Cast details";
      if (credits?.director && dirRow && dirVal) {
        dirVal.textContent = credits.director;
        dirRow.style.display = "flex";
      }
      if (credits?.overview && overviewEl && (!overviewEl.textContent || credits.overview.length > overviewEl.textContent.length)) {
        overviewEl.textContent = credits.overview;
      }
      if (Array.isArray(credits?.genres) && credits.genres.length > 0 && genresEl) {
        genresEl.textContent = credits.genres.join(", ");
      }
    });

    // Bindings
    document.getElementById("modal-close").addEventListener("click", () => this.closeDetailModal());
    document.getElementById("modal-backdrop").addEventListener("click", () => this.closeDetailModal());
    document.getElementById("modal-play-btn").addEventListener("click", () => {
      this.closeDetailModal();
      this.player.open(movie, "movie");
    });

    document.getElementById("modal-download-btn").addEventListener("click", () => {
      this.closeDetailModal();
      this.openDownloadModal(movie);
    });

    document.getElementById("modal-trailer-btn").addEventListener("click", () => {
      this.closeDetailModal();
      this.player.open(movie, "trailer");
    });

    document.getElementById("modal-watchlist-btn").addEventListener("click", () => {
      this.toggleMyList(movie.id);
      this.openDetailModal(movie);
    });
  }

  closeDetailModal() {
    const modal = document.getElementById("movie-detail-modal");
    if (modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }
  }

  /* ================= WATCHLIST ================= */
  toggleMyList(movieId) {
    if (this.myList.includes(movieId)) {
      this.myList = this.myList.filter(id => id !== movieId);
      this.showToast("Removed from Watchlist");
    } else {
      this.myList.push(movieId);
      this.showToast("Added to Watchlist");
    }
    this.saveMyList();
  }

  /* ================= TOAST NOTIFICATIONS ================= */
  showToast(message) {
    const toast = document.getElementById("movieshub-toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.remove("hidden");
    toast.classList.add("show");

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.classList.add("hidden"), 300);
    }, 2400);
  }

  refreshStorageKeys() {
    if (typeof window !== "undefined" && window.ProfileManager) {
      this.myListKey = window.ProfileManager.getStorageKey("watchlist");
      this.continueWatchingKey = window.ProfileManager.getStorageKey("continue_watching");
    } else {
      this.myListKey = "movieshub_watchlist";
      this.continueWatchingKey = "movieshub_continue_watching";
    }
  }

  /* ================= DEVICE PROFILE MANAGER UI ================= */
  initProfileManagerUI() {
    const profileIcon = document.getElementById("profileDeviceIcon");
    const profileName = document.getElementById("profileDeviceName");
    const profileBtn = document.getElementById("openDeviceProfileBtn");
    const profileModal = document.getElementById("profile-modal");
    const closeBtn = document.getElementById("closeProfileModalBtn");
    const backdrop = document.getElementById("closeProfileModalBackdrop");
    const profileList = document.getElementById("profileModalList");
    const createBtn = document.getElementById("createProfileSubmitBtn");
    const nameInput = document.getElementById("newProfileNameInput");
    const avatarPickerRow = document.getElementById("avatarPickerRow");
    const storageFooter = document.getElementById("profileStorageFooter");
    const modalCurrentAvatar = document.getElementById("profileModalCurrentAvatar");
    const modalMeta = document.getElementById("profileDeviceMeta");

    let selectedAvatar = "🍿";

    const updateProfileDisplay = () => {
      if (!window.ProfileManager) return;
      const active = window.ProfileManager.getActiveProfile();
      if (profileIcon) profileIcon.textContent = active.avatar || "🍿";
      if (profileName) profileName.textContent = active.name || "Personal Theater";
      if (modalCurrentAvatar) modalCurrentAvatar.textContent = active.avatar || "🍿";
      if (modalMeta) {
        modalMeta.textContent = `${active.device} • Created by Prem`;
      }
    };

    const renderProfileList = () => {
      if (!window.ProfileManager || !profileList) return;
      const profiles = window.ProfileManager.getAllProfiles();
      const active = window.ProfileManager.getActiveProfile();
      const stats = window.ProfileManager.getDeviceStorageStats();

      profileList.innerHTML = profiles.map(p => {
        const isActive = p.id === active.id;
        return `
          <div class="profile-item-row ${isActive ? "active" : ""}" data-profile-id="${p.id}">
            <div class="profile-row-info">
              <div class="profile-row-avatar">${p.avatar}</div>
              <div>
                <div class="profile-row-name">${p.name}</div>
                <div class="profile-row-meta">${p.device} • Created ${new Date(p.createdAt).toLocaleDateString()}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${isActive 
                ? '<span class="profile-active-tag">Active on Device</span>' 
                : '<button class="profile-switch-btn" data-action="switch" data-id="' + p.id + '">Switch</button>'}
              ${(!isActive && profiles.length > 1) 
                ? '<button class="profile-switch-btn" data-action="delete" data-id="' + p.id + '" style="color:#ef4444;" title="Delete Profile">✕</button>' 
                : ""}
            </div>
          </div>
        `;
      }).join("");

      if (storageFooter) {
        storageFooter.innerHTML = `
          💾 <strong>Device Storage:</strong> ${stats.approxKB} KB stored across ${stats.totalEntries} entries on this ${stats.deviceName} instance. Isolated per profile.
        `;
      }

      // Profile switch/delete listeners
      profileList.querySelectorAll("[data-action='switch']").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const pid = btn.dataset.id;
          if (pid && window.ProfileManager.switchProfile(pid)) {
            this.refreshStorageKeys();
            this.myList = this.loadMyList();
            this.continueWatching = this.loadContinueWatching();
            this.updateMyListBadge();
            updateProfileDisplay();
            renderProfileList();
            profileModal.classList.add("hidden");
            this.renderMainContent();
            this.showToast(`Switched profile: ${window.ProfileManager.getActiveProfile().name}`);
          }
        });
      });

      profileList.querySelectorAll("[data-action='delete']").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const pid = btn.dataset.id;
          if (pid && window.ProfileManager.deleteProfile(pid)) {
            renderProfileList();
            this.showToast("Profile removed from device");
          }
        });
      });
    };

    // Avatar picker buttons
    if (avatarPickerRow) {
      avatarPickerRow.querySelectorAll(".avatar-opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          avatarPickerRow.querySelectorAll(".avatar-opt-btn").forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
          selectedAvatar = btn.dataset.avatar || "🍿";
        });
      });
    }

    // Open profile modal
    profileBtn?.addEventListener("click", () => {
      renderProfileList();
      profileModal?.classList.remove("hidden");
    });

    // Close modal
    closeBtn?.addEventListener("click", () => {
      profileModal?.classList.add("hidden");
    });
    backdrop?.addEventListener("click", () => {
      profileModal?.classList.add("hidden");
    });

    // Create profile
    createBtn?.addEventListener("click", () => {
      const name = nameInput?.value?.trim();
      if (!name) {
        this.showToast("Please enter a profile name");
        return;
      }
      const newProf = window.ProfileManager.createProfile(name, selectedAvatar);
      if (nameInput) nameInput.value = "";
      window.ProfileManager.switchProfile(newProf.id);
      this.refreshStorageKeys();
      this.myList = this.loadMyList();
      this.continueWatching = this.loadContinueWatching();
      this.updateMyListBadge();
      updateProfileDisplay();
      renderProfileList();
      profileModal?.classList.add("hidden");
      this.renderMainContent();
      this.showToast(`Created & switched to ${newProf.name}!`);
    });

    // Initial display
    updateProfileDisplay();
  }

  /* ================= GLOBAL EVENTS ================= */
  bindGlobalEvents() {
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeDetailModal();
        const dlModal = document.getElementById("download-modal");
        if (dlModal) dlModal.classList.add("hidden");
        if (this.player) this.player.close();
      }
    });

    // Watched.cx 2-Hour Sync Manual Trigger
    const syncNowBtn = document.getElementById("syncNowBtn");
    if (syncNowBtn) {
      syncNowBtn.addEventListener("click", () => {
        this.triggerUnifiedTwoHourSync(true);
      });
    }

    // Floating Bottom Navigation Controls
    const findNav = document.getElementById("cine-nav-find");
    if (findNav) {
      findNav.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        const sInput = document.getElementById("live-search-input");
        if (sInput) {
          sInput.focus();
          sInput.select();
        }
      });
    }

    const discoverNav = document.getElementById("cine-nav-discover");
    if (discoverNav) {
      discoverNav.addEventListener("click", (e) => {
        e.preventDefault();
        this.switchView("movies");
        const lBar = document.getElementById("language-filter-bar");
        if (lBar) lBar.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Top 10 Category Tabs Delegation
    document.addEventListener("click", (e) => {
      const pill = e.target.closest(".top10-pill");
      if (!pill) return;
      const parentPills = pill.closest(".top10-filter-pills");
      if (parentPills) {
        parentPills.querySelectorAll(".top10-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
      }
      const tab = pill.dataset.tab;
      const carousel = document.getElementById("top10-main-carousel") || document.getElementById("top10-tamil-carousel");
      if (!carousel) return;

      let list = [];
      if (tab === "tv") {
        list = this.catalog.filter(m => m.mediaType === "tv").slice(0, 10);
      } else if (tab === "theatre") {
        list = this.catalog.filter(m => m.isTheatrePrint || (m.year && m.year >= 2026)).slice(0, 10);
      } else if (tab === "picks") {
        list = [...this.catalog].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 10);
      } else {
        list = [...this.catalog].filter(m => m.trendingRank || m.rating >= 8.0).slice(0, 10);
      }
      if (list.length > 0) {
        carousel.innerHTML = list.map(m => this.renderMovieCard(m)).join("");
        this.bindCardEvents();
      }
    });
  }
}

// Global App Initialization
document.addEventListener("DOMContentLoaded", () => {
  window.movieshubApp = new MovieshubApp();
});
