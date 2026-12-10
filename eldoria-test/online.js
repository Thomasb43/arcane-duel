import {config} from './online-config.js';
const $=id=>document.getElementById(id),status=t=>$('status').textContent=t;
let client=null,user=null,busy=false,presenceEnabled=false,heartbeat=null,refreshTimer=null;
const check=({data,error})=>{if(error)throw Error(error.message);return data};
const sayError=e=>status('Fehler: '+(e?.message||String(e)));
function action(fn){return async ev=>{ev?.preventDefault();if(busy)return;busy=true;try{await fn(ev)}catch(e){sayError(e)}finally{busy=false}}}
function row(root,name,actions=[]){let div=document.createElement('div');div.className='row';let label=document.createElement('span');label.textContent=name;div.append(label);for(let [title,fn] of actions){let b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=action(fn);div.append(b)}root.append(div)}
function table(name){return client.from('eldoria_'+name)}
function localData(){let roster=JSON.parse(localStorage.getItem('eldoria-roster-v1')||'null'),active=JSON.parse(localStorage.getItem('eldoria-alpha-01')||'null');if(!roster||!Array.isArray(roster.profiles)||!roster.profiles.length)throw Error('Erstelle zuerst einen lokalen Charakter im Spiel.');return {schema:1,roster,active}}
function validateBackup(b){if(!b||b.schema!==1||!b.roster||!Array.isArray(b.roster.profiles)||b.roster.profiles.length<1||b.roster.profiles.length>10||!b.roster.profiles.every(p=>p&&typeof p.id==='string'&&p.data&&typeof p.data==='object'&&typeof p.data.name==='string'))throw Error('Ungültiges oder inkompatibles Charakter-Backup.');if(!b.roster.profiles.some(p=>p.id===b.roster.active))throw Error('Aktiver Charakter fehlt.');return b}
async function refresh(){if(!user)return;let id=user.id;
 let [profile,backup,friends,groups,presence]=await Promise.all([
 table('players').select('nickname').eq('user_id',id).maybeSingle(),
 table('backups').select('updated_at').eq('user_id',id).maybeSingle(),
 table('friends').select('sender,receiver,status').limit(200),
 table('group_invites').select('leader,guest,status').limit(100),
 table('presence').select('user_id,last_seen').gt('last_seen',new Date(Date.now()-75000).toISOString()).limit(100)]);
 let p=check(profile),b=check(backup),f=check(friends),g=check(groups),live=check(presence),ids=[...new Set([...f.flatMap(q=>[q.sender,q.receiver]),...g.flatMap(q=>[q.leader,q.guest]),...live.map(q=>q.user_id)])].filter(v=>v!==id);
 let names=ids.length?check(await table('players').select('user_id,nickname').in('user_id',ids)):[];
 let name=k=>k===id?(p?.nickname||'Du'):(names.find(n=>n.user_id===k)?.nickname||'Spieler ohne Namen');
 $('identity').textContent=p?.nickname?'Angemeldet als '+p.nickname:'Angemeldet · Wähle einen öffentlichen Spielernamen.';
 if(document.activeElement!==$('nickname'))$('nickname').value=p?.nickname||'';
 $('backupInfo').textContent=b?'Cloud-Backup vom '+new Date(b.updated_at).toLocaleString('de-DE'):'Kein Cloud-Backup vorhanden.';
 $('restore').disabled=$('backupDelete').disabled=!b;
 let fr=$('friends');fr.replaceChildren();if(!f.length)row(fr,'Noch keine Freunde oder Anfragen.');
 for(let q of f){let other=q.sender===id?q.receiver:q.sender,buttons=[];
 if(q.status==='pending'&&q.receiver===id)buttons.push(['Annehmen',async()=>{check(await table('friends').update({status:'accepted'}).eq('sender',q.sender).eq('receiver',id));await refresh()}]);
 if(q.status==='accepted')buttons.push(['In Gruppe einladen',async()=>{check(await table('group_invites').insert({leader:id,guest:other}));await refresh()}]);
 buttons.push([q.status==='accepted'?'Entfernen':'Ablehnen / zurückziehen',async()=>{if(!confirm('Verbindung entfernen?'))return;check(await table('friends').delete().eq('sender',q.sender).eq('receiver',q.receiver));await refresh()}]);
 row(fr,name(other)+' · '+(q.status==='accepted'?'Freund':q.sender===id?'Anfrage gesendet':'Anfrage erhalten'),buttons);}
 let gr=$('groups');gr.replaceChildren();if(!g.length)row(gr,'Keine Gruppeneinladungen.');
 for(let q of g){let buttons=[];if(q.guest===id&&q.status==='pending')buttons.push(['Beitreten',async()=>{check(await table('group_invites').update({status:'accepted'}).eq('leader',q.leader).eq('guest',id));await refresh()}]);
 buttons.push([q.status==='accepted'?'Gruppe verlassen / entfernen':'Anfrage löschen',async()=>{check(await table('group_invites').delete().eq('leader',q.leader).eq('guest',q.guest));await refresh()}]);row(gr,(q.leader===id?'Deine Gruppe: '+name(q.guest):'Gruppe von '+name(q.leader))+' · '+(q.status==='accepted'?'Mitglied':'Einladung'),buttons)}
 let on=$('onlinePlayers');on.replaceChildren();let visible=live.filter(q=>q.user_id!==id&&names.some(n=>n.user_id===q.user_id));if(!visible.length)row(on,'Keine anderen sichtbaren Online-Spieler.');for(let q of visible)row(on,'● '+name(q.user_id));
}
async function pulse(){if(!user||!presenceEnabled||document.hidden)return;let id=user.id,v={last_seen:new Date().toISOString()},old=check(await table('presence').select('user_id').eq('user_id',id).maybeSingle());if(old)check(await table('presence').update(v).eq('user_id',id));else check(await table('presence').insert({user_id:id,...v}));}
async function stopPresence(){presenceEnabled=false;$('presence').checked=false;clearInterval(heartbeat);heartbeat=null;if(user)check(await table('presence').delete().eq('user_id',user.id))}
async function sessionChanged(session){clearInterval(refreshTimer);clearInterval(heartbeat);presenceEnabled=false;heartbeat=null;$('presence').checked=false;user=session?.user||null;$('auth').hidden=!!user;$('account').hidden=!user;if(user){await refresh();refreshTimer=setInterval(()=>{if(!busy&&!document.hidden)refresh().catch(sayError)},30000);status('Online-Bereich verbunden.')}else status('Bitte melde dich mit deinem Eldoria-Account an.')}
async function init(){if(!config.url||!config.publishableKey){$('setup').hidden=false;status('Offline-Modus · Kein Eldoria-Backend verbunden.');return}
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(config.url)||!config.publishableKey.startsWith('sb_publishable_'))throw Error('Nur eine eigene Supabase-Projekt-URL und ein öffentlicher Publishable Key sind erlaubt.');
 const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm');client=createClient(config.url,config.publishableKey,{auth:{storageKey:'eldoria-online-auth-v1',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 $('loginForm').onsubmit=action(async()=>{let data=check(await client.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value}));$('password').value='';await sessionChanged(data.session)});
 $('signup').onclick=action(async()=>{if(!$('loginForm').reportValidity())return;let data=check(await client.auth.signUp({email:$('email').value.trim(),password:$('password').value,options:{emailRedirectTo:location.origin+location.pathname}}));$('password').value='';if(data.session)await sessionChanged(data.session);else status('Bitte bestätige deine E-Mail-Adresse, bevor du dich anmeldest.')});
 $('logout').onclick=action(async()=>{try{await stopPresence()}finally{check(await client.auth.signOut());await sessionChanged(null)}});
 $('nickForm').onsubmit=action(async()=>{let v=$('nickname').value.trim(),id=user.id,p=check(await table('players').select('user_id').eq('user_id',id).maybeSingle());if(p)check(await table('players').update({nickname:v}).eq('user_id',id));else check(await table('players').insert({user_id:id,nickname:v}));await refresh();status('Spielername gespeichert.')});
 $('friendForm').onsubmit=action(async()=>{let p=check(await table('players').select('user_id').eq('nickname',$('friendName').value.trim()).maybeSingle());if(!p||p.user_id===user.id)throw Error('Kein anderer Spieler mit diesem Namen gefunden.');check(await table('friends').insert({sender:user.id,receiver:p.user_id}));$('friendName').value='';await refresh();status('Freundschaftsanfrage gesendet.')});
 $('presence').onchange=action(async()=>{if($('presence').checked){presenceEnabled=true;try{await pulse();heartbeat=setInterval(()=>pulse().catch(sayError),25000)}catch(e){presenceEnabled=false;$('presence').checked=false;throw e}}else await stopPresence();await refresh()});
 $('refresh').onclick=action(refresh);
 $('backup').onclick=action(async()=>{let data=validateBackup(localData());if(!confirm('Lokale Charaktere in deinem privaten Cloud-Backup speichern? Ein vorhandenes Backup wird ersetzt.'))return;let id=user.id,b=check(await table('backups').select('user_id').eq('user_id',id).maybeSingle()),v={data,updated_at:new Date().toISOString()};if(b)check(await table('backups').update(v).eq('user_id',id));else check(await table('backups').insert({user_id:id,...v}));await refresh();status('Cloud-Backup gespeichert.')});
 $('restore').onclick=action(async()=>{let b=check(await table('backups').select('data').eq('user_id',user.id).single()),v=validateBackup(b.data);if(!confirm('ACHTUNG: Alle lokalen Charaktere werden durch dieses Cloud-Backup ersetzt. Fortfahren?'))return;let old=localStorage.getItem('eldoria-roster-v1');if(old)localStorage.setItem('eldoria-roster-before-cloud-restore',old);let active=v.roster.profiles.find(p=>p.id===v.roster.active);localStorage.setItem('eldoria-roster-v1',JSON.stringify(v.roster));localStorage.setItem('eldoria-alpha-01',JSON.stringify(active.data));status('Backup wiederhergestellt. Kehre zum Spiel zurück.')});
 $('backupDelete').onclick=action(async()=>{if(!confirm('Privates Cloud-Backup endgültig löschen? Die lokalen Charaktere bleiben erhalten.'))return;check(await table('backups').delete().eq('user_id',user.id));await refresh();status('Cloud-Backup gelöscht.')});
 let data=check(await client.auth.getSession());await sessionChanged(data.session);
}
init().catch(e=>{sayError(e);$('setup').hidden=false;});
