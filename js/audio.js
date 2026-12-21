const HALLOWEEN_TRACKS = [
  [0,"Graveyard Shift Warriors"],
  [222.445,"Witchfire"],
  [509.045,"Night Hunters"],
  [741.98,"Forever Yours"],
  [1051.995,"Metal Eagles"],
  [1330.105,"Monster Mash: Battle Royale"],
  [1562.375,"Halloween Steel"],
  [1852.46,"Demons at the Crossroads"],
  [2086.72,"Rise of the Damned"],
  [2347.005,"Born for the Hammer"]
];
const HALLOWEEN_AUDIO_END = 2579.44;
const CHRISTMAS_TRACKS = [
  "All I Want for Christmas Is You",
  "Joy to the World",
  "Deck the Halls",
  "Jingle Bell",
  "We Wish You a Merry Christmas",
  "It Came upon the Midnight Clear",
  "Winter Snow",
  "Give Thanks",
  "The First Noel",
  "Silent Night"
];
const MUSIC_PLAYLISTS = ["wrestlers", "halloween", "noel"];

const AUDIO_LIBRARY = {
  music: {
    r_man: { label:"R-MAN", wrestler:"R-MAN", src:"assets/audio/music/r_man.mp3" },
    ...Object.fromEntries(HALLOWEEN_TRACKS.map(([start,label],index)=>{
      const id=`halloween_${String(index+1).padStart(2,"0")}`;
      return [id,{label,playlist:"halloween",seasonal:true,start,src:`assets/audio/music/halloween/${id}.mp3?v=cuts2`}];
    })),
    ...Object.fromEntries(CHRISTMAS_TRACKS.map((label,index)=>{
      const id=`noel_${String(index+1).padStart(2,"0")}`;
      return [id,{label,playlist:"noel",seasonal:true,src:`assets/audio/music/noel/${id}.mp3`}];
    })),
    agathe_aries: { label: "Agathe Aries", wrestler: "Agathe Aries", src: "assets/audio/music/agathe_aries.mp3" },
    g_king: { label: "G KING", wrestler: "G KING", src: "assets/audio/music/g_king.wav" },
    menu: { label: "Menu principal", src: "assets/audio/music/menu.mp3" },
    match: { label: "Match", src: "assets/audio/music/match.mp3" },
    tension: { label: "Tension", src: "assets/audio/music/tension.mp3" },
    victoire: { label: "Victoire", src: "assets/audio/music/victoire.mp3" },
    defaite: { label: "Défaite", src: "assets/audio/music/defaite.mp3" },
    adam_frost: {
      label: "Adam Frost",
      wrestler: "Adam Frost",
      src: "assets/audio/music/adam_frost.mp3"
    },
    bernardot: {
      label: "Bernardot",
      wrestler: "Bernardot",
      src: "assets/audio/music/bernardot.mp3"
    },
    coda_reznov: {
      label: "Coda Reznov",
      wrestler: "Coda Reznov",
      src: "assets/audio/music/coda_reznov.mp3"
    },
    kev_lagadec: {
      label: "Kev Lagadec",
      wrestler: "Kev Lagadec",
      src: "assets/audio/music/kev_lagadec.mp3"
    },
    melusine: {
      label: "Melusine",
      wrestler: "Melusine",
      src: "assets/audio/music/melusine.mp3"
    },
    melusine_aconit: {
      label: "Melusine Aconit",
      wrestler: "Melusine Aconit",
      src: "assets/audio/music/melusine_aconit.mp3"
    },
    delacroix: {
      label: "Delacroix",
      wrestler: "Delacroix",
      src: "assets/audio/music/delacroix.mp3"
    },
    dirty_dau_si: {
      label: "Dirty Dau Si",
      wrestler: "Dirty Dau Si",
      src: "assets/audio/music/dirty_dau_si.mp3"
    },
    georges_chevalier: {
      label: "Georges Chevalier",
      wrestler: "Georges Chevalier",
      src: "assets/audio/music/georges_chevalier.mp3"
    },
    kyler_o_connor: {
      label: "Kyler O'Connor",
      wrestler: "Kyler O'Connor",
      src: "assets/audio/music/kyler_o_connor.mp3"
    },
    matheo_navarro: {
      label: "Matheo Navarro",
      wrestler: "Matheo Navarro",
      src: "assets/audio/music/matheo_navarro.mp3"
    },
    osvaldo: {
      label: "Osvaldo",
      wrestler: "Osvaldo",
      src: "assets/audio/music/osvaldo.mp3"
    },
    princesse_lauriana: {
      label: "Princesse Lauriana",
      wrestler: "Princesse Lauriana",
      src: "assets/audio/music/princesse_lauriana.mp3"
    },
    jose_moreno: {
      label: "Jose Moreno",
      wrestler: "Jose Moreno",
      src: "assets/audio/music/jose_moreno.mp3"
    },
    passion_baston: {
      label: "Passion Baston",
      wrestler: "Passion Baston",
      src: "assets/audio/music/passion_baston.mp3"
    },
    nilsn: {
      label: "Nils'N",
      wrestler: "Nils'N",
      src: "assets/audio/music/nilsn_theme.mp3"
    },
    jey_kill: {
      label: "Jey Kill",
      wrestler: "Jey Kill",
      src: "assets/audio/music/jey_kill_theme.mp3"
    },
    luke_kane: {
      label: "Luke Kane",
      wrestler: "Luke Kane",
      src: "assets/audio/music/luke_kane.mp3"
    },
    lucas_menil: {
      label: "Lucas Menil",
      wrestler: "Lucas Menil",
      src: "assets/audio/music/lucas_menil.mp3"
    },
    leon: {
      label: "Léon",
      wrestler: "Léon",
      src: "assets/audio/music/leon.mp3"
    },
    lior_divine: {
      label: "Lior Divine",
      wrestler: "Lior Divine",
      src: "assets/audio/music/lior_divine.mp3"
    },
    ethan_riley: {
      label: "Ethan Riley",
      wrestler: "Ethan Riley",
      src: "assets/audio/music/ethan_riley.mp3"
    },
    maxime_cuadrado: {
      label: "Maxime Cuadrado",
      wrestler: "Maxime Cuadrado",
      src: "assets/audio/music/maxime_cuadrado.mp3"
    },
    jaydon_ross: {
      label: "Jaydon Ross",
      wrestler: "Jaydon Ross",
      src: "assets/audio/music/jaydon_ross.mp3"
    },
    alex_ezio: {
      label: "Alex Ezio",
      wrestler: "Alex Ezio",
      src: "assets/audio/music/alex_ezio.mp3"
    },
    alex_kiss: {
      label: "Alex Kiss",
      wrestler: "Alex Kiss",
      src: "assets/audio/music/alex_kiss.mp3"
    },
    el_amnesico: {
      label: "El Amnesico",
      wrestler: "El Amnesico",
      src: "assets/audio/music/el_amnesico.mp3"
    },
    jet_kid: {
      label: "Jet Kid",
      wrestler: "Jet Kid",
      src: "assets/audio/music/jet_kid.mp3"
    },
    paul_meunier: {
      label: "Paul Meunier",
      wrestler: "Paul Meunier",
      src: "assets/audio/music/paul_meunier.mp3"
    },
    car_crash_gonzo: {
      label: "Car Crash Gonzo",
      wrestler: "Car Crash Gonzo",
      src: "assets/audio/music/car_crash_gonzo.mp3"
    },
    zaeken: {
      label: "Zaeken",
      wrestler: "Zaeken",
      src: "assets/audio/music/zaeken.mp3"
    },
    kevin_valdez: {
      label: "Kevin Valdez",
      wrestler: "Kevin Valdez",
      src: "assets/audio/music/kevin_valdez.mp3"
    },
    max_corleone: {
      label: "Max Corleone",
      wrestler: "Max Corleone",
      src: "assets/audio/music/max_corleone.mp3"
    },
    kevin_avanti: {
      label: "Kevin Avanti",
      wrestler: "Kevin Avanti",
      src: "assets/audio/music/kevin_avanti.mp3"
    },
    rukasu: {
      label: "RUKASU",
      wrestler: "RUKASU",
      src: "assets/audio/music/rukasu.mp3"
    },
    dadou_bazooka: {
      label: "Dadou Bazooka",
      wrestler: "Dadou Bazooka",
      src: "assets/audio/music/dadou_bazooka.mp3"
    },
    baadshah_pehalwan_khan: {
      label: "Baadshah Pehalwan Khan",
      wrestler: "Baadshah Pehalwan Khan",
      src: "assets/audio/music/baadshah_pehalwan_khan.mp3"
    },
    cameron_merchant: {
      label: "Cameron Merchant",
      wrestler: "Cameron Merchant",
      src: "assets/audio/music/cameron_merchant.mp3"
    },
    terry_robinson: {
      label: "Terry Robinson",
      wrestler: "Terry Robinson",
      src: "assets/audio/music/terry_robinson.mp3"
    },
    dorian_garcia: {
      label: "Dorian Garcia",
      wrestler: "Dorian Garcia",
      src: "assets/audio/music/dorian_garcia.mp3"
    },
    christophe_cassagne: {
      label: "Christophe Cassagne",
      wrestler: "Christophe Cassagne",
      src: "assets/audio/music/christophe_cassagne.mp3"
    },
    tom_la_ruffa: {
      label: "Tom La Ruffa",
      wrestler: "Tom La Ruffa",
      src: "assets/audio/music/tom_la_ruffa.mp3"
    },
    the_butcher_zerk: {
      label: "Oeil de L'ascension",
      wrestler: "The Butcher Zerk",
      teamTheme: true,
      src: "assets/audio/music/the_butcher_zerk.mp3"
    },
    shawn_olsen: {
      label: "Shawn Olsen",
      wrestler: "Shawn Olsen",
      src: "assets/audio/music/shawn_olsen.mp3"
    },
    charlie_bergson: {
      label: "Charlie Bergson",
      wrestler: "Charlie Bergson",
      src: "assets/audio/music/charlie_bergson.mp3"
    },
    eddy_marston: {
      label: "Eddy Marston",
      wrestler: "Eddy Marston",
      src: "assets/audio/music/eddy_marston.mp3"
    },
    camus: {
      label: "Camus",
      wrestler: "Camus",
      src: "assets/audio/music/camus.wav"
    },
    s_m_s: {
      label: "S.M.S",
      wrestler: "S.M.S",
      src: "assets/audio/music/s_m_s.mp3"
    },
    stan_corey: {
      label: "Stan Corey",
      wrestler: "Stan Corey",
      src: "assets/audio/music/stan_corey.mp3"
    },
    jafar_jordan: {
      label: "Jafar Jordan",
      wrestler: "Jafar Jordan",
      src: "assets/audio/music/jafar_jordan.mp3"
    },
    koro: {
      label: "Koro",
      wrestler: "Koro",
      src: "assets/audio/music/koro.mp3"
    },
    maffa: {
      label: "Maffa",
      wrestler: "Maffa",
      src: "assets/audio/music/maffa.mp3"
    },
    mareck: {
      label: "Mareck",
      wrestler: "Mareck",
      src: "assets/audio/music/mareck.mp3"
    },
    romain_lestrange: {
      label: "Romain Lestrange",
      wrestler: "Romain Lestrange",
      src: "assets/audio/music/romain_lestrange.mp3"
    },
    saitovic: {
      label: "Saitovic",
      wrestler: "Saitovic",
      src: "assets/audio/music/saitovic.mp3"
    },
    trevor_mayden: {
      label: "Trevor Mayden",
      wrestler: "Trevor Mayden",
      src: "assets/audio/music/trevor_mayden.mp3"
    },
    heddi_karaoui: {
      label: "Heddi Karaoui",
      wrestler: "Heddi Karaoui",
      src: "assets/audio/music/heddi_karaoui.mp3"
    },
    ben_damage: {
      label: "Ben Damage",
      wrestler: "Ben Damage",
      src: "assets/audio/music/ben_damage.mp3"
    },
    julius_trajan: {
      label: "Julius Trajan",
      wrestler: "Julius Trajan",
      src: "assets/audio/music/julius_trajan.mp3"
    },
    marcus_jaw: {
      label: "Marcus Jaw",
      wrestler: "Marcus Jaw",
      src: "assets/audio/music/marcus_jaw.mp3"
    },
    peter_fischer: {
      label: "Peter Fischer",
      wrestler: "Peter Fischer",
      src: "assets/audio/music/peter_fischer.mp3"
    },
    rocky_j: {
      label: "Rocky J",
      wrestler: "Rocky J",
      src: "assets/audio/music/rocky_j.mp3"
    },
    marc_sebire: {
      label: "Marc Sebire",
      wrestler: "Marc Sebire",
      src: "assets/audio/music/marc_sebire.mp3"
    },
    rafael_belmont: {
      label: "Rafael Belmont",
      wrestler: "Rafael Belmont",
      src: "assets/audio/music/rafael_belmont.mp3"
    },
    john_gage: {
      label: "John Gage",
      wrestler: "John Gage",
      src: "assets/audio/music/john_gage.mp3"
    }
  },
  sfx: {
    clic: { label: "Clic", src: "assets/audio/sfx/clic.mp3" },
    carte_jouee: { label: "Carte jouee", src: "assets/audio/sfx/carte_jouee.mp3" },
    pioche: { label: "Pioche", src: "assets/audio/sfx/pioche.mp3" },
    cloche: { label: "Cloche", src: "assets/audio/sfx/cloche.mp3" },
    pfc: { label: "Pierre-feuille-ciseaux", src: "assets/audio/sfx/pfc.mp3" },
    victoire_duel: { label: "Victoire duel", src: "assets/audio/sfx/victoire_duel.mp3", maxDuration: 1000 },
    victoire_duel_alt: { label: "Victoire duel alternative", src: "assets/audio/sfx/victoire_duel_alt.mp3", maxDuration: 1000 },
    tombe: { label: "Tombe", src: "assets/audio/sfx/tombe.mp3" },
    ko: { label: "KO", src: "assets/audio/sfx/ko.mp3" },
    erreur: { label: "Erreur", src: "assets/audio/sfx/erreur.mp3" }
  }
};

