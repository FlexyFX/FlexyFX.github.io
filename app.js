document.addEventListener('DOMContentLoaded',()=>{
  const openModal=id=>{const el=document.getElementById(id);if(el)el.classList.add('open')};
  document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.open)));
  const resetExpense=()=>{const form=document.querySelector('#expense-modal form');form?.reset();const id=document.getElementById('expense-id');if(id)id.value='';const title=document.getElementById('expense-title');if(title)title.textContent='Yeni harcama';desc?.classList.toggle('hidden',category?.value!=='Diğer')};
  document.querySelectorAll('.close-modal').forEach(b=>b.addEventListener('click',()=>{const backdrop=b.closest('.modal-backdrop');backdrop.classList.remove('open');if(backdrop.id==='expense-modal')resetExpense()}));
  document.querySelectorAll('.modal-backdrop').forEach(b=>b.addEventListener('click',e=>{if(e.target===b)b.classList.remove('open')}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal-backdrop.open').forEach(m=>m.classList.remove('open'))});
  const category=document.getElementById('category'),desc=document.getElementById('description-wrap');
  const syncDescription=()=>desc?.classList.toggle('hidden',category.value!=='Diğer');
  category?.addEventListener('change',syncDescription);
  document.querySelectorAll('.edit-expense').forEach(button=>button.addEventListener('click',()=>{
    try{const e=JSON.parse(button.dataset.expense);document.getElementById('expense-title').textContent='Harcamayı düzenle';document.getElementById('expense-id').value=e.id;document.getElementById('amount').value=e.amount;document.getElementById('expense-date').value=e.expense_date;category.value=e.category;document.getElementById('description').value=e.description||'';document.getElementById('note').value=e.note||'';syncDescription();openModal('expense-modal')}catch{}
  }));
  document.getElementById('expense-modal')?.addEventListener('click',e=>{if(e.target.id==='expense-modal'){document.getElementById('expense-title').textContent='Yeni harcama';document.querySelector('#expense-modal form').reset();document.getElementById('expense-id').value='';syncDescription()}});
  const menu=document.querySelector('.sidebar'),menuButton=document.getElementById('mobile-menu');
  menuButton?.addEventListener('click',()=>menu.classList.toggle('show'));
  document.querySelector('.main')?.addEventListener('click',e=>{if(innerWidth<=800&&menu.classList.contains('show')&&!menu.contains(e.target))menu.classList.remove('show')});
  const dataEl=document.getElementById('chart-data'),canvas=document.getElementById('donut-chart');
  if(dataEl&&canvas&&window.Chart){const d=JSON.parse(dataEl.textContent);new Chart(canvas,{type:'doughnut',data:{labels:d.labels,datasets:[{data:d.values,backgroundColor:d.colors,borderWidth:4,borderColor:'#fff',hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:'73%',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>`${c.label}: ${new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(c.raw)}`}}}}})}
});
