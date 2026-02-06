const ADMIN_PASSWORD = "inter123";

document.addEventListener("DOMContentLoaded", () => {

  /* ================= LOGIN ================= */
  if (localStorage.getItem("adminLogged") === "true") {
    showAdmin();
  }

  /* ================= NOTÍCIAS ================= */
  const newsForm = document.getElementById("news-form");
  const newsAdminList = document.getElementById("news-admin-list");

  if (newsForm) {
    newsForm.addEventListener("submit", e => {
      e.preventDefault();

      const news = JSON.parse(localStorage.getItem("news")) || [];

      news.push({
        title: document.getElementById("news-title").value,
        summary: document.getElementById("news-summary").value,
        content: document.getElementById("news-content").value,
        date: new Date().toISOString()
      });

      localStorage.setItem("news", JSON.stringify(news));
      newsForm.reset();
      loadAdminNews();
    });
  }

  function loadAdminNews() {
    if (!newsAdminList) return;

    newsAdminList.innerHTML = "";
    const news = JSON.parse(localStorage.getItem("news")) || [];

    news.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "news-card";
      div.innerHTML = `
        <h3>${item.title}</h3>
        <small>${new Date(item.date).toLocaleDateString()}</small>
        <p>${item.summary}</p>
        <button onclick="deleteNews(${index})">Excluir</button>
      `;
      newsAdminList.appendChild(div);
    });
  }

  loadAdminNews();

  /* ================= JOGADORES ================= */
  const playerForm = document.getElementById("player-form");
  const playerList = document.getElementById("players-admin-list");

  if (playerForm) {
    playerForm.addEventListener("submit", e => {
      e.preventDefault();

      const players = JSON.parse(localStorage.getItem("players")) || [];

      players.push({
        name: document.getElementById("player-name").value,
        position: document.getElementById("player-position").value,
        number: document.getElementById("player-number").value
      });

      localStorage.setItem("players", JSON.stringify(players));
      playerForm.reset();
      loadAdminPlayers();
    });
  }

  function loadAdminPlayers() {
    if (!playerList) return;

    playerList.innerHTML = "";
    const players = JSON.parse(localStorage.getItem("players")) || [];

    players.forEach((player, index) => {
      const div = document.createElement("div");
      div.className = "news-card";
      div.innerHTML = `
        <h3>${player.name} (#${player.number})</h3>
        <p>Posição: ${player.position}</p>
        <button onclick="deletePlayer(${index})">Excluir</button>
      `;
      playerList.appendChild(div);
    });
  }

  loadAdminPlayers();

  /* ================= JOGOS ================= */
  const matchForm = document.getElementById("match-form");
  const matchAdminList = document.getElementById("matches-admin-list");

  if (matchForm) {
    matchForm.addEventListener("submit", e => {
      e.preventDefault();

      const matches = JSON.parse(localStorage.getItem("matches")) || [];

      matches.push({
        opponent: document.getElementById("match-opponent").value,
        competition: document.getElementById("match-competition").value,
        date: document.getElementById("match-date").value
      });

      localStorage.setItem("matches", JSON.stringify(matches));
      matchForm.reset();
      loadAdminMatches();
    });
  }

  function loadAdminMatches() {
    if (!matchAdminList) return;

    matchAdminList.innerHTML = "";
    const matches = JSON.parse(localStorage.getItem("matches")) || [];

    matches.forEach((match, index) => {
      const div = document.createElement("div");
      div.className = "news-card";
      div.innerHTML = `
        <h3>${match.opponent}</h3>
        <p>Competição: ${match.competition}</p>
        <small>${match.date}</small>
        <button onclick="deleteMatch(${index})">Excluir</button>
      `;
      matchAdminList.appendChild(div);
    });
  }

  loadAdminMatches();
});

/* ================= DELETE FUNCTIONS ================= */
function deletePlayer(index) {
  if (!confirm("Tem certeza que deseja excluir este jogador?")) return;

  const players = JSON.parse(localStorage.getItem("players")) || [];
  players.splice(index, 1);
  localStorage.setItem("players", JSON.stringify(players));
  location.reload();
}

function deleteNews(index) {
  if (!confirm("Tem certeza que deseja excluir esta notícia?")) return;

  const news = JSON.parse(localStorage.getItem("news")) || [];
  news.splice(index, 1);
  localStorage.setItem("news", JSON.stringify(news));
  location.reload();
}

function deleteMatch(index) {
  if (!confirm("Tem certeza que deseja excluir este jogo?")) return;

  const matches = JSON.parse(localStorage.getItem("matches")) || [];
  matches.splice(index, 1);
  localStorage.setItem("matches", JSON.stringify(matches));
  location.reload();
}

/* ================= LOGIN / LOGOUT ================= */
function login() {
  const input = document.getElementById("admin-password").value;
  const error = document.getElementById("login-error");

  if (input === ADMIN_PASSWORD) {
    localStorage.setItem("adminLogged", "true");
    showAdmin();
  } else {
    error.innerText = "Senha incorreta";
  }
}

function logout() {
  localStorage.removeItem("adminLogged");
  location.reload();
}

function showAdmin() {
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("admin-content").style.display = "block";
}