const HALLOWEEN_AUDIO_SEASON = {
  startsAt: Date.parse("2026-10-29T00:00:00+01:00"),
  endsAt: Date.parse("2026-11-20T00:00:00+01:00")
};

function isHalloweenAudioSeasonActive(now = Date.now()) {
  return Number(now) >= HALLOWEEN_AUDIO_SEASON.startsAt && Number(now) < HALLOWEEN_AUDIO_SEASON.endsAt;
}

const CHRISTMAS_AUDIO_START = Date.parse("2026-12-21T20:00:00+01:00");
const CHRISTMAS_AUDIO_END = Date.parse("2027-01-11T00:00:00+01:00");

function isChristmasAudioSeasonActive(now = Date.now()) {
  return now >= CHRISTMAS_AUDIO_START && now < CHRISTMAS_AUDIO_END;
}

class AudioManager {
  constructor(library) {
    this.library = library;
    this.music = null;
    this.currentMusicId = null;
    this.fadeTimer = null;
    this.crossfadeTimer = null;
    this.toastTimer = null;
    this.pendingMusicId = null;
    this.musicRequestId = 0;
    this.unlocked = false;
    this.musicStoppedByUser = false;
    this.musicPausedByUser = false;
    this.victorySfxFlip = false;
    this.wrestlerQueue = [];
    this.wrestlerHistory = [];
    this.wrestlerFuture = [];
    this.storageKey = "catchCardsAudio";
    this.settings = this.loadSettings();
    this.mobileVisibilityAudio = /(?:^|[?&])mobile=1(?:&|$)/.test(window.location?.search || "");
    this.pageAudioHidden = false;
    this.resumeAfterVisibility = false;
    this.activeSounds = new Set();
    if (this.mobileVisibilityAudio) {
      document.addEventListener("visibilitychange", () => this.setPageAudioHidden(document.hidden));
      window.addEventListener("pagehide", () => this.setPageAudioHidden(true));
      window.addEventListener("pageshow", () => this.setPageAudioHidden(document.hidden));
    }
  }

