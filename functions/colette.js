
const COLETTE_PW='jaimecolette';
const ADMIN_PW='colete';
const ESS=[['papier','Papier toilette'],['vaisselle','Produit vaisselle'],['toilettes','Produit pour nettoyer les toilettes'],['sol','Produit pour nettoyer le sol'],['aspirateur','Sacs pour l\u2019aspirateur'],['essuietout','Essuie-tout'],['sacspoubelle','Sacs poubelle']];
function j(d,s=200){return new Response(JSON.stringify(d),{status:s,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})}
async function init(env){
 await env.DB.batch([
  env.DB.prepare("CREATE TABLE IF NOT EXISTS colette_reservations(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,start TEXT,end TEXT,persons INTEGER,arrival TEXT,departure TEXT,anonymous INTEGER,code TEXT,created_at TEXT)"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS colette_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,text TEXT,created_at TEXT)"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS colette_essentials(key TEXT PRIMARY KEY,status TEXT,updated_by TEXT)"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS colette_generosity(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,item TEXT,created_at TEXT)")]);
 for(const [k] of ESS) await env.DB.prepare("INSERT OR IGNORE INTO colette_essentials(key,status,updated_by) VALUES(?,'ok','')").bind(k).run();
}
function gate(error){
 const html=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chez Colette</title>
 <style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f7f2e9;font-family:Georgia,serif;color:#3a2e2a;padding:24px;box-sizing:border-box}
 .card{text-align:center;max-width:380px;width:100%}.mono{letter-spacing:.35em;color:#b08d3e;font-size:13px}h1{font-weight:400}
 input{width:100%;box-sizing:border-box;padding:14px;border:1px solid #d8c9a8;border-radius:10px;text-align:center;font-size:16px;margin:12px 0}
 button{width:100%;padding:14px;border:0;border-radius:10px;background:#5e2129;color:#f7f2e9;font-size:16px;cursor:pointer}.err{color:#a33;min-height:20px}</style></head>
 <body><div class="card"><div class="mono">CHEZ COLETTE</div><h1>L'appartement de Colette à Paris</h1>
 <p>Réservé à la famille. Entrez le mot de passe.</p>
 <form method="POST" action="/__gate"><input type="password" name="password" autofocus placeholder="Mot de passe">
 <div class="err">${error?'Mot de passe incorrect, réessayez.':''}</div><button>Entrer</button></form></div></body></html>`;
 return new Response(html,{status:error?401:200,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}
const PAGE = "<!doctype html><html lang=\"fr\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>L'appartement de Colette \u00e0 Paris</title>\n<style>\nbody{margin:0;font-family:Georgia,serif;background:#f7f2e9;color:#3a2e2a}\nheader{text-align:center;padding:28px 16px 8px}.mono{letter-spacing:.35em;color:#b08d3e;font-size:13px}\nh1{font-weight:400;margin:8px 0 4px}nav{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:12px}\nnav button{border:1px solid #d8c9a8;background:#fff;border-radius:999px;padding:9px 16px;cursor:pointer;font-family:inherit}\nnav button.on{background:#5e2129;color:#f7f2e9}\nmain{max-width:760px;margin:0 auto;padding:8px 16px 60px}.card{background:#fff;border:1px solid #e6dcc4;border-radius:16px;padding:20px;margin:14px 0}\ninput,select,textarea{width:100%;box-sizing:border-box;padding:11px;border:1px solid #d8c9a8;border-radius:10px;margin:6px 0 12px;font-family:inherit;font-size:15px}\n.btn{background:#5e2129;color:#f7f2e9;border:0;border-radius:10px;padding:12px 20px;cursor:pointer;font-size:15px}\n.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.dow{text-align:center;color:#8a7663;font-size:12px;padding:4px}\n.day{min-height:58px;border:1px solid #eee2c8;border-radius:10px;padding:5px;font-size:12px;background:#fffdf7}\n.day b{font-size:14px}.occ{background:#f3e2d8}.full{background:#e8c9c0}.past{opacity:.45}\n.tag{display:block;background:#5e2129;color:#fff;border-radius:6px;padding:2px 5px;margin-top:3px;font-size:11px}\n.tag.anon{background:#8a7663}.row{display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px solid #f0e6d2;padding:10px 0}\n.small{color:#8a7663;font-size:13px}.msg{border-bottom:1px solid #f0e6d2;padding:10px 0}\nlabel{font-size:14px}.chk{width:auto;margin-right:8px}\n</style></head><body>\n<header><div class=\"mono\">CHEZ COLETTE</div><h1>L'appartement de Colette \u00e0 Paris</h1>\n<p class=\"small\">Bienvenue dans la famille \u2014 r\u00e9servez vos dates, prenez soin de l'appartement, et laissez-le plus propre que vous ne l'avez trouv\u00e9.</p></header>\n<nav id=\"nav\"></nav><main id=\"app\"></main>\n<script>\nconst $=s=>document.querySelector(s);let tab='cal',month=new Date();month.setDate(1);\nconst tabs=[['cal','Calendrier'],['disc','Discussion'],['ess','Les essentiels'],['gen','Cercle de la g\u00e9n\u00e9rosit\u00e9'],['rules',\"R\u00e8gles de l'appartement\"],['admin','Admin Colette']];\nfunction nav(){$('#nav').innerHTML=tabs.map(t=>`<button class=\"${tab===t[0]?'on':''}\" onclick=\"go('${t[0]}')\">${t[1]}</button>`).join('')}\nfunction go(t){tab=t;nav();render()}\nasync function api(p,m,b){const r=await fetch(p,{method:m||'GET',headers:{'Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Erreur');return d}\nconst fmt=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});\nasync function render(){const a=$('#app');a.innerHTML='<div class=\"card\">Chargement\u2026</div>';\ntry{\nif(tab==='cal'){const {reservations}=await api('/api/colette/reservations');\n const y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1),start=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate();\n let cells=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(d=>`<div class=\"dow\">${d}</div>`).join('')+'<div></div>'.repeat(start);\n for(let d=1;d<=days;d++){const date=new Date(y,m,d),iso=date.toISOString().slice(0,10);\n  const rs=reservations.filter(r=>r.start<=iso&&iso<r.end);const persons=rs.reduce((s,r)=>s+r.persons,0);\n  cells+=`<div class=\"day ${rs.length?(persons>=4||rs.length>=2?'full':'occ'):''} ${date<new Date(new Date().toDateString())?'past':''}\"><b>${d}</b>${rs.map(r=>`<span class=\"tag ${r.anonymous?'anon':''}\">${r.anonymous?'Occup\u00e9':r.name} \u00b7 ${r.persons} pers.</span>`).join('')}</div>`}\n a.innerHTML=`<div class=\"card\"><div class=\"row\"><button class=\"btn\" onclick=\"move(-1)\">\u2190</button><h2 style=\"margin:0;text-transform:capitalize\">${month.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</h2><button class=\"btn\" onclick=\"move(1)\">\u2192</button></div>\n <p class=\"small\">Maximum 4 personnes et 2 r\u00e9servations en m\u00eame temps. Les s\u00e9jours pass\u00e9s depuis plus d'une semaine deviennent anonymes.</p><div class=\"cal\">${cells}</div></div>\n <div class=\"card\"><h2>R\u00e9server</h2>\n <label>Votre pr\u00e9nom et nom</label><input id=\"name\">\n <label>Date d'arriv\u00e9e</label><input id=\"start\" type=\"date\"><label>Date de d\u00e9part</label><input id=\"end\" type=\"date\">\n <label>Nombre de personnes</label><select id=\"persons\"><option>1</option><option>2</option><option>3</option><option>4</option></select>\n <label>Heure d'arriv\u00e9e approximative</label><input id=\"arr\" type=\"time\"><label>Heure de d\u00e9part approximative</label><input id=\"dep\" type=\"time\">\n <label><input class=\"chk\" id=\"anon\" type=\"checkbox\">R\u00e9servation anonyme (afficher seulement \u00ab Occup\u00e9 \u00bb)</label><br><br>\n <button class=\"btn\" onclick=\"book()\">R\u00e9server</button><p id=\"out\"></p></div>\n <div class=\"card\"><h2>Annuler ma r\u00e9servation</h2><label>Code d'annulation re\u00e7u \u00e0 la r\u00e9servation</label><input id=\"code\">\n <button class=\"btn\" onclick=\"cancelRes()\">Annuler</button><p id=\"cout\"></p></div>`}\nif(tab==='disc'){const {messages}=await api('/api/colette/messages');\n a.innerHTML=`<div class=\"card\"><h2>Discussion</h2>${messages.map(x=>`<div class=\"msg\"><b>${x.name}</b> <span class=\"small\">${new Date(x.created_at).toLocaleString('fr-FR')}</span><br>${x.text}</div>`).join('')||'<p>Aucun message pour le moment.</p>'}\n <label>Votre pr\u00e9nom</label><input id=\"mname\"><label>Message</label><textarea id=\"mtext\" rows=\"3\"></textarea>\n <button class=\"btn\" onclick=\"postMsg()\">Envoyer</button></div>`}\nif(tab==='ess'){const {items}=await api('/api/colette/essentials');\n a.innerHTML=`<div class=\"card\"><h2>Les essentiels</h2><p class=\"small\">Signalez ce qui manque pour le prochain.</p>\n ${items.map(i=>`<div class=\"row\"><span>${i.label}<br><span class=\"small\">${i.status==='ok'?'Il en reste':'C\\u2019est fini / il en manque'}${i.updated_by?' \u00b7 signal\u00e9 par '+i.updated_by:''}</span></span>\n <button class=\"btn\" onclick=\"ess('${i.key}','${i.status==='ok'?'low':'ok'}')\">${i.status==='ok'?'Signaler fini':'Il en reste'}</button></div>`).join('')}\n <label>Votre pr\u00e9nom</label><input id=\"ename\" placeholder=\"Pour signer le signalement\"></div>`}\nif(tab==='gen'){const {items}=await api('/api/colette/generosity');\n a.innerHTML=`<div class=\"card\"><h2>Le cercle de la g\u00e9n\u00e9rosit\u00e9</h2><p class=\"small\">Ce que chacun laisse pour tout le monde : huile, sel, poivre, eau\u2026</p>\n ${items.map(i=>`<div class=\"msg\"><b>${i.item}</b> \u2014 laiss\u00e9 par ${i.name} <span class=\"small\">le ${new Date(i.created_at).toLocaleDateString('fr-FR')}</span></div>`).join('')||'<p>Rien pour le moment \u2014 \u00e0 vous de commencer !</p>'}\n <label>Votre pr\u00e9nom</label><input id=\"gname\"><label>Ce que vous laissez pour tout le monde</label><input id=\"gitem\">\n <button class=\"btn\" onclick=\"postGen()\">Ajouter</button></div>`}\nif(tab==='rules'){a.innerHTML=`<div class=\"card\"><h2>R\u00e8gles de l'appartement</h2>\n <p><b>La r\u00e8gle d'or : je laisse l'appartement plus propre que je ne l'ai trouv\u00e9.</b></p>\n <ul><li>Je ferme l'eau en partant.</li><li>Je ferme l'\u00e9lectricit\u00e9 en partant.</li>\n <li>Je signale dans \u00ab Les essentiels \u00bb ce qui vient \u00e0 manquer.</li>\n <li>Je r\u00e9serve mes dates sur le calendrier pour que la famille sache si l'appartement est libre.</li></ul></div>`}\nif(tab==='admin'){a.innerHTML=`<div class=\"card\"><h2>Espace de Colette</h2>\n <label>Mot de passe admin</label><input id=\"apw\" type=\"password\">\n <button class=\"btn\" onclick=\"admin()\">Voir qui est venu</button><p id=\"aout\"></p><div id=\"alist\"></div></div>`}\n}catch(e){a.innerHTML='<div class=\"card\">'+e.message+'</div>'}}\nfunction move(n){month.setMonth(month.getMonth()+n);render()}\nasync function book(){try{const d=await api('/api/colette/reservations','POST',{name:$('#name').value,start:$('#start').value,end:$('#end').value,persons:+$('#persons').value,arrival:$('#arr').value,departure:$('#dep').value,anonymous:$('#anon').checked});\n $('#out').innerHTML='\u2705 R\u00e9servation enregistr\u00e9e ! Votre code d\\u2019annulation : <b>'+d.code+'</b> \u2014 notez-le pr\u00e9cieusement.';setTimeout(render,4000)}catch(e){$('#out').textContent='\u274c '+e.message}}\nasync function cancelRes(){try{await api('/api/colette/cancel','POST',{code:$('#code').value});$('#cout').textContent='\u2705 R\u00e9servation annul\u00e9e.';setTimeout(render,1500)}catch(e){$('#cout').textContent='\u274c '+e.message}}\nasync function postMsg(){await api('/api/colette/messages','POST',{name:$('#mname').value,text:$('#mtext').value});render()}\nasync function ess(key,status){await api('/api/colette/essentials','POST',{key,status,name:$('#ename').value||'Un membre de la famille'});render()}\nasync function postGen(){await api('/api/colette/generosity','POST',{name:$('#gname').value,item:$('#gitem').value});render()}\nasync function admin(){try{const d=await api('/api/colette/admin','POST',{password:$('#apw').value});\n $('#alist').innerHTML='<p><a href=\"/api/colette/export?pw='+encodeURIComponent($('#apw').value)+'\">\u2b07 T\u00e9l\u00e9charger en Excel (CSV)</a></p>'+\n d.reservations.map(r=>`<div class=\"row\"><span><b>${r.name}</b>${r.anonymous?' (anonyme pour la famille)':''}<br><span class=\"small\">du ${r.start} au ${r.end} \u00b7 ${r.persons} pers. \u00b7 arriv\u00e9e ${r.arrival||'\u2014'} \u00b7 d\u00e9part ${r.departure||'\u2014'}</span></span>\n <button class=\"btn\" onclick=\"adminCancel(${r.id})\">Annuler</button></div>`).join('')||'<p>Aucune r\u00e9servation.</p>'}catch(e){$('#aout').textContent='\u274c '+e.message}}\nasync function adminCancel(id){await api('/api/colette/admin-cancel','POST',{password:$('#apw').value,id});admin()}\nnav();render();\n</script></body></html>";
export async function handleColette(request,env){
 const url=new URL(request.url),path=url.pathname,method=request.method;
 const cookie=request.headers.get('Cookie')||'';
 const authed=cookie.split(';').some(p=>p.trim()==='colette_gate=ok');
 if(path==='/__gate'&&method==='POST'){
   const form=await request.formData().catch(()=>null);
   const pw=String((form&&form.get('password'))||'').trim().toLowerCase().replace(/[\s']/g,'');
   if(pw===COLETTE_PW) return new Response(null,{status:303,headers:{Location:'/', 'Set-Cookie':'colette_gate=ok; Path=/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax'}});
   await new Promise(r=>setTimeout(r,1000)); return gate(true);
 }
 if(!authed) return gate(false);
 await init(env);
 if(path==='/'&&method==='GET') return new Response(PAGE,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 const body=method==='POST'?await request.json().catch(()=>({})):null;
 if(path==='/api/colette/reservations'&&method==='GET'){
   const {results}=await env.DB.prepare("SELECT name,start,end,persons,anonymous FROM colette_reservations ORDER BY start").all();
   const cutoff=new Date(Date.now()-7*864e5).toISOString().slice(0,10);
   return j({reservations:results.map(r=>{const old=r.end<cutoff;return{...r,anonymous:old?1:r.anonymous,name:(old||r.anonymous)?'':r.name}})});
 }
 if(path==='/api/colette/reservations'&&method==='POST'){
   const {name,start,end,persons,arrival,departure,anonymous}=body;
   if(!name||!start||!end||end<=start) return j({error:'Nom et dates valides requis (départ après arrivée).'},400);
   if(!(persons>=1&&persons<=4)) return j({error:'Entre 1 et 4 personnes.'},400);
   const {results}=await env.DB.prepare("SELECT start,end,persons FROM colette_reservations WHERE start<? AND end>?").bind(end,start).all();
   for(let d=new Date(start);d<new Date(end);d.setDate(d.getDate()+1)){
     const iso=d.toISOString().slice(0,10);
     const day=results.filter(r=>r.start<=iso&&iso<r.end);
     if(day.length>=2) return j({error:'Il y a déjà 2 réservations le '+iso+'.'},409);
     if(day.reduce((s,r)=>s+r.persons,0)+persons>4) return j({error:'Plus de 4 personnes le '+iso+'.'},409);
   }
   const code=Math.random().toString(36).slice(2,8).toUpperCase();
   await env.DB.prepare("INSERT INTO colette_reservations(name,start,end,persons,arrival,departure,anonymous,code,created_at) VALUES(?,?,?,?,?,?,?,?,?)")
     .bind(name,start,end,persons,arrival||'',departure||'',anonymous?1:0,code,new Date().toISOString()).run();
   return j({ok:true,code});
 }
 if(path==='/api/colette/cancel'&&method==='POST'){
   const r=await env.DB.prepare("DELETE FROM colette_reservations WHERE code=?").bind(String(body.code||'').trim().toUpperCase()).run();
   return r.meta.changes?j({ok:true}):j({error:'Code introuvable.'},404);
 }
 if(path==='/api/colette/messages'&&method==='GET'){
   const {results}=await env.DB.prepare("SELECT name,text,created_at FROM colette_messages ORDER BY id DESC LIMIT 100").all();
   return j({messages:results});
 }
 if(path==='/api/colette/messages'&&method==='POST'){
   if(!body.name||!body.text) return j({error:'Prénom et message requis.'},400);
   await env.DB.prepare("INSERT INTO colette_messages(name,text,created_at) VALUES(?,?,?)").bind(body.name.slice(0,60),body.text.slice(0,1000),new Date().toISOString()).run();
   return j({ok:true});
 }
 if(path==='/api/colette/essentials'&&method==='GET'){
   const {results}=await env.DB.prepare("SELECT key,status,updated_by FROM colette_essentials").all();
   return j({items:ESS.map(([key,label])=>({key,label,...(results.find(r=>r.key===key)||{status:'ok',updated_by:''})}))});
 }
 if(path==='/api/colette/essentials'&&method==='POST'){
   await env.DB.prepare("UPDATE colette_essentials SET status=?,updated_by=? WHERE key=?").bind(body.status,body.name||'',body.key).run();
   return j({ok:true});
 }
 if(path==='/api/colette/generosity'&&method==='GET'){
   const {results}=await env.DB.prepare("SELECT name,item,created_at FROM colette_generosity ORDER BY id DESC LIMIT 100").all();
   return j({items:results});
 }
 if(path==='/api/colette/generosity'&&method==='POST'){
   if(!body.name||!body.item) return j({error:'Prénom et article requis.'},400);
   await env.DB.prepare("INSERT INTO colette_generosity(name,item,created_at) VALUES(?,?,?)").bind(body.name.slice(0,60),body.item.slice(0,200),new Date().toISOString()).run();
   return j({ok:true});
 }
 if(path==='/api/colette/admin'&&method==='POST'){
   if(String(body.password||'').toLowerCase()!==ADMIN_PW) return j({error:'Mot de passe admin incorrect.'},401);
   const {results}=await env.DB.prepare("SELECT id,name,start,end,persons,arrival,departure,anonymous FROM colette_reservations ORDER BY start").all();
   return j({reservations:results});
 }
 if(path==='/api/colette/admin-cancel'&&method==='POST'){
   if(String(body.password||'').toLowerCase()!==ADMIN_PW) return j({error:'Mot de passe admin incorrect.'},401);
   await env.DB.prepare("DELETE FROM colette_reservations WHERE id=?").bind(body.id).run();
   return j({ok:true});
 }
 if(path==='/api/colette/export'&&method==='GET'){
   if((url.searchParams.get('pw')||'').toLowerCase()!==ADMIN_PW) return j({error:'Mot de passe admin incorrect.'},401);
   const {results}=await env.DB.prepare("SELECT name,start,end,persons,arrival,departure,anonymous FROM colette_reservations ORDER BY start").all();
   const csv='\ufeffNom;Arrivée;Départ;Personnes;Heure arrivée;Heure départ;Anonyme\n'+results.map(r=>[r.name,r.start,r.end,r.persons,r.arrival,r.departure,r.anonymous?'oui':'non'].join(';')).join('\n');
   return new Response(csv,{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="appartement-colette.csv"'}});
 }
 return j({error:'Introuvable'},404);
}
