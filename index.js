const input = document.getElementById('search');
const btn = document.getElementById('search-btn');
const results = document.getElementById('results');
const message = document.getElementById('message');

function setMessage(txt) {
  message.textContent = txt;
}

function clearResults() {
  results.innerHTML = '';
}

function createCard(user) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = user.avatar_url;
  img.alt = `${user.login} avatar`;
  img.className = 'avatar';

  const meta = document.createElement('div');
  meta.className = 'meta';

  const a = document.createElement('a');
  a.href = user.html_url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = user.login;
  a.className = 'login';

  const score = document.createElement('div');
  score.className = 'score';
  score.textContent = `Score: ${user.score !== undefined ? user.score.toFixed(2) : 'N/A'}`;

  meta.appendChild(a);
  meta.appendChild(score);

  card.appendChild(img);
  card.appendChild(meta);

  return card;
}

async function searchUsers(query) {
  // usa endpoint de search para obter score e melhores resultados
  const url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=30`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erro ${res.status}`);
  const data = await res.json();
  return data; // contém total_count e items
}

btn.addEventListener('click', async () => {
  const q = input.value.trim();
  clearResults();
  setMessage('');

  if (!q) {
    setMessage('Digite um termo para pesquisar.');
    return;
  }

  btn.disabled = true;
  setMessage('Carregando...');

  try {
    const data = await searchUsers(q);
    if (!data || !Array.isArray(data.items) || data.total_count === 0) {
      setMessage('Não foram encontrados usuários para esta pesquisa');
      return;
    }

    setMessage(`${data.total_count} resultado(s) aproximados`);
    // mostra até 30 itens retornados
    for (const user of data.items) {
      const card = createCard(user);
      results.appendChild(card);
    }

  } catch (err) {
    console.error(err);
    setMessage('Erro ao buscar usuários. Tente novamente mais tarde.');
  } finally {
    btn.disabled = false;
  }
});
