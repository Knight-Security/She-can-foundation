function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.submit-btn');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      e.target.querySelector('#successMsg').classList.add('show');
      btn.style.display = 'none';
      e.target.reset();
    }, 900);
  }
  let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  function applyTheme() {
    document.body.style.setProperty('--cream', dark ? '#140810' : '#fdf6f0');
    document.body.style.setProperty('--card',  dark ? '#1e1018' : '#fff8f5');
    document.body.style.setProperty('--deep',  dark ? '#f5e8ec' : '#1a0a10');
    document.body.style.setProperty('--muted', dark ? '#b38a95' : '#7a5a62');
    document.body.style.setProperty('--blush', dark ? 'rgba(232,82,106,.15)' : '#f9d4da');
    document.getElementById('darkBtn').textContent = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
    const footerTextColor = dark ? 'rgba(185,7,7,0.5)' : '#ffffff';
    document.querySelector('.footer-brand p').style.color = footerTextColor;
    document.querySelector('.footer-bottom').style.color = footerTextColor;
    document.querySelectorAll('.footer-links a').forEach(el => el.style.color = footerTextColor);
    document.querySelectorAll('.pillar-card h3').forEach(el => el.style.color = footerTextColor);
    document.querySelectorAll('.pillar-card p').forEach(el => el.style.color = footerTextColor);
    const pillarHeadingColor = dark ? '#000000' : '#ffffff';
    const pillarBodyColor    = '#ffffff';
    const pillarTagColor     = dark ? '#000000' : '#ffffff';
    const hull = dark ? '#ffffff': '#000000';
   document.querySelectorAll(".section-tag").forEach(el => {
    el.style.color = dark ? '#ffffff' : '#000000';
});
  }
  function toggleDark() { dark = !dark; applyTheme(); }
  applyTheme();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));