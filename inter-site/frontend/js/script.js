
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadNews() {
  const news = getData('news');
  const list = document.getElementById('news-list');
  if (!list) return;

  list.innerHTML = '';

  news.forEach(item => {
    const div = document.createElement('div');
    div.className = 'news-card';
    div.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
    `;
    list.appendChild(div);
  });
}
loadNews();

function loadPlayers() {
  const players = getData('players');
  const list = document.getElementById('players-list');
  if (!list) return;

  list.innerHTML = '';

  players.forEach(p => {
    const div = document.createElement('div');
    div.className = 'news-card';
    div.innerHTML = `
      <h3>${p.name} (#${p.number})</h3>
      <p>${p.position}</p>
    `;
    list.appendChild(div);
  });
}
loadPlayers();


function loadMatches() {
  const matches = getData('matches');
  const list = document.getElementById('matches-list');
  if (!list) return;

  list.innerHTML = '';

  matches.forEach(m => {
    const div = document.createElement('div');
    div.className = 'news-card';
    div.innerHTML = `
      <h3>${m.opponent}</h3>
      <p>${m.competition}</p>
      <p>${m.date}</p>
    `;
    list.appendChild(div);
  });
}
loadMatches();
