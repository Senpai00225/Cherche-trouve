const allSuggestions = [
  {e:'🔧',t:"Fuite d'eau urgente"},{e:'🔧',t:"Installation de robinet"},
  {e:'🔧',t:"Débouchage de canalisation"},{e:'🔧',t:"Remplacement chauffe-eau"},
  {e:'⚡',t:"Panne électrique"},{e:'⚡',t:"Installation de prise électrique"},
  {e:'⚡',t:"Tableau électrique à vérifier"},{e:'⚡',t:"Câblage de maison"},
  {e:'🧱',t:"Construction de mur"},{e:'🧱',t:"Réparation de fissure"},
  {e:'🧱',t:"Dallage de terrasse"},{e:'🧱',t:"Enduit de façade"},
  {e:'💻',t:"Réparation ordinateur"},{e:'💻',t:"Installation réseau Wi-Fi"},
  {e:'💻',t:"Récupération de données"},{e:'💻',t:"Dépannage téléphone"},
  {e:'🧹',t:"Nettoyage de bureau"},{e:'🧹',t:"Nettoyage après travaux"},
  {e:'🧹',t:"Entretien de jardin"},{e:'🧹',t:"Grand ménage d'appartement"},
  {e:'🚚',t:"Livraison de colis"},{e:'🚚',t:"Transport de déménagement"},
  {e:'🚚',t:"Courses urgentes"},{e:'🚚',t:"Transport de marchandises"},
  {e:'🍳',t:"Cuisine à domicile"},{e:'🎨',t:"Peinture intérieure"},
  {e:'🌿',t:"Jardinage et espaces verts"},{e:'🏠',t:"Rénovation complète"},
  {e:'🏠',t:"Installation de carrelage"},{e:'🔐',t:"Serrurerie urgente"},
];

function onSearchInput(val) {
  document.getElementById('clearBtn').classList.toggle('show', val.length > 0);
  const box = document.getElementById('suggestions');
  if(val.length < 2){ box.classList.remove('open'); return; }
  const q = val.toLowerCase();
  const hits = allSuggestions.filter(s => s.t.toLowerCase().includes(q)).slice(0,6);
  if(!hits.length){ box.classList.remove('open'); return; }
  box.innerHTML = hits.map(s =>
    `<div class="suggestion-item" onmousedown="pickSuggestion('${s.t.replace(/'/g,"\\'")}')">
      <span class="s-icon">${s.e}</span>${s.t}</div>`).join('');
  box.classList.add('open');
}

function pickSuggestion(t){
  document.getElementById('searchInput').value = t;
  document.getElementById('clearBtn').classList.add('show');
  hideSuggestions();
}

function hideSuggestions(){ setTimeout(()=>document.getElementById('suggestions').classList.remove('open'),150); }

function clearSearch(){
  document.getElementById('searchInput').value='';
  document.getElementById('clearBtn').classList.remove('show');
  document.getElementById('suggestions').classList.remove('open');
  document.getElementById('searchInput').focus();
}

function setCategory(el,e,cat){
  addRipple(el,e);
  document.getElementById('searchInput').value=cat+' — ';
  document.getElementById('clearBtn').classList.add('show');
  document.getElementById('searchInput').focus();
}

function addRipple(el,e){
  const r=document.createElement('span'); r.className='ripple-effect';
  const rect=el.getBoundingClientRect();
  r.style.left=(e.clientX-rect.left-5)+'px'; r.style.top=(e.clientY-rect.top-5)+'px';
  el.appendChild(r); r.addEventListener('animationend',()=>r.remove());
}
