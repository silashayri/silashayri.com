// Cursor spotlight on tiles
document.querySelectorAll('.tile').forEach((tile) => {
  tile.addEventListener('pointermove', (e) => {
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
    tile.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// GitHub stats (falls back to the static @handle if the request fails)
(async () => {
  const user = 'silashayri';
  try {
    const profile = await fetch(`https://api.github.com/users/${user}`).then((r) =>
      r.ok ? r.json() : Promise.reject()
    );
    document.getElementById('gh-meta').textContent =
      `@${user} · ${profile.public_repos} public repos · ${profile.followers} followers`;
  } catch (_) {
    /* keep the static fallback */
  }
})();
