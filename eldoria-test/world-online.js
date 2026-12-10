import {config} from './online-config.js';
export function createWorldOnline({snapshot,onRows,onStatus}){
 let client=null,user=null,enabled=false,starting=false,busy=false,timer=null,joined=false,stamp=0,previous='',generation=0,failures=0;
 const setStatus=(text,connected=false)=>onStatus({enabled,starting,connected,text});
 const table=()=>client.from('eldoria_world_players');
 const checked=({data,error})=>{if(error)throw Error(error.message);return data};
 function empty(){onRows([]);}
 async function removeOwn(){if(client&&user&&joined){try{checked(await table().delete().eq('user_id',user.id));}catch(e){console.warn('World leave',e)}joined=false;}previous='';stamp=0;}
 async function tick(){
  if(!enabled||busy)return;busy=true;let epoch=generation;
  try{
   const p=snapshot();if(!p||document.hidden){await removeOwn();empty();if(epoch===generation)setStatus('Online · pausiert');return;}
   const sig=JSON.stringify(p),now=performance.now();
   if(!joined||sig!==previous||now-stamp>=5000){
    if(!joined){let old=checked(await table().select('user_id').eq('user_id',user.id).maybeSingle());
     if(old)checked(await table().update(p).eq('user_id',user.id));else checked(await table().insert({user_id:user.id,...p}));joined=true;
    }else checked(await table().update(p).eq('user_id',user.id));
    previous=sig;stamp=now;
   }
   if(epoch!==generation||!enabled){await removeOwn();return;}
   const rows=checked(await table().select('user_id,zone,x,z,yaw,moving,appearance,eldoria_players!inner(nickname)').eq('zone',p.zone).neq('user_id',user.id).order('last_seen',{ascending:false}).limit(32));
   if(epoch!==generation||!enabled)return;
   if(snapshot()?.zone!==p.zone){empty();return;}
   failures=0;onRows(rows||[]);setStatus('Online · '+(rows?.length||0)+' andere Spieler',true);
  }catch(e){if(epoch!==generation||!enabled)return;failures++;empty();setStatus('Online · Verbindungsfehler: '+(e.message||'Unbekannt'));if(failures>=3){enabled=false;clearInterval(timer);timer=null;await removeOwn();setStatus('Offline · Verbindung unterbrochen. Erneut verbinden.');}}
  finally{if(!enabled)await removeOwn();busy=false;}
 }
 async function start(){
  if(enabled||starting||busy)return false;starting=true;setStatus('Verbindung wird aufgebaut …');
  try{
   if(!config.url||!config.publishableKey)throw Error('Kein Eldoria-Server konfiguriert.');
   if(!client){let {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm');client=createClient(config.url,config.publishableKey,{auth:{storageKey:'eldoria-online-auth-v1',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});}
   const info=checked(await client.auth.getUser());if(!info.user)throw Error('Bitte zuerst im Online-Menü anmelden.');
   user=info.user;const profile=checked(await client.from('eldoria_players').select('nickname').eq('user_id',user.id).maybeSingle());if(!profile?.nickname)throw Error('Bitte im Online-Menü einen Spielernamen speichern.');
   enabled=true;generation++;failures=0;starting=false;setStatus('Online · Verbindung wird geprüft');timer=setInterval(tick,1200);await tick();return enabled;
  }catch(e){starting=false;enabled=false;setStatus('Offline · '+(e.message||String(e)));return false;}
 }
 async function stop(){if(starting)return;enabled=false;generation++;clearInterval(timer);timer=null;empty();setStatus('Offline');if(!busy)await removeOwn();}
 async function invite(id){if(!enabled||!client||!user||id===user.id)throw Error('Nicht verbunden.');checked(await client.from('eldoria_friends').insert({sender:user.id,receiver:id}));}
 document.addEventListener('visibilitychange',()=>{if(enabled)tick()});
 return {start,stop,invite,get enabled(){return enabled},get starting(){return starting}};
}
