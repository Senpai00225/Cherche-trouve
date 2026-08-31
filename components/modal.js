function openModal(){
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('btnConfirm').onclick=()=>{closeModal();window.open(pendingWaUrl,'_blank');};
}

function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
}

function initModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) {
    overlay.addEventListener('click', function(e){
      if(e.target===this) closeModal();
    });
  }
}

document.addEventListener('DOMContentLoaded', initModal);