  isPageAudioSuspended() {
    return this.mobileVisibilityAudio && (this.pageAudioHidden || document.hidden === true);
  }

  setPageAudioHidden(hidden) {
    if (!this.mobileVisibilityAudio) return;
    if (hidden) {
      if (this.pageAudioHidden) return;
      this.pageAudioHidden = true;
      this.resumeAfterVisibility = Boolean(this.music && (!this.music.paused || this.pendingMusicId)
        && !this.musicPausedByUser && !this.musicStoppedByUser);
      ++this.musicRequestId;
      clearInterval(this.fadeTimer);
      clearInterval(this.crossfadeTimer);
      this.music?.pause();
      for (const sound of this.activeSounds) sound.pause();
      this.activeSounds.clear();
    } else {
      this.pageAudioHidden = false;
      const resume = this.resumeAfterVisibility;
      this.resumeAfterVisibility = false;
      if (resume && !this.musicPausedByUser && !this.musicStoppedByUser) {
        if (this.music) this.music.volume = this.effectiveVolume("music");
        this.resumeCurrentMusic();
      }
    }
    this.updateNowPlaying();
  }

  loadSettings() {
    const defaults = {
      musicVolume: 0.7, sfxVolume: 0.85, muted: false,
      playlists:{wrestlers:true,halloween:isHalloweenAudioSeasonActive(),noel:isChristmasAudioSeasonActive()}
    };
    try {
      const saved=JSON.parse(localStorage.getItem(this.storageKey) || "{}");
      const playlists={...defaults.playlists,...saved.playlists};
      this.christmasPreferenceSet=typeof saved.playlists?.noel==="boolean";
      for(const key of MUSIC_PLAYLISTS)playlists[key]=Boolean(playlists[key]);
      if(!MUSIC_PLAYLISTS.some(key=>playlists[key]))playlists.wrestlers=true;
      return { ...defaults, ...saved, playlists };
    } catch {
      return defaults;
    }
  }

