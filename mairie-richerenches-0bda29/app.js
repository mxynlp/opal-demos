// Menu mobile
const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
if (btn) btn.addEventListener('click', () => {
  const o = nav.classList.toggle('ouvert'); btn.setAttribute('aria-expanded', o);
});

// Mairie ouverte ? lundi, mardi, jeudi, vendredi 13 h 30 - 17 h 30 (heure de Paris)
// ponytail: jours fériés et fermetures exceptionnelles non gérés ; ajouter une liste de dates si la mairie le souhaite.
const statut = document.querySelector('.statut');
if (statut) {
  const p = new Intl.DateTimeFormat('fr-FR', {timeZone:'Europe/Paris', weekday:'short', hour:'2-digit', minute:'2-digit', hour12:false})
    .formatToParts(new Date()).reduce((a, x) => (a[x.type] = x.value, a), {});
  const jours = ['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'], j = jours.indexOf(p.weekday), m = +p.hour * 60 + +p.minute;
  const ouvre = [1,2,4,5], noms = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
  const ouvert = ouvre.includes(j) && m >= 810 && m < 1050;
  let txt;
  if (ouvert) txt = 'Ouverte jusqu’à 17 h 30';
  else if (ouvre.includes(j) && m < 810) txt = 'Fermée ce matin, ouverture à 13 h 30';
  else { let k = (j + 1) % 7; while (!ouvre.includes(k)) k = (k + 1) % 7; txt = 'Fermée, réouverture ' + (k === (j + 1) % 7 ? 'demain' : noms[k]) + ' à 13 h 30'; }
  statut.classList.toggle('ouvert', ouvert);
  statut.querySelector('.etat-txt').textContent = 'Mairie ' + txt.charAt(0).toLowerCase() + txt.slice(1);
}

// Recherche du guichet
const q = document.getElementById('q');
if (q) {
  const items = [...document.querySelectorAll('.liste-guichet li')], vide = document.querySelector('.aucun');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  q.addEventListener('input', () => {
    const t = norm(q.value.trim()); let n = 0;
    items.forEach(li => { const ok = !t || norm(li.textContent + ' ' + (li.dataset.mots || '')).includes(t); li.hidden = !ok; n += ok; });
    vide.style.display = n ? 'none' : 'block';
  });
}

// Filtres de l'agenda
document.querySelectorAll('.filtres').forEach(f => {
  const cible = document.getElementById(f.dataset.cible);
  f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    cible.querySelectorAll('li').forEach(li => li.hidden = b.dataset.cat !== 'tout' && li.dataset.cat !== b.dataset.cat);
  });
});

// Formulaire de contact : prépare un e-mail vers le bon service
const form = document.querySelector('form.contact');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const corps = `${d.get('message')}\r\n\r\n${d.get('nom')}${d.get('tel') ? '\r\n' + d.get('tel') : ''}`;
  location.href = `mailto:${d.get('service')}?subject=${encodeURIComponent(d.get('objet'))}&body=${encodeURIComponent(corps)}`;
});

// Visionneuse de photos
const lb = document.querySelector('dialog.lb');
if (lb) {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-lb]'); if (!a) return;
    e.preventDefault();
    const img = a.querySelector('img');
    lb.querySelector('img').src = a.href; lb.querySelector('img').alt = img.alt;
    lb.querySelector('p').innerHTML = a.closest('figure').querySelector('figcaption')?.innerHTML || '';
    lb.showModal();
  });
  lb.querySelector('.fermer').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
}
