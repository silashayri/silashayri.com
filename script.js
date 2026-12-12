// Cursor spotlight on tiles
document.querySelectorAll('.tile').forEach((tile) => {
  tile.addEventListener('pointermove', (e) => {
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
    tile.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// Latest public repositories (falls back to the static tile if the request fails)
(async () => {
  const user = 'silashayri';
  try {
    const [profile, repos] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=10`).then((r) => (r.ok ? r.json() : Promise.reject()))
    ]);

    document.getElementById('gh-meta').textContent =
      `@${user} · ${profile.public_repos} public repos · ${profile.followers} followers`;

    const list = document.getElementById('repos');
    repos
      .filter((r) => !r.fork && r.name !== user)
      .slice(0, 3)
      .forEach((r) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.className = 'repo';
        a.href = r.html_url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const name = document.createElement('span');
        name.className = 'repo-name';
        name.textContent = r.name;
        const desc = document.createElement('span');
        desc.className = 'repo-desc';
        desc.textContent = r.description || r.language || 'Repository';

        a.append(name, desc);
        li.append(a);
        list.append(li);
      });

    if (list.children.length) {
      list.hidden = false;
      document.getElementById('gh-cta').hidden = true;
    }
  } catch (_) {
    /* keep the static fallback */
  }
})();