  saveSettings() {
    try {
      const playlists={...this.settings.playlists};
      // Saving the volume before launch must not opt the player out of Christmas.
      if(!this.christmasPreferenceSet && playlists.noel===isChristmasAudioSeasonActive() &&
         (playlists.wrestlers || playlists.halloween))delete playlists.noel;
      localStorage.setItem(this.storageKey, JSON.stringify({...this.settings,playlists}));
    } catch {
      // Audio preferences are optional.
    }
  }

  createAudio(src, loop = false) {
    if (!src) return null;
    const audio = new Audio(src);
    audio.preload = "none";
    audio.loop = loop;
    audio.addEventListener("play", () => { if (this.isPageAudioSuspended()) audio.pause(); });
    audio.addEventListener("error", () => {}, { once: true });
    return audio;
  }

  effectiveVolume(type) {
    if (this.settings.muted) return 0;
    return type === "music" ? this.settings.musicVolume : this.settings.sfxVolume;
  }

  applyMusicVolume() {
    if (this.music) this.music.volume = this.effectiveVolume("music");
  }

  wrestlerMusicIds() {
    return Object.entries(this.library.music)
      .filter(([, item]) => item.wrestler)
      .map(([id]) => id);
  }

  isTrackEnabled(id) {
    const item=this.library.music[id];
    if(item?.playlist)return Boolean(this.settings.playlists[item.playlist]);
    if(item?.wrestler)return this.settings.playlists.wrestlers;
    return false;
  }

