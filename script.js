// KRX_404 Password Vault — 100% local, AES-256-GCM, PBKDF2
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
let key = null, items = [];
const $ = id => document.getElementById(id);

// Matrix rain
const c=$('rain'), ctx=c.getContext('2d');
function resize(){c.width=innerWidth;c.height=innerHeight}
resize(); addEventListener('resize',resize);
let drops=Array(Math.floor(innerWidth/18)).fill(0);
setInterval(()=>{ctx.fillStyle='rgba(3,3,9,.14)';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#00ff78';ctx.font='15px monospace';
drops.forEach((y,i)=>{ctx.fillText('01KRX404$#@'[Math.floor(Math.random()*12)],i*18,y*18);if(y*18>c.height&&Math.random()>.98)drops[i]=0;drops[i]++})},66);

// Typing
const lines=['coffre chiffré AES-256.','aucune donnée ne quitte ton navigateur.','un seul mot de passe maître à retenir.'];
let li=0,ci=0,del=false;
(function type(){const el=$('typed'),cur=lines[li];el.textContent=cur.slice(0,ci);
if(!del){ci++;if(ci>cur.length){del=true;return setTimeout(type,1400)}}else{ci--;if(ci===0){del=false;li=(li+1)%lines.length}}
setTimeout(type,del?18:45)})();

async function derive(master, salt){
  const base = await crypto.subtle.importKey('raw', enc.encode(master), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:200000, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
}
async function encryptData(data){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, enc.encode(JSON.stringify(data)));
  return {iv:b64(iv), data:b64(ct)};
}
async function decryptData(blob){
  const pt = await crypto.subtle.decrypt({name:'AES-GCM', iv:new Uint8Array(unb64(blob.iv))}, key, unb64(blob.data));
  return JSON.parse(dec.decode(pt));
}
function save(){ localStorage.setItem('krx-vault', JSON.stringify({salt:b64(window._salt), blob:window._blob})); }
async function persist(){ window._blob = await encryptData(items); save(); }

$('unlock').onclick = async () => {
  const master = $('master').value;
  if(master.length < 8){ $('lock-msg').textContent='Mot de passe maître trop court — au moins 8 caractères.'; return; }
  const stored = JSON.parse(localStorage.getItem('krx-vault') || 'null');
  window._salt = stored ? new Uint8Array(unb64(stored.salt)) : crypto.getRandomValues(new Uint8Array(16));
  key = await derive(master, window._salt);
  try { items = stored ? await decryptData(stored.blob) : []; }
  catch(e){ $('lock-msg').textContent='Mauvais mot de passe maître.'; return; }
  window._blob = stored ? stored.blob : await encryptData(items); save();
  $('lock-screen').classList.add('hidden'); $('vault-screen').classList.remove('hidden');
  document.querySelector('.status').textContent='● VAULT UNLOCKED';
  render();
};
$('lock').onclick = () => { key=null; items=[]; $('master').value=''; $('lock-screen').classList.remove('hidden'); $('vault-screen').classList.add('hidden'); };

function render(){
  const q = $('search').value.toLowerCase();
  $('list').innerHTML='';
  items.filter(it => (it.site+it.user).toLowerCase().includes(q)).forEach((it, idx) => {
    const liEl = document.createElement('li');
    liEl.innerHTML = `<b>${it.site}</b><small>${it.user}</small><small>••••••••</small><div class="actions"><button data-a="show">👁 Voir</button><button data-a="copy">📋 Copier</button><button data-a="del">🗑 Supprimer</button></div>`;
    liEl.querySelector('[data-a=show]').onclick = e => { const s = e.target.closest('li').querySelectorAll('small')[1]; s.textContent = s.textContent==='••••••••' ? it.pass : '••••••••'; };
    liEl.querySelector('[data-a=copy]').onclick = () => navigator.clipboard.writeText(it.pass);
    liEl.querySelector('[data-a=del]').onclick = async () => { items.splice(idx,1); await persist(); render(); };
    $('list').appendChild(liEl);
  });
}
$('search').oninput = render;
$('add-form').onsubmit = async e => {
  e.preventDefault();
  items.push({site:$('site').value.trim(), user:$('user').value.trim(), pass:$('pass').value});
  await persist(); render(); e.target.reset();
};
$('gen').onclick = () => {
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
  const arr=new Uint32Array(16); crypto.getRandomValues(arr);
  let out=''; for(let i=0;i<16;i++) out+=chars[arr[i]%chars.length];
  $('gen-out').textContent=out; $('pass').value=out;
};
$('export').onclick = () => {
  const blob = new Blob([localStorage.getItem('krx-vault')], {type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='krx-vault-backup.json'; a.click();
};
$('import-btn').onclick = () => $('import-file').click();
$('import-file').onchange = async e => {
  const text = await e.target.files[0].text();
  localStorage.setItem('krx-vault', text); location.reload();
};
