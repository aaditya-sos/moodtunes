document.addEventListener('DOMContentLoaded', () => {
  const songDatabase = {
    "telugu-happy": [
      { id: 101, title: "Panchadara Bomma", artist: "M.M. Keeravani" },
      { id: 102, title: "Butta Bomma", artist: "Armaan Malik" },
      { id: 103, title: "Inkem Inkem", artist: "Sid Sriram" }
    ],
    "telugu-sad": [
      { id: 104, title: "Adiga Adiga", artist: "Sid Sriram" },
      { id: 105, title: "Oye Oye", artist: "Siddharth" },
      { id: 106, title: "Evare", artist: "Vijay Yesudas" }
    ],
    "telugu-chill": [
      { id: 107, title: "O My Friend", artist: "Karthik" },
      { id: 108, title: "Samajavaragamana", artist: "Sid Sriram" },
      { id: 109, title: "Kshanam Kshanam", artist: "M.M. Keeravani" }
    ],
    "telugu-focus": [
      { id: 110, title: "Sahasam Swasaga", artist: "A.R. Rahman" },
      { id: 111, title: "Journey Theme", artist: "C. Sathya" },
      { id: 112, title: "Yeto Vellipoyindi", artist: "Ilaiyaraaja" }
    ],
    "telugu-energetic": [
      { id: 113, title: "Naatu Naatu", artist: "Rahul Sipligunj" },
      { id: 114, title: "Toplesi Poddi", artist: "Sagar" },
      { id: 115, title: "Dhimthana", artist: "Sukhwinder Singh" }
    ],
    "tamil-happy": [
      { id: 201, title: "Vaathi Coming", artist: "Anirudh" },
      { id: 202, title: "Arabic Kuthu", artist: "Anirudh" },
      { id: 203, title: "Kutti Story", artist: "Vijay" }
    ],
    "tamil-sad": [
      { id: 204, title: "Po Nee Po", artist: "Anirudh" },
      { id: 205, title: "Kanave Kanave", artist: "Anirudh" },
      { id: 206, title: "Munbe Vaa", artist: "Shreya Ghoshal" }
    ],
    "tamil-chill": [
      { id: 207, title: "The Life of Ram", artist: "Pradeep Kumar" },
      { id: 208, title: "Megham Karukatha", artist: "Dhanush" },
      { id: 209, title: "Naan Pizhai", artist: "Anirudh" }
    ],
    "tamil-focus": [
      { id: 210, title: "Vinmeen", artist: "Nivas K Prasanna" },
      { id: 211, title: "Kadhalaada", artist: "Pradeep Kumar" },
      { id: 212, title: "Ethir Neechal", artist: "Anirudh" }
    ],
    "tamil-energetic": [
      { id: 213, title: "Pathala Pathala", artist: "Anirudh" },
      { id: 214, title: "Naa Ready", artist: "Anirudh" },
      { id: 215, title: "Rakita Rakita", artist: "Santhosh Narayanan" }
    ],
    "hindi-happy": [
      { id: 301, title: "Mauja Hi Mauja", artist: "Mika Singh" },
      { id: 302, title: "Balam Pichkari", artist: "Vishal-Shekhar" },
      { id: 303, title: "Sooraj Dooba Hain", artist: "Arijit Singh" }
    ],
    "hindi-sad": [
      { id: 304, title: "Channa Mereya", artist: "Pritam" },
      { id: 305, title: "Tum Hi Ho", artist: "Arijit Singh" },
      { id: 306, title: "Agar Tum Saath Ho", artist: "Alka Yagnik" }
    ],
    "hindi-chill": [
      { id: 307, title: "Iktara", artist: "Kavita Seth" },
      { id: 308, title: "Khaabon Ke Parindey", artist: "Mohit Chauhan" },
      { id: 309, title: "Sham", artist: "Amit Trivedi" }
    ],
    "hindi-focus": [
      { id: 310, title: "Kun Faya Kun", artist: "A.R. Rahman" },
      { id: 311, title: "Lakshya Title", artist: "Shankar Mahadevan" },
      { id: 312, title: "Aashayein", artist: "KK" }
    ],
    "hindi-energetic": [
      { id: 313, title: "Zinda", artist: "Siddharth Mahadevan" },
      { id: 314, title: "Malhari", artist: "Vishal Dadlani" },
      { id: 315, title: "Jai Jai Shivshankar", artist: "Vishal-Shekhar" }
    ],
    "malayalam-happy": [
      { id: 401, title: "Jimikki Kammal", artist: "Shaan Rahman" },
      { id: 402, title: "Pistah", artist: "Shabareesh Varma" },
      { id: 403, title: "Kudukku", artist: "Shaan Rahman" }
    ],
    "malayalam-sad": [
      { id: 404, title: "Ethrayo Janmamayi", artist: "Sujatha" },
      { id: 405, title: "Oru Rathri Koodi", artist: "K.J. Yesudas" },
      { id: 406, title: "Akale", artist: "Pritam" }
    ],
    "malayalam-chill": [
      { id: 407, title: "Alare", artist: "Ayraan" },
      { id: 408, title: "Uyiril Thodu", artist: "Sooraj Santhosh" },
      { id: 409, title: "Paranne", artist: "Raghu Dixit" }
    ],
    "malayalam-focus": [
      { id: 410, title: "Pavizha Mazha", artist: "K.S. Harisankar" },
      { id: 411, title: "Darshana", artist: "Hesham Abdul Wahab" },
      { id: 412, title: "Malare", artist: "Vijay Yesudas" }
    ],
    "malayalam-energetic": [
      { id: 413, title: "Pala Palli", artist: "Jakes Bejoy" },
      { id: 414, title: "Aadharanjali", artist: "Sushin Shyam" },
      { id: 415, title: "Rockaankuthu", artist: "Anirudh" }
    ],
    "english-happy": [
      { id: 501, title: "Happy", artist: "Pharrell Williams" },
      { id: 502, title: "Uptown Funk", artist: "Bruno Mars" },
      { id: 503, title: "Shake It Off", artist: "Taylor Swift" }
    ],
    "english-sad": [
      { id: 504, title: "Someone Like You", artist: "Adele" },
      { id: 505, title: "Fix You", artist: "Coldplay" },
      { id: 506, title: "Stay With Me", artist: "Sam Smith" }
    ],
    "english-chill": [
      { id: 507, title: "Sunflower", artist: "Post Malone" },
      { id: 508, title: "Ocean Eyes", artist: "Billie Eilish" },
      { id: 509, title: "Location", artist: "Khalid" }
    ],
    "english-focus": [
      { id: 510, title: "Experience", artist: "Ludovico Einaudi" },
      { id: 511, title: "Stay", artist: "Hans Zimmer" },
      { id: 512, title: "Lo-Fi Beats", artist: "Chillhop" }
    ],
    "english-energetic": [
      { id: 513, title: "Blinding Lights", artist: "The Weeknd" },
      { id: 514, title: "Stronger", artist: "Kanye West" },
      { id: 515, title: "Eye of the Tiger", artist: "Survivor" }
    ]
  };

  let allPlaylists = JSON.parse(localStorage.getItem('mt_collections')) || { "My Favorites ❤️": [] };
  let currentView = Object.keys(allPlaylists)[0];

  const save = () => localStorage.setItem('mt_collections', JSON.stringify(allPlaylists));

  const refreshLibraryUI = () => {
    const viewSelect = document.getElementById('playlistViewSelect');
    const display = document.getElementById('playlistDisplay');
    viewSelect.innerHTML = Object.keys(allPlaylists).map(name => `<option value="${name}" ${name === currentView ? 'selected' : ''}>${name}</option>`).join('');
    const songs = allPlaylists[currentView] || [];
    display.innerHTML = songs.length ? songs.map((s, idx) => `
      <div class="song-card">
        <div class="song-info"><h4>${s.title}</h4><p>${s.artist}</p></div>
        <button class="remove-btn" onclick="removeSong(${idx})">❌</button>
      </div>`).join('') : `<p style="color:#666; font-size: 0.8rem; padding: 20px;">Library is empty.</p>`;
  };

  const showSongs = (mood, lang, isSurprise = false) => {
    const key = `${lang}-${mood}`;
    const list = document.getElementById('songList');
    const area = document.getElementById('recommendationArea');
    const intro = document.getElementById('djIntro');
    
    document.getElementById('moodSelect').value = mood;
    document.getElementById('langSelect').value = lang;

    if (isSurprise) {
      intro.innerHTML = `🎲 AI Random Pick: <span style="color:var(--neon-purple)">${mood.toUpperCase()}</span>`;
      area.style.animation = "surpriseGlow 1s ease";
    } else {
      intro.innerHTML = `🎧 Hand-picked <span style="color:var(--neon-blue)">${mood}</span> hits`;
      area.style.animation = "none";
    }

    const songs = songDatabase[key] || [];
    list.innerHTML = songs.length ? songs.map(s => `
      <div class="song-card">
        <div class="song-info">
          <h4>${s.title}</h4>
          <p>${s.artist}</p>
          <select id="target-${s.id}" class="target-select">
            ${Object.keys(allPlaylists).map(p => `<option value="${p}">${p}</option>`).join('')}
          </select>
        </div>
        <button class="add-btn" onclick="addSongToPlaylist(${s.id}, '${key}')">➕ Add</button>
      </div>`).join('') : `<p>No songs found for this combo.</p>`;
    area.classList.remove('hidden');
  };

  document.getElementById('generateBtn').onclick = () => {
    const m = document.getElementById('moodSelect').value;
    const l = document.getElementById('langSelect').value;
    if (!m || !l) return alert("Select Mood & Language! ✨");
    showSongs(m, l, false);
  };

  document.getElementById('surpriseBtn').onclick = () => {
    const keys = Object.keys(songDatabase);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const parts = randomKey.split('-');
    showSongs(parts[1], parts[0], true);
  };

  document.getElementById('createPlaylistBtn').onclick = () => {
    const name = document.getElementById('newPlaylistName').value.trim();
    if (name && !allPlaylists[name]) {
      allPlaylists[name] = [];
      currentView = name;
      document.getElementById('newPlaylistName').value = "";
      save(); refreshLibraryUI();
    }
  };

  document.getElementById('playlistViewSelect').onchange = (e) => { currentView = e.target.value; refreshLibraryUI(); };

  document.getElementById('deletePlaylistBtn').onclick = () => {
    if (Object.keys(allPlaylists).length > 1) { 
      delete allPlaylists[currentView]; currentView = Object.keys(allPlaylists)[0]; save(); refreshLibraryUI(); 
    }
  };

  window.addSongToPlaylist = (id, key) => {
    const song = songDatabase[key].find(s => s.id == id);
    const target = document.getElementById(`target-${id}`).value;
    if (!allPlaylists[target].some(item => item.id == id)) {
      allPlaylists[target].push(song); save(); refreshLibraryUI();
      alert("Added to " + target);
    }
  };

  window.removeSong = (idx) => { allPlaylists[currentView].splice(idx, 1); save(); refreshLibraryUI(); };

  refreshLibraryUI();
});