  playlistMusicIds() {
    return Object.keys(this.library.music).filter(id=>this.isTrackEnabled(id));
  }

  startupMusicId(now=Date.now()) {
    const season=isChristmasAudioSeasonActive(now)?"noel":isHalloweenAudioSeasonActive(now)?"halloween":null;
    if(season && this.settings.playlists[season]){
      const tracks=this.playlistMusicIds().filter(id=>this.library.music[id].playlist===season);
      if(tracks.length)return tracks[Math.floor(Math.random()*tracks.length)];
    }
    return this.firstWrestlerMusicId();
  }

  setPlaylistEnabled(playlist,enabled) {
    if(!MUSIC_PLAYLISTS.includes(playlist))return false;
    const next={...this.settings.playlists,[playlist]:Boolean(enabled)};
    if(!MUSIC_PLAYLISTS.some(key=>next[key]))return false;
    if(playlist==="noel")this.christmasPreferenceSet=true;
    this.settings.playlists=next;
    this.wrestlerQueue=[];
    this.wrestlerFuture=[];
    this.wrestlerHistory=this.wrestlerHistory.filter(id=>this.isTrackEnabled(id));
    this.saveSettings();
    if(this.currentMusicId&&!this.isTrackEnabled(this.currentMusicId)){
      const paused=this.musicPausedByUser||Boolean(this.music?.paused);
      this.stopMusic(false);
      if(paused)this.pendingMusicId=this.firstWrestlerMusicId();
      else this.playNextWrestlerMusic(500);
    }
    if(this.pendingMusicId&&!this.isTrackEnabled(this.pendingMusicId))this.pendingMusicId=null;
    this.updateNowPlaying();
    return true;
  }

