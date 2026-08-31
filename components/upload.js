let photos = [];

function initUploadArea() {
  const ua = document.getElementById('uploadArea');
  if (!ua) return;
  ua.addEventListener('dragover', e => { e.preventDefault(); ua.classList.add('drag-over'); });
  ua.addEventListener('dragleave', () => ua.classList.remove('drag-over'));
  ua.addEventListener('drop', e => {
    e.preventDefault();
    ua.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
  });
}

function handleFiles(fl){
  for(const f of fl){
    if(photos.length>=3){alert('Maximum 3 photos.');break;}
    if(!['image/jpeg','image/png','image/webp'].includes(f.type))continue;
    if(f.size>5*1024*1024){alert(`${f.name} dépasse 5 Mo.`);continue;}
    const r=new FileReader();
    r.onload=e=>{photos.push({name:f.name,src:e.target.result});renderPhotos();};
    r.readAsDataURL(f);
  }
}

function renderPhotos(){
  const row = document.getElementById('photosRow');
  if (!row) return;
  row.innerHTML=photos.map((p,i)=>
    `<div class="photo-thumb"><img src="${p.src}"><button class="photo-remove" onclick="removePhoto(${i})">✕</button></div>`).join('');
}

function removePhoto(i){photos.splice(i,1);renderPhotos();}

document.addEventListener('DOMContentLoaded', initUploadArea);