  shuffleList(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  refillWrestlerQueue(excludeId = null) {
    const ids = this.playlistMusicIds();
    this.wrestlerQueue = this.shuffleList(ids.length>1 ? ids.filter(id=>id!==excludeId) : ids);
  }

  firstWrestlerMusicId() {
    if (!this.wrestlerQueue.length) this.refillWrestlerQueue();
    return this.wrestlerQueue.shift() || null;
  }

  nextWrestlerMusicId(currentId = this.currentMusicId, useFuture = true) {
    while(useFuture&&this.wrestlerFuture.length){
      const id=this.wrestlerFuture.pop();
      if(id!==currentId&&this.isTrackEnabled(id))return id;
    }
    // Direct selection and Previous can leave the current track in the bag.
    // Never consume a Next action by asking fadeMusic to replay that same ID.
    this.wrestlerQueue=this.wrestlerQueue.filter(id=>this.isTrackEnabled(id)&&id!==currentId);
    if (!this.wrestlerQueue.length) this.refillWrestlerQueue(currentId);
    return this.wrestlerQueue.shift() || null;
  }

  playNextWrestlerMusic(duration = 1600, manual = false) {
    if (this.isPageAudioSuspended()) return null;
    if ((this.musicStoppedByUser||this.musicPausedByUser) && !manual) return null;
    if (manual) {
      this.musicStoppedByUser = false;
      this.musicPausedByUser = false;
    }
    const nextId = this.nextWrestlerMusicId();
    if (!nextId) return null;
    this.fadeMusic(nextId, duration, manual);
    return nextId;
  }

  playPreviousWrestlerMusic(duration = 800, manual = true) {
    if (this.isPageAudioSuspended()) return null;
    let previousId = this.wrestlerHistory.pop();
    while(previousId&&!this.isTrackEnabled(previousId))previousId=this.wrestlerHistory.pop();
    // Even at the start of a session, Previous must remain usable.
    if (!previousId)previousId=this.nextWrestlerMusicId(this.currentMusicId,false);
    if (!previousId) return null;
    const currentId = this.currentMusicId;
    if (currentId && currentId !== previousId) this.wrestlerFuture.push(currentId);
    if (manual) {
      this.musicStoppedByUser = false;
      this.musicPausedByUser = false;
    }
    this.fadeMusic(previousId, duration, manual, false);
    return previousId;
  }

  playWrestlerRadio(manual = false) {
    const firstId = this.currentMusicId || this.pendingMusicId || this.firstWrestlerMusicId();
    if (firstId) this.playMusic(firstId, manual);
  }

  attachMusicEvents(audio, id, item) {
    if (!audio) return;
    audio.dataset.crossfadeArmed = "0";
    if (item.wrestler || item.playlist) {
      audio.addEventListener("ended", () => {
        if (this.music === audio) this.playNextWrestlerMusic(1200);
      }, { once: true });
      // Christmas cuts already end just after the music. Let their final notes ring out.
      if(item.playlist==="noel")return;
      audio.addEventListener("timeupdate", () => {
        if (this.music !== audio) return;
        if (audio.dataset.crossfadeArmed === "1") return;
        if (!Number.isFinite(audio.duration) || audio.duration <= 4) return;
        if (audio.duration - audio.currentTime <= 2) {
          audio.dataset.crossfadeArmed = "1";
          this.playNextWrestlerMusic(1800);
        }
      });
    }
  }

  startMusic(id, fadeInDuration = 0) {
    if (this.isPageAudioSuspended()) { if (!this.music) this.pendingMusicId = id; return; }
    const item = this.library.music[id];
    if (!item) return;

    const requestId = ++this.musicRequestId;
    const music = this.createAudio(item.src, !item.wrestler && !item.playlist);
    this.music = music;
    this.currentMusicId = id;
    this.pendingMusicId = id;
    this.wrestlerQueue=this.wrestlerQueue.filter(queuedId=>queuedId!==id);
    if (music) music.volume = fadeInDuration ? 0 : this.effectiveVolume("music");
    this.updateNowPlaying();
    this.showMusicToast(item);

    if (!music) return;
    this.attachMusicEvents(music, id, item);
    music.play()
      .then(() => {
        if (this.isPageAudioSuspended()) { music.pause(); return; }
        if (requestId !== this.musicRequestId || this.music !== music) {
          if(this.music!==music){music.pause();music.currentTime=0;}
          return;
        }
        this.unlocked = true;
        this.pendingMusicId = null;
        if (fadeInDuration) this.fadeAudioIn(music, item.playlist==="noel"?Math.min(100,fadeInDuration):fadeInDuration);
      })
      .catch(() => {
        if (requestId === this.musicRequestId && this.music === music) {
          this.pendingMusicId = id;
        }
      });
  }

  playMusic(id, manual = false) {
    if (this.isPageAudioSuspended()) { if (!this.music) this.pendingMusicId = id; return; }
    const item = this.library.music[id];
    if (!item) return;
    if((item.wrestler||item.playlist)&&!this.isTrackEnabled(id))return;
    if (this.musicStoppedByUser && !manual) return;
    if (this.musicPausedByUser && !manual) return;
    if (manual) {
      this.musicStoppedByUser = false;
      this.musicPausedByUser = false;
      this.wrestlerFuture=[];
    }
    if (this.currentMusicId === id && this.music) {
      if(this.music.paused)this.resumeCurrentMusic();
      return;
    }

    if (this.music && !this.music.paused) {
      this.fadeMusic(id, 1400, manual);
      return;
    }
    this.stopMusic(false);
    this.startMusic(id, 500);
  }

  unlockAndPlay() {
    if (this.isPageAudioSuspended()) return;
    if (this.musicStoppedByUser || this.musicPausedByUser) return;
    if (this.music && !this.music.paused) {
      this.unlocked = true;
      return;
    }
    if(this.music){this.resumeCurrentMusic();return;}
    this.playMusic(this.pendingMusicId || this.currentMusicId || this.firstWrestlerMusicId());
  }

  resumeCurrentMusic() {
    if (this.isPageAudioSuspended()) return;
    const music=this.music,requestId=this.musicRequestId;
    if(!music)return;
    music.play().then(()=>{
      if(this.isPageAudioSuspended()){music.pause();return;}
      if(this.music!==music||this.musicRequestId!==requestId){if(this.music!==music)music.pause();return;}
      this.unlocked=true;this.pendingMusicId=null;
      this.updateNowPlaying();
    }).catch(()=>{
      if(this.music===music&&this.musicRequestId===requestId)this.pendingMusicId=this.currentMusicId;
    });
  }

  stopMusic(manual = true) {
    if (manual) {
      this.musicStoppedByUser = true;
      this.resumeAfterVisibility = false;
      this.musicPausedByUser = false;
    }
    clearInterval(this.fadeTimer);
    clearInterval(this.crossfadeTimer);
    this.musicRequestId += 1;
    this.fadeTimer = null;
    this.crossfadeTimer = null;
    this.pendingMusicId = null;
    if (this.music) {
      this.music.pause();
      this.music.currentTime = 0;
    }
    this.music = null;
    this.currentMusicId = null;
    this.updateNowPlaying();
  }

  toggleMusicPause() {
    if (this.isPageAudioSuspended()) return;
    if (this.music && !this.music.paused) {
      clearInterval(this.fadeTimer);
      clearInterval(this.crossfadeTimer);
      this.fadeTimer = null;
      this.crossfadeTimer = null;
      this.musicRequestId += 1;
      this.music.pause();
      this.musicPausedByUser = true;
      this.updateNowPlaying();
      return;
    }

    if (this.music && this.music.paused) {
      const music = this.music;
      const requestId = ++this.musicRequestId;
      this.musicStoppedByUser = false;
      this.musicPausedByUser = false;
      music.play().then(() => {
        if (this.isPageAudioSuspended()) { music.pause(); return; }
        if (requestId !== this.musicRequestId || this.music !== music) {
          if(this.music!==music){music.pause();music.currentTime=0;}
          return;
        }
        this.unlocked = true;
        this.updateNowPlaying();
      }).catch(() => {
        if (requestId === this.musicRequestId && this.music === music) {
          this.musicPausedByUser = true;
          this.updateNowPlaying();
        }
      });
      this.updateNowPlaying();
      return;
    }

    this.musicStoppedByUser = false;
    this.musicPausedByUser = false;
    this.playMusic(this.pendingMusicId || this.currentMusicId || this.firstWrestlerMusicId(), true);
  }

  fadeMusic(id, duration = 800, manual = false, rememberHistory = true) {
    if (this.isPageAudioSuspended()) return;
    const next = this.library.music[id];
    if (!next) return;
    if((next.wrestler||next.playlist)&&!this.isTrackEnabled(id))return;
    if ((this.musicStoppedByUser||this.musicPausedByUser) && !manual) return;
    if (manual) this.musicStoppedByUser = false;
    if (this.currentMusicId === id) return;
    if (rememberHistory && this.currentMusicId) {
      this.wrestlerHistory.push(this.currentMusicId);
    }
    this.stopMusic(false);
    this.startMusic(id, Math.min(700, duration));
  }

  fadeAudioIn(audio, duration = 500) {
    const startedAt = performance.now();
    const targetVolume = this.effectiveVolume("music");
    const timer = setInterval(() => {
      if (this.music !== audio || this.isPageAudioSuspended()) {
        clearInterval(timer);
        return;
      }
      const progress = Math.min(1, (performance.now() - startedAt) / Math.max(1, duration));
      audio.volume = targetVolume * progress;
      if (progress >= 1) clearInterval(timer);
    }, 40);
    this.fadeTimer = timer;
  }

  playSfx(id) {
    if (this.isPageAudioSuspended()) return;
    if (id === "victoire_duel" && this.library.sfx.victoire_duel_alt) {
      this.victorySfxFlip = !this.victorySfxFlip;
      id = this.victorySfxFlip ? "victoire_duel" : "victoire_duel_alt";
    }
    const item = this.library.sfx[id];
    if (!item) return;
    const sound = this.createAudio(item.src, false);
    if (!sound) return;
    this.activeSounds.add(sound);
    sound.addEventListener("ended", () => this.activeSounds.delete(sound), { once: true });
    sound.addEventListener("pause", () => this.activeSounds.delete(sound), { once: true });
    sound.volume = this.effectiveVolume("sfx");
    if (item.maxDuration) {
      sound.addEventListener("play", () => setTimeout(() => {
        sound.pause();
        sound.currentTime = 0;
      }, item.maxDuration), { once: true });
    }
    sound.play().then(() => { if (this.isPageAudioSuspended()) sound.pause(); })
      .catch(() => this.activeSounds.delete(sound));
  }

  setMusicVolume(value) {
    this.settings.musicVolume = Math.max(0, Math.min(1, Number(value)));
    this.applyMusicVolume();
    this.saveSettings();
  }

  setSfxVolume(value) {
    this.settings.sfxVolume = Math.max(0, Math.min(1, Number(value)));
    this.saveSettings();
  }

  mute() {
    this.settings.muted = true;
    this.applyMusicVolume();
    this.saveSettings();
    this.updateNowPlaying();
  }

  unmute() {
    this.settings.muted = false;
    this.applyMusicVolume();
    this.saveSettings();
    this.updateNowPlaying();
  }

  toggleMute() {
    this.settings.muted ? this.unmute() : this.mute();
  }

  updateNowPlaying() {
    const label = this.currentMusicId ? this.library.music[this.currentMusicId]?.label : "aucun";
    document.querySelectorAll(".current-music-label").forEach(current => {
      current.textContent = this.settings.muted ? `${label} (muet)` : label;
    });
    document.querySelectorAll(".music-pause-toggle").forEach(button => {
      const paused = this.musicPausedByUser || !this.music || this.music.paused;
      button.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
      button.setAttribute("aria-label", paused ? "Reprendre la musique" : "Mettre la musique en pause");
      button.title = paused ? "Reprendre la musique" : "Mettre la musique en pause";
    });
    document.querySelectorAll(".mute-button-control").forEach(button => {
      button.textContent = this.settings.muted ? "Remettre le son" : "Couper le son";
    });
    if(this.currentMusicId)syncMusicSelects(this.currentMusicId);
  }

  showMusicToast(item) {
    const toast = document.getElementById("musicToast");
    const name = document.getElementById("musicToastName");
    if (!toast || !name || (!item?.wrestler && !item?.seasonal)) return;

    clearTimeout(this.toastTimer);
    name.textContent = item.label || item.wrestler;
    toast.classList.add("active");
    this.toastTimer = setTimeout(() => {
      toast.classList.remove("active");
    }, 2000);
  }
}

const audioManager = new AudioManager(AUDIO_LIBRARY);
window.AUDIO_LIBRARY = AUDIO_LIBRARY;
window.audioManager = audioManager;
window.isHalloweenAudioSeasonActive = isHalloweenAudioSeasonActive;

function renderMusicPlaylists() {
  document.querySelectorAll(".music-playlist-control").forEach(input=>{
    input.checked=audioManager.settings.playlists[input.dataset.playlist];
  });
  document.querySelectorAll(".music-select-control").forEach(select=>{
    const selected=audioManager.currentMusicId||audioManager.pendingMusicId||select.value;
    select.innerHTML=[
      ["wrestlers","Catcheurs",audioManager.wrestlerMusicIds()],
      ["halloween","Halloween",Object.keys(AUDIO_LIBRARY.music).filter(id=>AUDIO_LIBRARY.music[id].playlist==="halloween")],
      ["noel","Noël",Object.keys(AUDIO_LIBRARY.music).filter(id=>AUDIO_LIBRARY.music[id].playlist==="noel")]
    ].filter(([key])=>audioManager.settings.playlists[key]).map(([key,label,ids])=>{
      const sorted=key==="wrestlers"?ids.sort((a,b)=>AUDIO_LIBRARY.music[a].label.localeCompare(AUDIO_LIBRARY.music[b].label,"fr",{sensitivity:"base"})):ids;
      return `<optgroup label="${label}">${sorted.map(id=>`<option value="${id}">${AUDIO_LIBRARY.music[id].label}</option>`).join("")}</optgroup>`;
    }).join("");
    if(audioManager.isTrackEnabled(selected))select.value=selected;
  });
}

function initAudioOptions() {
  renderMusicPlaylists();
  document.querySelectorAll(".music-playlist-control").forEach(input=>{
    input.addEventListener("change",()=>{
      const accepted=audioManager.setPlaylistEnabled(input.dataset.playlist,input.checked);
      renderMusicPlaylists();
      document.querySelectorAll(".music-playlist-status").forEach(el=>el.textContent=accepted?"":"Garde au moins une playlist cochée.");
    });
  });
  document.querySelectorAll(".music-select-control").forEach(select => {
    select.addEventListener("change", () => {
      syncMusicSelects(select.value);
      if (audioManager.currentMusicId) audioManager.fadeMusic(select.value, 500);
    });
  });

  document.querySelectorAll(".music-volume-control").forEach(input => {
    input.value = Math.round(audioManager.settings.musicVolume * 100);
    input.addEventListener("input", () => {
      syncControlValues(".music-volume-control", input.value);
      audioManager.setMusicVolume(input.value / 100);
    });
  });

  document.querySelectorAll(".sfx-volume-control").forEach(input => {
    input.value = Math.round(audioManager.settings.sfxVolume * 100);
    input.addEventListener("input", () => {
      syncControlValues(".sfx-volume-control", input.value);
      audioManager.setSfxVolume(input.value / 100);
    });
  });

  document.querySelectorAll(".music-play-control").forEach(button => {
    button.addEventListener("click", () => {
      const selected = document.querySelector(".music-select-control")?.value;
      audioManager.playMusic(selected || audioManager.firstWrestlerMusicId(), true);
    });
  });

  document.querySelectorAll(".music-stop-control").forEach(button => {
    button.addEventListener("click", () => audioManager.stopMusic());
  });

  document.querySelectorAll(".mute-button-control").forEach(button => {
    button.addEventListener("click", () => audioManager.toggleMute());
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("button,.choice")) audioManager.playSfx("clic");
    if (event.target.closest(".music-stop-control,.music-pause-toggle")) return;
    audioManager.unlockAndPlay();
  });

  ["pointerdown", "keydown", "touchstart"].forEach(eventName => {
    document.addEventListener(eventName, () => audioManager.unlockAndPlay(), { once: true });
  });

  audioManager.updateNowPlaying();
}

function syncControlValues(selector, value) {
  document.querySelectorAll(selector).forEach(control => {
    control.value = value;
  });
}

function syncMusicSelects(value) {
  document.querySelectorAll(".music-select-control").forEach(select => {
    select.value = value;
  });
}

function playNextTheme() {
  const nextId = audioManager.playNextWrestlerMusic(500, true);
  if (nextId) syncMusicSelects(nextId);
}

function playPreviousTheme() {
  const previousId = audioManager.playPreviousWrestlerMusic(500, true);
  if (previousId) syncMusicSelects(previousId);
}

function toggleThemePause() {
  audioManager.toggleMusicPause();
}

document.addEventListener("DOMContentLoaded", () => {
  initAudioOptions();
  const firstId=audioManager.startupMusicId();
  if(firstId)audioManager.playMusic(firstId);
});
