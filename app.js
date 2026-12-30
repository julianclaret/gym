{
const LANG="en",PWA=true;
const EN={"Semaine": "Week", "Lundi": "Monday", "Mardi": "Tuesday", "Mercredi": "Wednesday", "Jeudi": "Thursday", "Vendredi": "Friday", "Samedi": "Saturday", "Dimanche": "Sunday", "Pectoraux": "Chest", "Dorsaux": "Lats", "Trapèzes": "Traps", "Lombaires": "Lower back", "Épaules antérieures": "Front delts", "Épaules latérales": "Side delts", "Épaules postérieures": "Rear delts", "Biceps": "Biceps", "Triceps": "Triceps", "Avant-bras": "Forearms", "Abdominaux": "Abs", "Obliques": "Obliques", "Quadriceps": "Quads", "Ischio-jambiers": "Hamstrings", "Fessiers": "Glutes", "Adducteurs": "Adductors", "Mollets": "Calves", "Développé couché": "Bench press", "Tractions": "Pull-ups", "Rowing barre": "Barbell row", "Développé militaire": "Overhead press", "Élévations latérales": "Lateral raises", "Curl biceps": "Biceps curl", "Extensions triceps poulie": "Triceps pushdown", "Squat": "Squat", "Soulevé de terre roumain": "Romanian deadlift", "Presse à cuisses": "Leg press", "Leg curl": "Leg curl", "Mollets debout": "Standing calf raise", "Crunch poulie": "Cable crunch", "Haut du corps": "Upper body", "Bas du corps": "Lower body", "+ Exercice": "+ Exercise", "+ Nouvelle": "+ New", "+ Séance": "+ Session", "1 touche : principal (1 série)": "1 tap: primary (1 set)", "2 touches : secondaire (0,5)": "2 taps: secondary (0.5)", "3 touches : retiré": "3 taps: removed", "Activer le son": "Turn sound on", "Ajouter": "Add", "Ajouter l'exercice": "Add exercise", "Ajouter un exercice": "Add an exercise", "Ajouter un muscle à la liste": "Add a muscle to the list", "Ajouter une séance le {d}": "Add a session on {d}", "Annuler": "Undo", "Aucun muscle sollicité pour l'instant.": "No muscles worked yet.", "Aucun résultat.": "No results.", "Aucune séance prévue aujourd'hui. Tu peux en lancer une ci-dessous.": "No session planned today. You can start one below.", "Aucune séance. Crée-en une pour y ajouter des exercices.": "No sessions yet. Create one to add exercises.", "Aujourd'hui": "Today", "Bibliothèque": "Library", "C'est reparti !": "Back to work!", "Cet exercice existe déjà.": "This exercise already exists.", "Change l'ordre pour cette séance uniquement.": "Changes the order for this workout only.", "Choisis au moins un muscle.": "Pick at least one muscle.", "Colle ici le texte exporté": "Paste the exported text here", "Colle un export ou choisis un fichier .json. Tes données actuelles seront remplacées (annulable).": "Paste an export or pick a .json file. Your current data will be replaced (you can undo).", "Commencer": "Start", "Confirmer ?": "Confirm?", "Copier": "Copy", "Copié ✓": "Copied ✓", "Couper le son": "Mute sound", "Crée d'abord une séance dans l'onglet": "First create a session in the tab", "Descendre {e}": "Move {e} down", "Donne un nom à l'exercice.": "Give the exercise a name.", "Données importées": "Data imported", "Dupliquer": "Duplicate", "Enregistrement…": "Saving…", "Enregistrer": "Save", "Enregistrer et fermer": "Save and close", "Ensuite : {e}": "Next: {e}", "Ensuite : {e}, série {a}/{b}": "Next: {e}, set {a}/{b}", "Entraînement": "Workout", "Ex. Développé incliné haltères": "E.g. Incline dumbbell press", "Ex. Grand dentelé": "E.g. Serratus", "Exemples pour démarrer : modifie-les librement ou vide tout dans Sauvegarde › Importer.": "Sample data to get started: edit freely, or clear everything in Backup › Import.", "Exemples rechargés": "Samples reloaded", "Exercice": "Exercise", "Exercice terminé · suivant": "Exercise done · next", "Exercices": "Exercises", "Exercices › Muscles": "Exercises › Muscles", "Exporter": "Export", "Fais une sauvegarde de temps en temps : si tu effaces les données de Chrome ou désinstalles l'appli, ta base est perdue.": "Back up now and then: if you clear Chrome's data or uninstall the app, your data is lost.", "Fichier chargé : touche Importer.": "File loaded: tap Import.", "Fichier enregistré dans Téléchargements": "File saved to Downloads", "Fourchette de séries visée par semaine pour chaque muscle.": "Target range of weekly sets for each muscle.", "Garde une copie de ta base (notes, mail…) pour la restaurer ou la transférer.": "Keep a copy of your data (notes, email…) to restore or move it.", "Importer": "Import", "La sauvegarde en ligne a échoué — données gardées sur cet appareil": "Online save failed — data kept on this device", "Lancer cette séance": "Start this session", "Ma semaine": "My week", "Max": "Max", "Maximum {e}": "Maximum {e}", "Min": "Min", "Minimum {e}": "Minimum {e}", "Modifier": "Edit", "Modifier l'exercice": "Edit exercise", "Moins": "Less", "Moins 15 secondes": "Minus 15 seconds", "Moins une série": "One set less", "Monter {e}": "Move {e} up", "Muscle": "Muscle", "Muscles": "Muscles", "Muscles sollicités": "Muscles worked", "Nom de l'exercice": "Exercise name", "Nom de la séance": "Session name", "Nouvel exercice": "New exercise", "Objectifs réglables dans": "Targets can be set in", "Ordre des exercices": "Exercise order", "Passer": "Skip", "Plus": "More", "Plus 15 secondes": "Plus 15 seconds", "Plus une série": "One more set", "Recharger les exemples": "Reload samples", "Rechercher": "Search", "Rechercher un exercice": "Search exercises", "Repartir de zéro": "Start over", "Repos": "Rest", "Repos entre les séries": "Rest between sets", "Repos terminé": "Rest over", "Retirer": "Remove", "Retirer {e} du {d}": "Remove {e} from {d}", "Réorganiser": "Reorder", "Sauvegarde": "Backup", "Supprimer": "Delete", "Supprimer {e}": "Delete {e}", "Séance": "Session", "Séance précédente remplacée": "Previous workout replaced", "Séance retirée du {d}": "Session removed from {d}", "Séance terminée": "Workout complete", "Séance terminée : {n} série validée": "Workout finished: {n} set completed", "Séance terminée : {n} séries validées": "Workout finished: {n} sets completed", "Séance vide pour l'instant.": "This session is empty for now.", "Séance {n}": "Session {n}", "Séances": "Sessions", "Série {n} validée, toucher pour annuler": "Set {n} done, tap to undo", "Séries": "Sets", "Séries par muscle sur la semaine": "Sets per muscle this week", "Séries par muscle · muscle secondaire compté 0,5": "Sets per muscle · secondary muscle counts 0.5", "Ta base est vide :": "Your library is empty:", "Ta base est vide : ajoute ton premier exercice.": "Your library is empty: add your first exercise.", "Terminer": "Finish", "Terminé": "Done", "Texte invalide : colle un export complet.": "Invalid text: paste a complete export.", "Texte sélectionné : copie-le manuellement.": "Text selected: copy it manually.", "Tout a été effacé": "Everything was cleared", "Tout effacer": "Clear everything", "Toutes les séances": "All sessions", "Télécharger le fichier": "Download file", "Valide chaque série d'un toucher : le chrono de repos de l'exercice démarre et sonne à la fin. Le réglage du repos se fait dans Exercices.": "Tap to complete each set: the exercise's rest timer starts and beeps when it ends. Rest time is set in Exercises.", "Valider la série {n}": "Complete set {n}", "au-dessus": "above", "aucun muscle": "no muscles", "crée d'abord des exercices": "create exercises first", "dans aucune séance": "in no session", "dans la cible": "on target", "dans {n} séance": "in {n} session", "dans {n} séances": "in {n} sessions", "lancé automatiquement après chaque série validée": "starts automatically after each completed set", "muscles dans la cible": "muscles on target", "placée {n}× dans la semaine": "scheduled {n}× this week", "principal": "primary", "repos": "rest", "secondaire": "secondary", "sous l'objectif": "below target", "séance en cours": "workout in progress", "séances": "sessions", "séries au total": "total sets", "zone cible": "target zone", "{a} / {b} séries": "{a} / {b} sets", "{e} (copie)": "{e} (copy)", "{n} exercice": "{n} exercise", "{n} exercices": "{n} exercises", "{n} série": "{n} set", "{n} séries": "{n} sets", "{n} séries validées en {m} min. Bravo !": "{n} sets completed in {m} min. Well done!", "« {e} » retiré de la séance": "“{e}” removed from the session", "« {e} » supprimé": "“{e}” deleted", "« {e} » supprimée": "“{e}” deleted", "à suivre": "up next", "✓ Sauvegardé automatiquement": "✓ Saved automatically", "✓ Sauvegardé sur ce téléphone": "✓ Saved on this phone", "✓ Sauvegardé sur cet appareil": "✓ Saved on this device", "+ Ajouter un exercice": "+ Add an exercise", "+ Ajouter une séance": "+ Add a session", "Ajouter un muscle, ex. Grand dentelé": "Add a muscle, e.g. Serratus", "Bas": "Lower", "Chronomètre de repos": "Rest timer", "Déplacer {e} (flèches haut et bas)": "Move {e} (up and down arrows)", "Exemples pour démarrer : modifie-les librement ou vide tout dans Sauvegarde.": "Sample data to get started: edit freely, or clear everything in Backup.", "Fais glisser les poignées : l'ordre change pour cette séance uniquement.": "Drag the handles: the order changes for this workout only.", "Gainage": "Core", "Haut": "Upper", "Inutilisés": "Unused", "Lancer · {n}": "Start · {n}", "Mode clair": "Light mode", "Mode sombre": "Dark mode", "Modifier {e}": "Edit {e}", "Nouvelle séance": "New session", "Objectifs": "Targets", "Passer en mode clair": "Switch to light mode", "Passer en mode sombre": "Switch to dark mode", "Rechercher parmi {n} exercices": "Search {n} exercises", "Retirer {e}": "Remove {e}", "Séries par muscle": "Sets per muscle", "Terminer la séance": "Finish workout", "Tous": "All", "ambre": "amber", "aujourd'hui": "today", "bleu": "blue", "en dessous": "below", "moins": "less", "rouge": "red", "tout voir": "see all"};
const _=(s,o)=>{let r=LANG==="en"&&EN[s]!=null?EN[s]:s;if(o)r=r.replace(/\{(\w+)\}/g,(m,k)=>o[k]);return r};
const pl=(n,one,many)=>_(n>1?many:one,{n});
const KEY=LANG==="en"?"training-volume-v1":"carnet-volume-v1";
const MUS0=[["pec","Pectoraux"],["dos","Dorsaux"],["trap","Trapèzes"],["lomb","Lombaires"],["epa","Épaules antérieures"],["epl","Épaules latérales"],["epp","Épaules postérieures"],["bic","Biceps"],["tri","Triceps"],["avb","Avant-bras"],["abs","Abdominaux"],["obl","Obliques"],["quad","Quadriceps"],["isc","Ischio-jambiers"],["fes","Fessiers"],["add","Adducteurs"],["mol","Mollets"]];
const DAYS=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"].map(d=>_(d));
const REST0=90;
const uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>{const s=(Math.round(n*10)/10).toString();return LANG==="en"?s:s.replace(".",",")};
const mmss=sec=>{const t=Math.max(0,Math.ceil(sec));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const todayIdx=()=>(new Date().getDay()+6)%7;
const $=id=>document.getElementById(id);
const CHECK=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>`;
const UP=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`;
const DOWN=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
const SND_ON=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`;
const SND_OFF=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>`;
document.documentElement.lang=LANG;
if(/\.netlify\.app$/.test(location.hostname))document.documentElement.classList.add("nlfy");
for(const el of document.querySelectorAll("[data-tl]")){el.setAttribute("aria-label",_(el.dataset.tl));el.title=_(el.dataset.tl)}
$("rest").setAttribute("aria-label",_("Chronomètre de repos"));

function baseMuscles(){return MUS0.map(([id,name])=>({id,name:_(name),min:10,max:20}))}
function sample(){
  const ex=[["Développé couché",{pec:1,tri:.5,epa:.5},150],["Tractions",{dos:1,bic:.5,epp:.5},120],["Rowing barre",{dos:1,trap:.5,bic:.5,epp:.5},120],["Développé militaire",{epa:1,epl:.5,tri:.5},120],["Élévations latérales",{epl:1},60],["Curl biceps",{bic:1,avb:.5},75],["Extensions triceps poulie",{tri:1},75],["Squat",{quad:1,fes:1,add:.5,lomb:.5},180],["Soulevé de terre roumain",{isc:1,fes:1,lomb:.5},150],["Presse à cuisses",{quad:1,fes:.5},120],["Leg curl",{isc:1},75],["Mollets debout",{mol:1},60],["Crunch poulie",{abs:1,obl:.5},60]].map(([name,m,rest])=>({id:uid(),name:_(name),m,rest}));
  const E=n=>ex.find(e=>e.name===_(n)).id;
  const mk=(name,list)=>({id:uid(),name:_(name),items:list.map(([n,s])=>({ex:E(n),sets:s}))});
  const a=mk("Haut du corps",[["Développé couché",4],["Tractions",4],["Développé militaire",3],["Rowing barre",3],["Élévations latérales",3],["Curl biceps",3],["Extensions triceps poulie",3]]);
  const b=mk("Bas du corps",[["Squat",4],["Soulevé de terre roumain",3],["Presse à cuisses",3],["Leg curl",3],["Mollets debout",4],["Crunch poulie",3]]);
  return {v:1,sample:true,sound:true,theme:null,muscles:baseMuscles(),ex,sessions:[a,b],week:[[a.id],[b.id],[],[a.id],[b.id],[],[]],live:null};
}
function valid(o){return o&&Array.isArray(o.muscles)&&Array.isArray(o.ex)&&Array.isArray(o.sessions)&&Array.isArray(o.week)&&o.week.length===7}
function clean(o){
  const muscles=o.muscles.filter(m=>m&&m.id&&m.name).map(m=>({id:String(m.id),name:String(m.name).slice(0,60),min:Math.max(0,+m.min||0),max:Math.max(0,+m.max||0),custom:!!m.custom}));
  const mid=new Set(muscles.map(m=>m.id));
  const ex=o.ex.filter(e=>e&&e.id&&e.name).map(e=>{const m={};for(const [k,c] of Object.entries(e.m||{}))if(mid.has(k))m[k]=+c===.5?.5:1;return{id:String(e.id),name:String(e.name).slice(0,80),m,rest:e.rest==null?REST0:clamp(Math.round(+e.rest)||0,0,600),...(e.eq?{eq:String(e.eq).slice(0,30)}:{})}});
  const eid=new Set(ex.map(e=>e.id));
  const sessions=o.sessions.filter(s=>s&&s.id).map(s=>({id:String(s.id),name:String(s.name||_("Séance")).slice(0,60),items:(s.items||[]).filter(i=>eid.has(i.ex)).map(i=>{const o={ex:i.ex,sets:clamp(Math.round(+i.sets)||1,1,50)};if(i.link)o.link=true;if(i.grest!=null)o.grest=clamp(Math.round(+i.grest)||0,0,600);if(i.gtrans!=null)o.gtrans=clamp(Math.round(+i.gtrans)||0,0,240);return o})}));
  const sid=new Set(sessions.map(s=>s.id));
  let live=null;const L=o.live;
  if(L&&sid.has(L.sid)){live={sid:L.sid,day:clamp(+L.day||0,0,6),t0:+L.t0||Date.now(),done:Array.isArray(L.done)?L.done.map(n=>Math.max(0,+n||0)):[],order:Array.isArray(L.order)?L.order.map(n=>+n):[],cur:Math.max(0,+L.cur||0),restUntil:+L.restUntil||0,restTotal:+L.restTotal||0,restKind:L.restKind==="trans"?"trans":"rest"}}
  return {v:1,sample:!!o.sample,sound:o.sound!==false,theme:o.theme==="dark"||o.theme==="light"?o.theme:null,muscles,ex,sessions,week:o.week.map(d=>(Array.isArray(d)?d:[]).filter(x=>sid.has(x))),live};
}

/* ---------- état et sauvegarde ---------- */
let S,hadLocal=false;
try{const t=localStorage.getItem(KEY);if(t){const o=JSON.parse(t);if(valid(o)){S=clean(o);hadLocal=true}}}catch(e){}
if(!S)S=sample();
let dbDoc=null,touched=false,chain=Promise.resolve(),tmr=0,dbDone=false,curStat="wait";
const STAT={ok:_("✓ Sauvegardé automatiquement"),wait:_("Enregistrement…"),local:PWA?_("✓ Sauvegardé sur ce téléphone"):_("✓ Sauvegardé sur cet appareil"),err:_("La sauvegarde en ligne a échoué — données gardées sur cet appareil")};
function setStat(k){curStat=k;const el=$("stat");if(el)el.textContent=STAT[k]}
function save(){
  touched=true;
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(dbDoc){setStat("wait");clearTimeout(tmr);tmr=setTimeout(()=>{const body={data:JSON.stringify(S),at:Date.now()};chain=chain.then(()=>dbDoc.set(body)).then(()=>setStat("ok"),()=>setStat("err"))},700)}
  else setStat(dbDone?"local":"wait");
}
if(PWA){
  dbDone=true;curStat="local";
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}else (async()=>{
  try{
    if(window.claude&&claude.use){
      const [d,u]=await Promise.all([claude.use("db"),claude.use("user")]);
      if(d&&u){
        const id=await u.id();
        const ref=d.collection("data/users/"+id).doc("state");
        let v=null;
        try{const snap=await Promise.race([ref.get(),new Promise((_r,r)=>setTimeout(()=>r(new Error("t")),10000))]);v=snap&&typeof snap.data==="function"?snap.data():snap}catch(e){}
        dbDoc=ref;
        if(v&&typeof v.data==="string"&&!touched){try{const o=JSON.parse(v.data);if(valid(o)){S=clean(o);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}render()}}catch(e){}}
        else if(touched||hadLocal)save();
      }
    }
  }catch(e){}
  dbDone=true;if(!touched||!dbDoc)setStat(dbDoc?"ok":"local");
})();

/* ---------- annuler ---------- */
let undoSnap=null,tt=0;
$("tundo").textContent=_("Annuler");
function toast(msg,undo){$("tmsg").textContent=msg;$("tundo").style.display=undo?"":"none";$("toast").classList.add("on");clearTimeout(tt);tt=setTimeout(()=>$("toast").classList.remove("on"),6000)}
function commit(fn,msg){
  const before=JSON.stringify(S);fn();save();render();
  if(msg){undoSnap=before;toast(msg,true)}
}
$("tundo").onclick=()=>{if(undoSnap){S=JSON.parse(undoSnap);undoSnap=null;save();render()}$("toast").classList.remove("on")};

/* ---------- calculs ---------- */
const exOf=id=>S.ex.find(e=>e.id===id);
const sesOf=id=>S.sessions.find(s=>s.id===id);
const mName=id=>(S.muscles.find(m=>m.id===id)||{}).name||"?";
function add(a,b){for(const k in b)a[k]=(a[k]||0)+b[k];return a}
function volSes(s){const v={};for(const it of s.items){const e=exOf(it.ex);if(!e)continue;for(const [m,c] of Object.entries(e.m))v[m]=(v[m]||0)+c*it.sets}return v}
function setsSes(s){return s.items.reduce((a,i)=>a+i.sets,0)}
function volDay(d){const v={};for(const id of S.week[d]){const s=sesOf(id);if(s)add(v,volSes(s))}return v}
function volWeek(){const v={};for(let d=0;d<7;d++)add(v,volDay(d));return v}

function bars(v,target){
  const ms=S.muscles.filter(m=>target||v[m.id]);
  if(!ms.length)return `<p class="empty">${_("Aucun muscle sollicité pour l'instant.")}</p>`;
  const top=Math.max(1,...ms.map(m=>Math.max(v[m.id]||0,target?m.max:0)))*1.06;
  return ms.map(m=>{const x=v[m.id]||0;const st=!target?"":x<m.min?"lo":x>m.max?"hi":"ok";
    return `<div class="bar ${st}"><span class="bl" title="${esc(m.name)}">${esc(m.name)}</span><span class="bt">${target&&m.max>0?`<i class="zone" style="left:${m.min/top*100}%;width:${Math.max(0,m.max-m.min)/top*100}%"></i>`:""}<b style="width:${x/top*100}%"></b></span><span class="bv">${fmt(x)}${target?` <small>/ ${m.min}–${m.max}</small>`:""}</span></div>`}).join("");
}
const tags=e=>Object.entries(e.m).sort((a,b)=>b[1]-a[1]).map(([m,c])=>`<span class="tag ${c===1?"p":"s"}">${esc(mName(m))}</span>`).join("")||`<span class="mute">${_("aucun muscle")}</span>`;
const musShort=e=>Object.entries(e.m).sort((a,b)=>b[1]-a[1]).map(([m,c])=>esc(mName(m))+(c===1?"":" ½")).join(" · ");

/* ---------- son, vibration, écran allumé ---------- */
let ac=null,beeps=[];
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume()}catch(e){ac=null}}
function cancelBeep(){for(const o of beeps){try{o.stop()}catch(e){}}beeps=[]}
function beepAt(delay){
  if(!S.sound||!ac)return;
  const t0=ac.currentTime+Math.max(0,delay);
  [[0,880],[.3,880],[.6,1320]].forEach(([o,f])=>{try{
    const osc=ac.createOscillator(),g=ac.createGain();osc.type="sine";osc.frequency.value=f;
    g.gain.setValueAtTime(.0001,t0+o);g.gain.exponentialRampToValueAtTime(.6,t0+o+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+o+(f>1000?.45:.22));
    osc.connect(g);g.connect(ac.destination);osc.start(t0+o);osc.stop(t0+o+.5);beeps.push(osc);
  }catch(e){}});
}
function scheduleBeep(){cancelBeep();const L=S.live;if(L&&L.restUntil>Date.now())beepAt((L.restUntil-Date.now())/1000)}
let wl=null;
async function wake(){try{if(S.live&&navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){wake();tick()}});

/* ---------- chrono de repos ---------- */
let ti=0,flash="";
function startTick(){if(!ti)ti=setInterval(tick,250)}
function stopTick(){clearInterval(ti);ti=0}
function restLabel(){return liveNext()}
let flashKind="rest";
function tick(){
  const L=S.live;
  if(!L||!L.restUntil){stopTick();return}
  const rem=L.restUntil-Date.now();
  if(rem<=0){
    L.restUntil=0;stopTick();
    if(!beeps.length){audio();beepAt(0)}
    beeps=[];
    try{navigator.vibrate&&navigator.vibrate([250,120,250,120,400])}catch(e){}
    flashKind=L.restKind||"rest";flash=restLabel()||"…";renderRest();
    setTimeout(()=>{flash="";renderRest()},4000);
    save();return;
  }
  const t=$("rTime"),b=$("rBar");
  if(t)t.textContent=mmss(rem/1000);
  if(b)b.style.width=Math.min(100,rem/Math.max(1,L.restTotal)*100)+"%";
}
function renderRest(){
  const el=$("rest"),L=S.live;
  if(flash){el.className="on go";el.innerHTML=`<div class="rt"><div><div class="rl">${flashKind==="trans"?"Transition over":_("Repos terminé")}</div><div class="rn" style="font-size:38px">${flashKind==="trans"?"Go!":_("C'est reparti !")}</div><div class="rl">${esc(flash)}</div></div><button data-act="rOk">OK</button></div>`;document.body.classList.add("resting");return}
  if(!L||!L.restUntil||L.restUntil<=Date.now()){el.className="";el.innerHTML="";document.body.classList.remove("resting");return}
  const rem=L.restUntil-Date.now();
  el.className="on";document.body.classList.add("resting");
  el.innerHTML=`<div class="rt"><div><div class="rl">${L.restKind==="trans"?"Transition":_("Repos")}</div><div class="rn" id="rTime">${mmss(rem/1000)}</div></div><div class="row nw" style="gap:6px"><button data-act="rAdj" data-d="-15" aria-label="${_("Moins 15 secondes")}">−15</button><button data-act="rAdj" data-d="15" aria-label="${_("Plus 15 secondes")}">+15</button><button class="go" data-act="rSkip">${_("Passer")}</button></div></div><div class="rl">${esc(restLabel())}</div><div class="rb"><b id="rBar" style="width:${Math.min(100,rem/Math.max(1,L.restTotal)*100)}%"></b></div>`;
}

/* Bibliothèque : Free Exercise DB (domaine public), github.com/yuhonas/free-exercise-db */
const LIBTXT="3/4 Sit-Up|bc|abs|\nAb Crunch Machine|mi|abs|\nAb Roller|oc|abs|epa\nAdvanced Kettlebell Windmill|ki|obl|fes,isc,epa,abs\nAir Bike|bc|abs|\nAlternate Hammer Curl|di|bic|avb\nAlternate Heel Touchers|bi|abs|\nAlternate Incline Dumbbell Curl|di|bic|avb\nAlternate Leg Diagonal Bound|bc|quad|fes,add,mol,isc\nAlternating Cable Shoulder Press|cc|epa|tri\nAlternating Deltoid Raise|di|epa|\nAlternating Floor Press|kc|pec|abs,epa,tri\nAlternating Hang Clean|kc|isc|bic,mol,avb,fes,lomb,trap\nAlternating Hanging Knee Raises|bc|abs|\nAlternating Kettlebell Press|kc|epa|tri\nAlternating Kettlebell Row|ki|dos|bic\nAlternating Renegade Row|kc|dos|abs,bic,pec,tri\nAlternating Split Squat Jumps|bc|isc|mol,fes,quad\nAnti-Gravity Press|Bc|epa|dos,trap,tri\nArnold Dumbbell Press|dc|epa|tri\nAround The Worlds|dc|pec|epa\nAtlas Stone Trainer|oc|lomb|bic,avb,fes,isc,quad\nAtlas Stones|oc|lomb|abs,add,bic,mol,avb,fes,isc,dos,quad,trap\nAxle Deadlift|oc|lomb|avb,fes,isc,dos,quad,trap\nBack Flyes - With Bands|rc|epa|dos,tri\nBackward Drag|oc|quad|mol,avb,fes,isc,lomb\nBackward Medicine Ball Throw|Mc|epa|\nBalance Board|oc|mol|isc,quad\nBall Leg Curl|ei|isc|mol,fes\nBand Assisted Pull-Up|oc|dos|abs,avb\nBand Good Morning (Pull Through)|rc|isc|fes,lomb\nBand Good Morning|rc|isc|fes,lomb\nBand Hip Adductions|ri|add|\nBand Pull Apart|ri|epa|dos,trap\nBand Skull Crusher|ri|tri|\nBarbell Ab Rollout - On Knees|Bc|abs|lomb,epa\nBarbell Ab Rollout|Bc|abs|lomb,epa\nBarbell Bench Press - Medium Grip|Bc|pec|epa,tri\nBarbell Curls Lying Against An Incline|Bi|bic|\nBarbell Curl|Bi|bic|avb\nBarbell Deadlift|Bc|fes,isc,quad|mol,avb,dos,lomb,trap\nBarbell Full Squat|Bc|quad|mol,fes,isc,lomb\nBarbell Glute Bridge|Bc|fes|mol,isc\nBarbell Guillotine Bench Press|Bc|pec|epa,tri\nBarbell Hack Squat|Bc|quad|mol,avb,isc\nBarbell Hip Thrust|Bc|fes|mol,isc\nBarbell Incline Bench Press - Medium Grip|Bc|pec|epa,tri\nBarbell Incline Shoulder Raise|Bc|epa|pec\nBarbell Lunge|Bc|quad|mol,fes,isc\nBarbell Rear Delt Row|Bc|epp|bic,dos\nBarbell Rollout from Bench|Bc|abs|fes,isc,dos,epa\nBarbell Seated Calf Raise|Bi|mol|\nBarbell Shoulder Press|Bc|epa|pec,tri\nBarbell Shrug Behind The Back|Bi|trap|avb,dos\nBarbell Shrug|Bi|trap|\nBarbell Side Bend|Bi|obl|lomb,abs\nBarbell Side Split Squat|Bc|quad|mol,isc,lomb\nBarbell Squat To A Bench|Bc|quad|mol,fes,isc,lomb\nBarbell Squat|Bc|quad|mol,fes,isc,lomb\nBarbell Step Ups|Bc|quad|mol,fes,isc\nBarbell Walking Lunge|Bc|quad|mol,fes,isc\nBattling Ropes|oc|epa|pec,avb\nBear Crawl Sled Drags|oc|quad|mol,fes,isc\nBench Dips|bc|tri|pec,epa\nBench Jump|bc|quad|mol,fes,isc\nBench Press - Powerlifting|Bc|tri|pec,avb,dos,epa\nBench Press - With Bands|rc|pec|epa,tri\nBench Press with Chains|Bc|tri|pec,dos,epa\nBench Sprint|oc|quad|mol,fes,isc\nBent Over Barbell Row|Bc|dos|bic,epp\nBent Over Dumbbell Rear Delt Raise With Head On Bench|di|epp|\nBent Over Low-Pulley Side Lateral|ci|epl|lomb,dos,trap\nBent Over One-Arm Long Bar Row|Bc|dos|bic,lomb,trap\nBent Over Two-Arm Long Bar Row|Bc|dos|bic\nBent Over Two-Dumbbell Row With Palms In|dc|dos|bic\nBent Over Two-Dumbbell Row|dc|dos|bic,epp\nBent Press|kc|abs|fes,isc,lomb,quad,epa,tri\nBent-Arm Barbell Pullover|Bc|dos|pec,epp,tri\nBent-Arm Dumbbell Pullover|dc|pec|dos,epp,tri\nBent-Knee Hip Raise|bc|abs|\nBoard Press|Bc|tri|pec,avb,dos,epa\nBody Tricep Press|bi|tri|\nBody-Up|bi|tri|abs,avb\nBodyweight Flyes|zi|pec|abs,epa,tri\nBodyweight Mid Row|oc|dos|bic\nBodyweight Squat|bc|quad|fes,isc\nBodyweight Walking Lunge|bc|quad|mol,fes,isc\nBosu Ball Cable Crunch With Side Bends|ci|obl|abs\nBottoms Up|bc|abs|\nBottoms-Up Clean From The Hang Position|kc|avb|bic,epa\nBox Jump (Multiple Response)|oc|isc|fes,add,mol,quad\nBox Skip|oc|isc|fes,add,mol,quad\nBox Squat with Bands|Bc|quad|fes,add,mol,isc,lomb\nBox Squat with Chains|Bc|quad|fes,add,mol,isc,lomb\nBox Squat|Bc|quad|add,mol,fes,isc,lomb\nBradford/Rocky Presses|Bc|epa|tri\nButt Lift (Bridge)|bi|fes|isc\nButt-Ups|bc|abs|\nButterfly|mi|pec|\nCable Chest Press|cc|pec|epa,tri\nCable Crossover|ci|pec|epa\nCable Crunch|ci|abs|\nCable Deadlifts|cc|quad|avb,fes,isc,lomb\nCable Hammer Curls - Rope Attachment|ci|bic|\nCable Hip Adduction|ci|add|\nCable Incline Pushdown|ci|dos|\nCable Incline Triceps Extension|ci|tri|\nCable Internal Rotation|cc|epa|\nCable Iron Cross|ci|pec|\nCable Judo Flip|cc|abs|\nCable Lying Triceps Extension|ci|tri|\nCable One Arm Tricep Extension|ci|tri|\nCable Preacher Curl|ci|bic|avb\nCable Rear Delt Fly|ci|epp|\nCable Reverse Crunch|ci|abs|\nCable Rope Overhead Triceps Extension|ci|tri|\nCable Rope Rear-Delt Rows|cc|epp|bic,dos\nCable Russian Twists|cc|obl|abs\nCable Seated Crunch|ci|abs|\nCable Seated Lateral Raise|ci|epl|dos,trap\nCable Shoulder Press|cc|epa|tri\nCable Shrugs|ci|trap|\nCable Wrist Curl|ci|avb|\nCalf Press On The Leg Press Machine|mi|mol|\nCalf Press|mi|mol|\nCalf Raise On A Dumbbell|di|mol|\nCalf Raises - With Bands|ri|mol|\nCalf-Machine Shoulder Shrug|mi|trap|\nCar Deadlift|oc|quad|avb,fes,isc,lomb,trap\nCar Drivers|Bi|epa|avb\nCarioca Quick Step|bc|add|abs,fes,mol,isc,quad\nCatch and Overhead Throw|Mc|dos|abs,pec,epa\nChain Handle Extension|oi|tri|\nChain Press|oc|pec|epa,tri\nChair Squat|mc|quad|mol,fes,isc\nChest Push (multiple response)|Mc|pec|abs,epa,tri\nChest Push (single response)|Mc|pec|abs,epa,tri\nChest Push from 3 point stance|Mc|pec|abs,epa,tri\nChest Push with Run Release|Mc|pec|abs,epa,tri\nChin-Up|bc|dos|bic,avb\nCircus Bell|oc|epa|avb,fes,isc,lomb,trap,tri\nClean and Jerk|Bc|epa|abs,fes,isc,lomb,quad,trap,tri\nClean and Press|Bc|epa|abs,mol,fes,isc,lomb,dos,quad,trap,tri\nClean Deadlift|Bc|isc|avb,fes,lomb,dos,quad,trap\nClean from Blocks|Bc|quad|mol,fes,isc,epa,trap\nClean Pull|Bc|quad|avb,fes,isc,lomb,trap\nClean Shrug|Bc|trap|avb,epa\nClean|Bc|isc|mol,avb,fes,lomb,quad,epa,trap\nClock Push-Up|bc|pec|epa,tri\nClose-Grip Barbell Bench Press|Bc|tri|pec,epa\nClose-Grip Dumbbell Press|dc|tri|pec,epa\nClose-Grip EZ Bar Curl|Bi|bic|avb\nClose-Grip EZ-Bar Curl with Band|zi|bic|avb\nClose-Grip EZ-Bar Press|zc|tri|pec,epa\nClose-Grip Front Lat Pulldown|cc|dos|bic,epp\nClose-Grip Push-Up off of a Dumbbell|bc|tri|abs,pec,epa\nClose-Grip Standing Barbell Curl|Bi|bic|avb\nCocoons|bc|abs|\nConan's Wheel|oc|quad|abs,bic,mol,avb,lomb,epa,trap\nConcentration Curls|di|bic|avb\nCross Body Hammer Curl|di|bic|avb\nCross Over - With Bands|rc|pec|bic,epa\nCross-Body Crunch|bc|abs|\nCrucifix|oi|epa|avb\nCrunch - Hands Overhead|bi|abs|\nCrunch - Legs On Exercise Ball|ei|abs|\nCrunches|bi|abs|\nCuban Press|dc|epa|trap\nDead Bug|bc|abs|\nDeadlift with Bands|Bc|lomb|avb,fes,isc,dos,quad,trap\nDeadlift with Chains|Bc|lomb|avb,fes,isc,dos,quad,trap\nDecline Barbell Bench Press|Bc|pec|epa,tri\nDecline Close-Grip Bench To Skull Crusher|Bc|tri|pec,epa\nDecline Crunch|bi|abs|\nDecline Dumbbell Bench Press|dc|pec|epa,tri\nDecline Dumbbell Flyes|dc|pec|\nDecline Dumbbell Triceps Extension|di|tri|\nDecline EZ Bar Triceps Extension|Bi|tri|\nDecline Oblique Crunch|bc|obl|abs\nDecline Push-Up|bc|pec|epa,tri\nDecline Reverse Crunch|bc|abs|\nDecline Smith Press|mc|pec|epa,tri\nDeficit Deadlift|Bc|lomb|avb,fes,isc,dos,quad,trap\nDepth Jump Leap|oc|quad|fes,add,mol,isc\nDip Machine|mc|tri|pec,epp\nDips - Chest Version|oc|pec|epa,tri\nDips - Triceps Version|bc|tri|pec,epa\nDonkey Calf Raises|oi|mol|\nDouble Kettlebell Alternating Hang Clean|kc|isc|bic,mol,avb,fes,lomb,quad,trap\nDouble Kettlebell Jerk|kc|epa|mol,quad,tri\nDouble Kettlebell Push Press|kc|epa|mol,quad,tri\nDouble Kettlebell Snatch|kc|epa|fes,isc,quad\nDouble Kettlebell Windmill|kc|obl|fes,isc,epa,tri,abs\nDouble Leg Butt Kick|bc|quad|fes,add,mol,isc\nDownward Facing Balance|ei|fes|abs,isc\nDrag Curl|Bc|bic|avb\nDrop Push|oc|pec|epa,tri\nDumbbell Alternate Bicep Curl|di|bic|avb\nDumbbell Bench Press with Neutral Grip|dc|pec|epa,tri\nDumbbell Bench Press|dc|pec|epa,tri\nDumbbell Bicep Curl|di|bic|avb\nDumbbell Clean|dc|isc|mol,avb,fes,lomb,quad,epa,trap\nDumbbell Floor Press|dc|tri|pec,epa\nDumbbell Flyes|di|pec|\nDumbbell Incline Row|dc|dos|bic,avb,epp\nDumbbell Incline Shoulder Raise|di|epa|tri\nDumbbell Lunges|dc|quad|mol,fes,isc\nDumbbell Lying One-Arm Rear Lateral Raise|di|epl|dos\nDumbbell Lying Pronation|di|avb|\nDumbbell Lying Rear Lateral Raise|di|epl|\nDumbbell Lying Supination|di|avb|\nDumbbell One-Arm Shoulder Press|dc|epa|tri\nDumbbell One-Arm Triceps Extension|di|tri|\nDumbbell One-Arm Upright Row|dc|epl|bic,trap\nDumbbell Prone Incline Curl|di|bic|\nDumbbell Raise|dc|epa|bic\nDumbbell Rear Lunge|dc|quad|mol,fes,isc\nDumbbell Scaption|di|epa|trap\nDumbbell Seated Box Jump|dc|quad|mol,fes,isc\nDumbbell Seated One-Leg Calf Raise|di|mol|\nDumbbell Shoulder Press|dc|epa|tri\nDumbbell Shrug|di|trap|\nDumbbell Side Bend|di|obl|abs\nDumbbell Squat To A Bench|dc|quad|mol,fes,isc,lomb\nDumbbell Squat|dc|quad|mol,fes,isc,lomb\nDumbbell Step Ups|dc|quad|mol,fes,isc\nDumbbell Tricep Extension -Pronated Grip|di|tri|\nElbow to Knee|bc|abs|\nElevated Back Lunge|Bc|quad|fes,isc\nElevated Cable Rows|cc|dos|trap\nExercise Ball Crunch|ei|abs|\nExercise Ball Pull-In|ec|abs|\nExtended Range One-Arm Kettlebell Floor Press|kc|pec|epa,tri\nExternal Rotation with Band|rc|epa|\nExternal Rotation with Cable|ci|epa|\nExternal Rotation|di|epa|\nEZ-Bar Curl|zi|bic|\nEZ-Bar Skullcrusher|zi|tri|avb\nFace Pull|cc|epp|dos\nFarmer's Walk|oc|avb|abs,fes,isc,lomb,quad,trap\nFast Skipping|bc|quad|fes,add,mol,isc\nFinger Curls|Bi|avb|\nFlat Bench Cable Flyes|ci|pec|\nFlat Bench Leg Pull-In|bc|abs|\nFlat Bench Lying Leg Raise|bi|abs|\nFlexor Incline Dumbbell Curls|di|bic|\nFloor Glute-Ham Raise|bi|isc|mol,fes\nFloor Press with Chains|Bc|tri|pec,epa\nFloor Press|Bc|tri|pec,epa\nFlutter Kicks|bc|fes|isc\nForward Drag with Press|oc|pec|mol,fes,isc,quad,epa,tri\nFrankenstein Squat|Bc|quad|abs,mol,fes,isc\nFreehand Jump Squat|bc|quad|mol,fes,isc\nFrog Hops|bc|quad|mol,fes,isc\nFrog Sit-Ups|bi|abs|\nFront Barbell Squat To A Bench|Bc|quad|mol,fes,isc\nFront Barbell Squat|Bc|quad|mol,fes,isc\nFront Box Jump|oc|isc|fes,add,mol,quad\nFront Cable Raise|ci|epa|\nFront Cone Hops (or hurdle hops)|oc|quad|fes,add,mol,isc\nFront Dumbbell Raise|di|epa|\nFront Incline Dumbbell Raise|di|epa|\nFront Plate Raise|oi|epa|\nFront Raise And Pullover|Bc|pec|dos,epp,tri\nFront Squat (Clean Grip)|Bc|quad|abs,fes,isc\nFront Squats With Two Kettlebells|kc|quad|mol,fes\nFront Two-Dumbbell Raise|di|epa|\nFull Range-Of-Motion Lat Pulldown|cc|dos|bic,epp\nGironda Sternum Chins|oc|dos|bic\nGlute Ham Raise|mc|isc|mol,fes\nGlute Kickback|bc|fes|isc\nGoblet Squat|kc|quad|mol,fes,isc,epa\nGood Morning off Pins|Bc|isc|abs,fes,lomb\nGood Morning|Bc|isc|abs,fes,lomb\nGorilla Chin/Crunch|bc|abs|bic,dos\nHack Squat|mc|quad|mol,fes,isc\nHammer Curls|di|bic|\nHammer Grip Incline DB Bench Press|dc|pec|epa,tri\nHandstand Push-Ups|bc|epa|tri\nHang Clean - Below the Knees|Bc|quad|mol,avb,fes,isc,lomb,epa,trap\nHang Clean|Bc|quad|mol,avb,fes,isc,lomb,epa,trap\nHang Snatch - Below Knees|Bc|isc|abs,mol,avb,fes,lomb,quad,epa,trap\nHang Snatch|Bc|isc|abs,mol,avb,fes,lomb,quad,epa,trap\nHanging Bar Good Morning|Bc|isc|abs,fes,lomb\nHanging Leg Raise|bi|abs|\nHanging Pike|bc|abs|\nHeaving Snatch Balance|Bc|quad|abs,avb,fes,isc,epa,tri\nHeavy Bag Thrust|oc|pec|abs,epa,tri\nHigh Cable Curls|cc|bic|\nHip Extension with Bands|rc|fes|isc\nHip Flexion with Band|rc|quad|\nHip Lift with Band|rc|fes|mol,isc\nHurdle Hops|oc|isc|fes,add,mol\nHyperextensions (Back Extensions)|oi|lomb|fes,isc\nHyperextensions With No Hyperextension Bench|bc|lomb|fes,isc\nIncline Barbell Triceps Extension|Bi|tri|avb\nIncline Bench Pull|Bi|dos|epa\nIncline Cable Chest Press|cc|pec|epa,tri\nIncline Cable Flye|ci|pec|epa\nIncline Dumbbell Bench With Palms Facing In|dc|pec|epa,tri\nIncline Dumbbell Curl|di|bic|\nIncline Dumbbell Flyes - With A Twist|dc|pec|epa\nIncline Dumbbell Flyes|dc|pec|epa\nIncline Dumbbell Press|dc|pec|epa,tri\nIncline Hammer Curls|di|bic|\nIncline Inner Biceps Curl|di|bic|\nIncline Push-Up Close-Grip|bc|tri|pec,epa\nIncline Push-Up Depth Jump|oc|pec|epa,tri\nIncline Push-Up Medium|bc|pec|abs,epa,tri\nIncline Push-Up Reverse Grip|bc|pec|abs,epa,tri\nIncline Push-Up Wide|bc|pec|abs,epa,tri\nIncline Push-Up|bc|pec|epa,tri\nInternal Rotation with Band|ri|epa|\nInverted Row with Straps|oc|dos|bic\nInverted Row|oc|dos|\nIron Cross|dc|epa|pec,fes,isc,lomb,quad,trap\nIsometric Chest Squeezes|bc|pec|epa,tri\nIsometric Wipers|bc|pec|abs,epa,tri\nJackknife Sit-Up|bc|abs|\nJanda Sit-Up|bi|abs|\nJefferson Squats|Bc|quad|mol,fes,isc,lomb,trap\nJerk Balance|Bc|epa|fes,isc,quad,tri\nJerk Dip Squat|Bc|quad|abs,mol\nJM Press|Bc|tri|pec,epa\nKeg Load|oc|lomb|abs,bic,mol,avb,fes,isc,dos,quad,epa,trap\nKettlebell Arnold Press|kc|epa|tri\nKettlebell Dead Clean|kc|isc|mol,fes,lomb,quad,trap\nKettlebell Figure 8|kc|abs|isc,epa\nKettlebell Halo with Overhead Extension|kc|epa,tri|trap,dos,abs\nKettlebell Halo|kc|epa|trap,dos,abs,tri\nKettlebell Hang Clean|kc|isc|mol,fes,lomb,epa,trap\nKettlebell One-Legged Deadlift|kc|isc|fes,lomb\nKettlebell Overhead Triceps Extension|ki|tri|epa,abs\nKettlebell Pass Between The Legs|kc|abs|fes,isc,epa\nKettlebell Pirate Ships|kc|epa|abs\nKettlebell Pistol Squat|kc|quad|mol,fes,isc,epa\nKettlebell Seated Press|kc|epa|tri\nKettlebell Seesaw Press|kc|epa|tri\nKettlebell Sumo High Pull|kc|trap|add,fes,isc,quad,epa\nKettlebell Thruster|kc|epa|quad,tri\nKettlebell Turkish Get-Up (Lunge style)|kc|epa|abs,isc,quad,tri\nKettlebell Turkish Get-Up (Squat style)|kc|epa|abs,mol,isc,quad,tri\nKettlebell Windmill|kc|obl|fes,isc,epa,tri,abs\nKipping Muscle Up|oc|dos|abs,bic,avb,epa,trap,tri\nKnee Tuck Jump|bc|isc|fes,add,mol,quad\nKnee/Hip Raise On Parallel Bars|oi|abs|\nKneeling Arm Drill|bi|epa|abs\nKneeling Cable Crunch With Alternating Oblique Twists|ci|obl|abs\nKneeling Cable Triceps Extension|ci|tri|\nKneeling High Pulley Row|cc|dos|bic\nKneeling Jump Squat|Bc|fes|mol,isc,quad\nKneeling Single-Arm High Pulley Row|cc|dos|bic\nKneeling Squat|Bc|fes|abs,isc,lomb\nLandmine 180's|Bc|abs|fes,lomb,epa\nLandmine Linear Jammer|Bc|epa|abs,mol,pec,isc,quad,tri\nLateral Bound|bc|add|fes,mol,isc,quad\nLateral Box Jump|oc|add|fes,mol,isc,quad\nLateral Cone Hops|oc|add|fes,mol,isc,quad\nLateral Raise - With Bands|ri|epl|\nLeg Extensions|mi|quad|\nLeg Lift|bi|fes|isc\nLeg Press|mc|quad|mol,fes,isc\nLeg Pull-In|bc|abs|\nLeg-Over Floor Press|kc|pec|epa,tri\nLeverage Chest Press|mc|pec|epa,tri\nLeverage Deadlift|mc|quad|fes,isc\nLeverage Decline Chest Press|mc|pec|epa,tri\nLeverage High Row|mc|dos|\nLeverage Incline Chest Press|mc|pec|epa,tri\nLeverage Iso Row|mc|dos|bic\nLeverage Shoulder Press|mc|epa|tri\nLeverage Shrug|mi|trap|avb\nLinear 3-Part Start Technique|bc|isc|mol,quad\nLinear Acceleration Wall Drill|bc|isc|mol,fes,quad\nLinear Depth Jump|oc|quad|mol,fes,isc\nLog Lift|oc|epa|abs,pec,fes,isc,lomb,dos,quad,trap,tri\nLondon Bridges|oc|dos|bic,avb\nLow Cable Crossover|ci|pec|epa\nLow Cable Triceps Extension|ci|tri|\nLow Pulley Row To Neck|cc|epp|bic,dos,trap\nLunge Pass Through|kc|isc|mol,fes,quad\nLunge Sprint|mc|quad|mol,fes,isc\nLying Cable Curl|ci|bic|\nLying Cambered Barbell Row|Bi|dos|bic,trap\nLying Close-Grip Bar Curl On High Pulley|ci|bic|\nLying Close-Grip Barbell Triceps Extension Behind The Head|Bi|tri|\nLying Close-Grip Barbell Triceps Press To Chin|zi|tri|\nLying Dumbbell Tricep Extension|di|tri|pec,epa\nLying High Bench Barbell Curl|Bi|bic|\nLying Leg Curls|mi|isc|\nLying Machine Squat|mc|quad|mol,fes,isc\nLying One-Arm Lateral Raise|di|epl|\nLying Rear Delt Raise|di|epp|\nLying Supine Dumbbell Curl|di|bic|\nLying T-Bar Row|mc|dos|bic\nLying Triceps Press|zi|tri|\nMachine Bench Press|mc|pec|epp,tri\nMachine Bicep Curl|mi|bic|\nMachine Preacher Curls|mi|bic|\nMachine Shoulder (Military) Press|mc|epp|tri\nMachine Triceps Extension|mi|tri|\nMedicine Ball Chest Pass|Mc|pec|epa,tri\nMedicine Ball Full Twist|Mc|abs|epa\nMedicine Ball Scoop Throw|Mc|epa|abs,isc,quad\nMiddle Back Shrug|di|dos|\nMixed Grip Chin|oc|dos|bic\nMonster Walk|rc|fes|\nMountain Climbers|bc|quad|pec,isc,epa\nMoving Claw Series|bc|isc|mol,quad\nMuscle Snatch|Bc|isc|fes,lomb,quad,epa,tri\nMuscle Up|oc|dos|abs,bic,avb,epa,trap,tri\nNarrow Stance Hack Squats|mc|quad|mol,fes,isc\nNarrow Stance Leg Press|mc|quad|mol,fes,isc\nNarrow Stance Squats|Bc|quad|mol,fes,isc,lomb\nNatural Glute Ham Raise|bc|isc|mol,fes,lomb\nNeck Press|Bc|pec|epa,tri\nOblique Crunches - On The Floor|bi|obl|abs\nOblique Crunches|bi|obl|abs\nOlympic Squat|Bc|quad|mol,fes,isc\nOne Arm Chin-Up|oc|dos|bic,avb\nOne Arm Dumbbell Bench Press|dc|pec|epa,tri\nOne Arm Dumbbell Preacher Curl|di|bic|\nOne Arm Floor Press|Bc|tri|pec,epa\nOne Arm Lat Pulldown|cc|dos|bic\nOne Arm Pronated Dumbbell Triceps Extension|di|tri|\nOne Arm Supinated Dumbbell Triceps Extension|di|tri|\nOne Leg Barbell Squat|Bc|quad|mol,fes,isc\nOne-Arm Dumbbell Row|dc|dos|bic,epp\nOne-Arm Flat Bench Dumbbell Flye|di|pec|\nOne-Arm High-Pulley Cable Side Bends|ci|obl|abs\nOne-Arm Incline Lateral Raise|di|epl|\nOne-Arm Kettlebell Clean and Jerk|kc|epa|\nOne-Arm Kettlebell Clean|kc|isc|fes,lomb,epa,trap\nOne-Arm Kettlebell Floor Press|kc|pec|tri\nOne-Arm Kettlebell Jerk|kc|epa|mol,quad,tri\nOne-Arm Kettlebell Military Press To The Side|kc|epa|tri\nOne-Arm Kettlebell Para Press|kc|epa|tri\nOne-Arm Kettlebell Push Press|kc|epa|mol,quad,tri\nOne-Arm Kettlebell Row|kc|dos|bic\nOne-Arm Kettlebell Snatch|kc|epa|mol,fes,isc,lomb,trap,tri\nOne-Arm Kettlebell Split Jerk|kc|epa|fes,isc,quad,tri\nOne-Arm Kettlebell Split Snatch|kc|epa|isc,quad\nOne-Arm Kettlebell Swings|kc|isc|mol,fes,lomb,epa\nOne-Arm Long Bar Row|Bc|dos|bic\nOne-Arm Medicine Ball Slam|Mc|abs|dos,epa\nOne-Arm Open Palm Kettlebell Clean|kc|isc|avb,fes,lomb,quad,epa\nOne-Arm Overhead Kettlebell Squats|kc|quad|mol,fes,isc,epa\nOne-Arm Side Deadlift|Bc|quad|abs,mol,fes,isc,lomb,trap\nOne-Arm Side Laterals|di|epl|\nOne-Legged Cable Kickback|ci|fes|isc\nOpen Palm Kettlebell Clean|kc|isc|fes,lomb,quad,epa\nOtis-Up|oc|abs|pec,epa,tri\nOverhead Cable Curl|ci|bic|\nOverhead Slam|Mc|dos|\nOverhead Squat|Bc|quad|abs,mol,fes,isc,lomb,epa,tri\nPallof Press With Rotation|cc|abs|pec,epa,tri\nPallof Press|ci|abs|pec,epa,tri\nPalms-Down Dumbbell Wrist Curl Over A Bench|di|avb|\nPalms-Down Wrist Curl Over A Bench|Bi|avb|\nPalms-Up Barbell Wrist Curl Over A Bench|Bi|avb|\nPalms-Up Dumbbell Wrist Curl Over A Bench|di|avb|\nParallel Bar Dip|oc|tri|pec,epa\nPhysioball Hip Bridge|ec|fes|isc\nPin Presses|Bc|tri|pec,avb,dos,epa\nPlank|bi|abs|\nPlate Pinch|oi|avb|\nPlate Twist|oc|abs|\nPlatform Hamstring Slides|oi|isc|fes\nPlie Dumbbell Squat|dc|quad|abs,mol,fes,isc\nPlyo Kettlebell Pushups|kc|pec|epa,tri\nPlyo Push-up|bc|pec|epa,tri\nPower Clean from Blocks|Bc|isc|quad\nPower Clean|Bc|isc|mol,avb,fes,lomb,dos,quad,epa,trap,tri\nPower Jerk|Bc|quad|abs,mol,fes,isc,epa,tri\nPower Partials|di|epa|\nPower Snatch from Blocks|Bc|quad|mol,avb,fes,isc,lomb,epa,trap,tri\nPower Snatch|Bc|isc|mol,fes,lomb,quad,epa,trap,tri\nPower Stairs|oc|isc|add,mol,fes,lomb,quad,epa,trap\nPreacher Curl|Bi|bic|\nPreacher Hammer Dumbbell Curl|di|bic|avb\nPress Sit-Up|Bc|abs|pec,epa,tri\nProne Manual Hamstring|bi|isc|\nPull Through|cc|fes|isc,lomb\nPullups|bc|dos|bic\nPush Press - Behind the Neck|Bc|epa|mol,quad,tri\nPush Press|Bc|epa|quad,tri\nPush Up to Side Plank|bc|pec|abs,epa,tri,obl\nPush-Up Wide|bc|pec|abs,epa,tri\nPush-Ups - Close Triceps Position|bc|tri|pec,epa\nPush-Ups With Feet Elevated|bc|pec|epa,tri\nPush-Ups With Feet On An Exercise Ball|ec|pec|epa,tri\nPushups (Close and Wide Hand Positions)|bc|pec|epa,tri\nPushups|bc|pec|epa,tri\nQuick Leap|oc|quad|mol,isc\nRack Delivery|Bc|epa|avb,trap\nRack Pull with Bands|Bc|lomb|avb,fes,isc,quad,trap\nRack Pulls|Bc|lomb|avb,fes,isc,trap\nReturn Push from Stance|Mc|epa|pec,tri\nReverse Band Bench Press|Bc|tri|pec,avb,dos,epa\nReverse Band Box Squat|Bc|quad|fes,add,mol,avb,isc,lomb\nReverse Band Deadlift|Bc|lomb|fes,add,mol,isc,quad\nReverse Band Power Squat|Bc|quad|add,mol,fes,isc,lomb\nReverse Band Sumo Deadlift|Bc|isc|fes,add,mol,avb,lomb,quad,trap\nReverse Barbell Curl|Bi|bic|avb\nReverse Barbell Preacher Curls|zi|bic|avb\nReverse Cable Curl|ci|bic|avb\nReverse Crunch|bi|abs|\nReverse Flyes With External Rotation|di|epp|\nReverse Flyes|di|epp|\nReverse Grip Bent-Over Rows|Bc|dos|bic,epp\nReverse Grip Triceps Pushdown|ci|tri|\nReverse Hyperextension|mi|isc|mol,fes\nReverse Machine Flyes|mi|epp|\nReverse Plate Curls|oi|bic|avb\nReverse Triceps Bench Press|Bc|tri|pec,epa\nRickshaw Carry|oc|avb|abs,mol,fes,isc,lomb,quad,trap\nRickshaw Deadlift|oc|quad|avb,fes,isc,lomb,trap\nRing Dips|oc|tri|pec,epa\nRocket Jump|bc|quad|mol,isc\nRocking Standing Calf Raise|Bi|mol|\nRocky Pull-Ups/Pulldowns|oc|dos|bic,epp\nRomanian Deadlift from Deficit|Bc|isc|avb,fes,lomb,trap\nRomanian Deadlift|Bc|isc|mol,fes,lomb\nRope Climb|oc|dos|bic,avb,epa\nRope Crunch|ci|abs|\nRope Straight-Arm Pulldown|ci|dos|\nRussian Twist|bc|obl|lomb,abs\nSandbag Load|oc|quad|abs,bic,mol,avb,fes,isc,lomb,dos,epa,trap\nScapular Pull-Up|bi|trap|dos\nScissors Jump|bc|quad|fes,isc\nSeated Band Hamstring Curl|oi|isc|\nSeated Barbell Military Press|Bc|epa|tri\nSeated Barbell Twist|Bi|abs|\nSeated Bent-Over One-Arm Dumbbell Triceps Extension|di|tri|\nSeated Bent-Over Rear Delt Raise|di|epp|\nSeated Bent-Over Two-Arm Dumbbell Triceps Extension|di|tri|\nSeated Cable Rows|cc|dos|bic,epp\nSeated Cable Shoulder Press|cc|epa|tri\nSeated Calf Raise|mi|mol|\nSeated Close-Grip Concentration Barbell Curl|Bi|bic|\nSeated Dumbbell Curl|di|bic|\nSeated Dumbbell Inner Biceps Curl|di|bic|\nSeated Dumbbell Palms-Down Wrist Curl|di|avb|\nSeated Dumbbell Palms-Up Wrist Curl|di|avb|\nSeated Dumbbell Press|dc|epa|tri\nSeated Flat Bench Leg Pull-In|bc|abs|\nSeated Good Mornings|Bc|lomb|fes\nSeated Leg Curl|mi|isc|\nSeated Leg Tucks|bi|abs|\nSeated One-arm Cable Pulley Rows|cc|dos|bic,trap\nSeated One-Arm Dumbbell Palms-Down Wrist Curl|di|avb|\nSeated One-Arm Dumbbell Palms-Up Wrist Curl|di|avb|\nSeated Palm-Up Barbell Wrist Curl|Bi|avb|\nSeated Palms-Down Barbell Wrist Curl|Bi|avb|\nSeated Side Lateral Raise|di|epl|\nSeated Triceps Press|di|tri|\nSeated Two-Arm Palms-Up Low-Pulley Wrist Curl|ci|avb|\nSee-Saw Press (Alternating Side Press)|dc|epa|abs,tri\nShotgun Row|cc|dos|bic\nShoulder Press - With Bands|rc|epa|tri\nSide Bridge|bi|abs|epa\nSide Hop-Sprint|oc|quad|fes,add,mol,isc\nSide Jackknife|bc|abs|\nSide Lateral Raise|di|epl|\nSide Laterals to Front Raise|di|epl|trap\nSide Standing Long Jump|bc|quad|mol,fes,isc\nSide to Side Box Shuffle|oc|quad|fes,add,mol,isc\nSide To Side Chins|oc|dos|bic,avb,epp\nSingle Dumbbell Raise|di|epa|avb,trap\nSingle Leg Butt Kick|bc|quad|mol,isc\nSingle Leg Glute Bridge|bi|fes|isc\nSingle Leg Push-off|oc|quad|mol,isc\nSingle-Arm Cable Crossover|ci|pec|\nSingle-Arm Linear Jammer|Bc|epa|pec,tri\nSingle-Arm Push-Up|bc|pec|epa,tri\nSingle-Cone Sprint Drill|oc|quad|mol,fes,isc\nSingle-Leg High Box Squat|oc|quad|fes,isc\nSingle-Leg Hop Progression|oc|quad|fes,add,mol,isc\nSingle-Leg Lateral Hop|oc|quad|fes,add,mol,isc\nSingle-Leg Leg Extension|mi|quad|\nSingle-Leg Stride Jump|oc|quad|fes,add,mol,isc\nSit-Up|bi|abs|\nSled Drag - Harness|oc|quad|mol,fes,isc\nSled Overhead Backward Walk|oc|epa|mol,dos,quad\nSled Overhead Triceps Extension|oi|tri|\nSled Push|oc|quad|mol,pec,fes,isc,tri\nSled Reverse Flye|oi|epp|\nSled Row|oc|dos|bic\nSledgehammer Swings|oc|abs|mol,avb,dos,epa\nSmith Incline Shoulder Raise|Bi|epa|pec\nSmith Machine Behind the Back Shrug|mi|trap|epp\nSmith Machine Bench Press|mc|pec|epp,tri\nSmith Machine Bent Over Row|mc|dos|bic,epp\nSmith Machine Calf Raise|mi|mol|\nSmith Machine Close-Grip Bench Press|mc|tri|pec,epp\nSmith Machine Decline Press|mc|pec|epp,tri\nSmith Machine Hang Power Clean|mc|isc|fes,lomb,quad,epp,trap\nSmith Machine Hip Raise|mi|abs|\nSmith Machine Incline Bench Press|mc|pec|epp,tri\nSmith Machine Leg Press|mc|quad|mol,fes,isc\nSmith Machine One-Arm Upright Row|mc|epl|bic,trap\nSmith Machine Overhead Shoulder Press|mc|epp|tri\nSmith Machine Pistol Squat|mc|quad|mol,fes,isc\nSmith Machine Reverse Calf Raises|mi|mol|\nSmith Machine Squat|mc|quad|mol,fes,isc,lomb\nSmith Machine Stiff-Legged Deadlift|mc|isc|fes,lomb\nSmith Machine Upright Row|mc|trap|bic,dos,epl\nSmith Single-Leg Split Squat|mc|quad|mol,fes,isc\nSnatch Balance|Bc|quad|mol,fes,isc,epa,tri\nSnatch Deadlift|Bc|isc|avb,fes,lomb,quad,trap\nSnatch from Blocks|Bc|quad|mol,avb,fes,isc,lomb,epa,trap,tri\nSnatch Pull|Bc|isc|mol,fes,lomb,quad,trap\nSnatch Shrug|Bc|trap|avb,epa\nSnatch|Bc|quad|bic,fes,isc,lomb,epa,trap,tri\nSpeed Band Overhead Triceps|ri|tri|\nSpeed Box Squat|Bc|quad|mol,fes,isc\nSpeed Squats|Bc|quad|mol,fes,isc,lomb\nSpell Caster|dc|abs|fes,epa\nSpider Crawl|bc|abs|pec,epa,tri\nSpider Curl|zi|bic|\nSplit Clean|Bc|quad|mol,avb,fes,isc,lomb,epa,trap\nSplit Jerk|Bc|quad|fes,isc,epa,tri\nSplit Jump|bc|quad|mol,fes,isc\nSplit Snatch|Bc|isc|mol,avb,fes,lomb,quad,epa,trap,tri\nSplit Squat with Dumbbells|dc|quad|fes,isc\nSquat Jerk|Bc|quad|mol,fes,isc,epa,tri\nSquat with Bands|Bc|quad|add,mol,fes,isc,lomb\nSquat with Chains|Bc|quad|add,mol,fes,isc,lomb\nSquat with Plate Movers|Bc|quad|fes,add,mol,isc\nSquats - With Bands|rc|quad|mol,fes,isc,lomb\nStanding Alternating Dumbbell Press|dc|epa|tri\nStanding Barbell Calf Raise|Bi|mol|\nStanding Barbell Press Behind Neck|Bc|epa|tri\nStanding Bent-Over One-Arm Dumbbell Triceps Extension|di|tri|epa\nStanding Bent-Over Two-Arm Dumbbell Triceps Extension|di|tri|\nStanding Biceps Cable Curl|ci|bic|\nStanding Bradford Press|Bc|epa|tri\nStanding Cable Chest Press|cc|pec|epa,tri\nStanding Cable Lift|cc|abs|epa\nStanding Cable Wood Chop|cc|obl|epa,abs\nStanding Calf Raises|mi|mol|\nStanding Concentration Curl|di|bic|avb\nStanding Dumbbell Calf Raise|di|mol|\nStanding Dumbbell Press|dc|epa|tri\nStanding Dumbbell Reverse Curl|di|bic|avb\nStanding Dumbbell Straight-Arm Front Delt Raise Above Head|di|epa|\nStanding Dumbbell Triceps Extension|di|tri|\nStanding Dumbbell Upright Row|dc|trap|bic,epl\nStanding Front Barbell Raise Over Head|Bi|epa|\nStanding Inner-Biceps Curl|di|bic|\nStanding Leg Curl|mi|isc|\nStanding Long Jump|bc|quad|mol,fes,isc\nStanding Low-Pulley Deltoid Raise|ci|epa|avb\nStanding Low-Pulley One-Arm Triceps Extension|ci|tri|pec,epa\nStanding Military Press|Bc|epa|tri\nStanding Olympic Plate Hand Squeeze|oi|avb|bic\nStanding One-Arm Cable Curl|ci|bic|\nStanding One-Arm Dumbbell Curl Over Incline Bench|di|bic|\nStanding One-Arm Dumbbell Triceps Extension|di|tri|pec,epa\nStanding Overhead Barbell Triceps Extension|Bi|tri|epa\nStanding Palm-In One-Arm Dumbbell Press|dc|epa|tri\nStanding Palms-In Dumbbell Press|dc|epa|tri\nStanding Palms-Up Barbell Behind The Back Wrist Curl|Bi|avb|\nStanding Rope Crunch|ci|abs|\nStanding Towel Triceps Extension|bi|tri|\nStanding Two-Arm Overhead Throw|Mc|epa|pec,dos\nStar Jump|bc|quad|mol,fes,isc,epa\nStep-up with Knee Raise|bc|fes|isc,quad\nStiff Leg Barbell Good Morning|Bc|lomb|fes,isc\nStiff-Legged Barbell Deadlift|Bc|isc|fes,lomb\nStiff-Legged Dumbbell Deadlift|dc|isc|fes,lomb\nStraight Bar Bench Mid Rows|Bc|dos|bic\nStraight Raises on Incline Bench|Bi|epa|trap\nStraight-Arm Dumbbell Pullover|dc|pec|dos,epp,tri\nStraight-Arm Pulldown|ci|dos|\nStride Jump Crossover|oc|quad|fes,add,mol,isc\nSumo Deadlift with Bands|Bc|isc|add,avb,fes,lomb,dos,quad,trap\nSumo Deadlift with Chains|Bc|isc|fes,add,avb,lomb,dos,quad,trap\nSumo Deadlift|Bc|isc|add,avb,fes,lomb,dos,quad,trap\nSupine Chest Throw|Mc|tri|pec,epa\nSupine One-Arm Overhead Throw|Mc|abs|pec,dos,epa\nSupine Two-Arm Overhead Throw|Mc|abs|pec,dos,epa\nSuspended Fallout|oi|abs|pec,lomb,epa\nSuspended Push-Up|oc|pec|epa,tri\nSuspended Reverse Crunch|oi|abs|\nSuspended Row|oc|dos|bic\nSuspended Split Squat|oc|quad|fes,add,mol,isc\nSvend Press|oc|pec|avb,epa,tri\nT-Bar Row with Handle|Bc|dos|bic\nTate Press|di|tri|pec,epa\nThigh Abductor|mi|fes|\nThigh Adductor|mi|add|fes,isc\nTire Flip|oc|quad|mol,pec,avb,fes,isc,lomb,epa,trap,tri\nTrap Bar Deadlift|oc|quad|fes,isc\nTricep Dumbbell Kickback|di|tri|\nTriceps Overhead Extension with Rope|ci|tri|\nTriceps Pushdown - Rope Attachment|ci|tri|\nTriceps Pushdown - V-Bar Attachment|ci|tri|\nTriceps Pushdown|ci|tri|\nTuck Crunch|bi|abs|\nTwo-Arm Dumbbell Preacher Curl|di|bic|\nTwo-Arm Kettlebell Clean|kc|epa|mol,fes,isc,lomb,trap\nTwo-Arm Kettlebell Jerk|kc|epa|mol,quad,tri\nTwo-Arm Kettlebell Military Press|kc|epa|tri\nTwo-Arm Kettlebell Row|kc|dos|bic\nUnderhand Cable Pulldowns|cc|dos|bic,epp\nUpright Barbell Row|Bc|epl|trap\nUpright Cable Row|cc|trap|epl\nUpright Row - With Bands|rc|trap|epl\nV-Bar Pulldown|cc|dos|bic,epp\nV-Bar Pullup|bc|dos|bic,epp\nVertical Swing|dc|isc|fes,quad,epa\nWeighted Ball Hyperextension|ec|lomb|fes,isc,dos\nWeighted Ball Side Bend|ei|obl|abs\nWeighted Bench Dip|oc|tri|pec,epa\nWeighted Crunches|Mi|abs|\nWeighted Jump Squat|Bc|quad|mol,fes,isc,lomb\nWeighted Pull Ups|oc|dos|bic\nWeighted Sissy Squat|Bc|quad|mol,fes,isc\nWeighted Sit-Ups - With Bands|oi|abs|\nWeighted Squat|oc|quad|mol,fes,isc\nWide Stance Barbell Squat|Bc|quad|mol,fes,isc,lomb\nWide Stance Stiff Legs|Bc|isc|add,fes,lomb\nWide-Grip Barbell Bench Press|Bc|pec|epa,tri\nWide-Grip Decline Barbell Bench Press|Bc|pec|epa,tri\nWide-Grip Decline Barbell Pullover|Bc|pec|epp,tri\nWide-Grip Lat Pulldown|cc|dos|bic,epp\nWide-Grip Pulldown Behind The Neck|cc|dos|bic,epp\nWide-Grip Rear Pull-Up|bc|dos|bic,epp\nWide-Grip Standing Barbell Curl|Bi|bic|\nWrist Roller|oi|avb|epa\nWrist Rotations with Straight Bar|Bi|avb|\nYoke Walk|oc|quad|abs,fes,add,mol,isc,lomb\nZercher Squats|Bc|quad|mol,fes,isc\nZottman Curl|di|bic|avb\nZottman Preacher Curl|di|bic|avb";
const EQN={b:"Bodyweight",B:"Barbell",o:"Other",d:"Dumbbell",c:"Cable",m:"Machine",k:"Kettlebell",r:"Bands",M:"Medicine ball",e:"Exercise ball",f:"Foam roll",z:"EZ bar"};
const LIB=LIBTXT.split("\n").map(l=>{const [n,em,p,s]=l.split("|");return{n,eq:EQN[em[0]]||"Other",c:em[1]==="c",p:p?p.split(","):[],s:s?s.split(","):[],k:n.toLowerCase()}});
/* ---------- vues ---------- */
let gOpen=null,libQ="";
let draft={id:null,name:"",m:{},rest:REST0},q="",cur=null,libTab="ex",showForm=false,endArm=false,liveRe=false,selDay=todayIdx(),flt="all",showAdd=false,seAll=false,focusGrip=null;
const GROUPS={haut:["pec","dos","trap","epa","epl","epp","bic","tri","avb"],bas:["quad","isc","fes","add","mol"],gain:["abs","obl","lomb"]};
const GRIP=`<svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="1.6"/><circle cx="10" cy="4" r="1.6"/><circle cx="4" cy="9" r="1.6"/><circle cx="10" cy="9" r="1.6"/><circle cx="4" cy="14" r="1.6"/><circle cx="10" cy="14" r="1.6"/></svg>`;
const MOON=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;
const SUN=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
const PLUS=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
const SEARCH=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`;

/* thème clair / sombre */
const mq=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
function effTheme(){if(S.theme)return S.theme;const v=document.documentElement.dataset.theme;if(v==="dark"||v==="light")return v;return mq&&mq.matches?"dark":"light"}
function applyTheme(){const r=document.documentElement;if(S.theme)r.dataset.mode=S.theme;else delete r.dataset.mode;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=effTheme()==="dark"?"#101113":"#f4f5f7"}
if(mq&&mq.addEventListener)mq.addEventListener("change",()=>{if(!S.theme)render()});
const themeBtn=()=>{const d=effTheme()==="dark";return `<button class="tm" data-act="theme" aria-label="${d?_("Passer en mode clair"):_("Passer en mode sombre")}" title="${d?_("Mode clair"):_("Mode sombre")}">${d?SUN:MOON}</button>`};
const ph=(title,extra="",noGear=false)=>`<div class="ph"><h1>${title}</h1><div class="acts">${extra}${noGear?"":`<button class="tm" data-act="gear" aria-label="Settings" title="Settings">${GEAR}</button>`}${themeBtn()}</div></div>`;

function vWk(){
  const v=volWeek(),d=selDay,list=S.week[d];
  const daySets=k=>S.week[k].reduce((a,id)=>a+(sesOf(id)?setsSes(sesOf(id)):0),0);
  const opts=S.sessions.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("");
  const strip=DAYS.map((n,k)=>{const t=daySets(k);return `<button class="${t?"on":""}" data-act="day" data-d="${k}" aria-pressed="${k===d}" aria-label="${esc(n)} : ${t?pl(t,"{n} série","{n} séries"):_("repos")}"><span class="dl">${esc(n.slice(0,1))}</span><span class="dc">${t||""}</span></button>`}).join("");
  const st=m=>{const x=v[m.id]||0;return x<m.min?"lo":x>m.max?"hi":"ok"};
  return `${ph(_("Semaine"))}
  <div class="wk">${strip}</div>
  <section class="blk">
    <div class="bh"><h2>${esc(DAYS[d])}${d===todayIdx()?` <span class="mute sm" style="font-weight:400">· ${_("aujourd'hui")}</span>`:""}</h2><span class="mute sm">${list.length?pl(daySets(d),"{n} série","{n} séries"):_("repos")}</span></div>
    ${list.map((id,k)=>{const s=sesOf(id);return `<div class="dses"><span><b>${esc(s.name)}</b> <small>· ${pl(setsSes(s),"{n} série","{n} séries")}</small></span><button class="x" data-act="dayDel" data-d="${d}" data-k="${k}" aria-label="${esc(_("Retirer {e} du {d}",{e:s.name,d:DAYS[d]}))}">×</button></div>`}).join("")}
    ${S.sessions.length?`<select data-act="dayAdd" data-d="${d}" aria-label="${esc(_("Ajouter une séance le {d}",{d:DAYS[d]}))}" style="margin-top:8px"><option value="">${_("+ Ajouter une séance")}</option>${opts}</select>`:`<p class="empty">${_("Crée d'abord une séance dans l'onglet")} <a href="#seances">${_("Séances")}</a>.</p>`}
  </section>
  <section class="blk">
    <div class="bh"><h2>${_("Séries par muscle")}</h2><a href="#settings" data-act="toMus" class="sm">${_("Objectifs")}</a></div>
    <div class="mg">${S.muscles.map(m=>`<div class="${st(m)}" title="${esc(m.name)} : ${fmt(v[m.id]||0)} / ${m.min}–${m.max}"><span>${esc(m.name)}</span><em><b>${fmt(v[m.id]||0)}</b></em></div>`).join("")}</div>
    <p class="legend" style="margin-top:8px"><span><b style="color:var(--acc)">${_("bleu")}</b> ${_("dans la cible")}</span><span><b style="color:var(--amb)">${_("ambre")}</b> ${_("en dessous")}</span><span><b style="color:var(--red)">${_("rouge")}</b> ${_("au-dessus")}</span></p>
  </section>`;
}

const primOf=e=>Object.entries(e.m).filter(([m,c])=>c===1).map(([m])=>esc(mName(m))).join(", ");
function vSe(){
  if(!sesOf(cur))cur=S.sessions[0]?.id||null;
  const s=sesOf(cur);
  const seg=`<div class="seg" role="tablist">${S.sessions.map(x=>`<button role="tab" data-act="pick" data-id="${esc(x.id)}" aria-selected="${x.id===cur}">${esc(x.name)}</button>`).join("")}<button class="add" data-act="newSe" aria-label="${_("Nouvelle séance")}">+</button></div>`;
  if(!s)return `${ph(_("Séances"))}${seg}<p class="empty">${_("Aucune séance. Crée-en une pour y ajouter des exercices.")}</p>`;
  const exs=[...S.ex].sort((a,b)=>a.name.localeCompare(b.name,LANG)),n=s.items.length,v=volSes(s);
  const top=Object.entries(v).sort((a,b)=>b[1]-a[1]);
  const used=S.week.reduce((a,d)=>a+d.filter(x=>x===s.id).length,0);
  return `${ph(_("Séances"))}${seg}
  <section class="blk" style="padding:10px 10px 4px 6px">
    <input id="seName" value="${esc(s.name)}" autocomplete="off" aria-label="${_("Nom de la séance")}" style="font-family:'Space Grotesk',Inter,sans-serif;font-size:20px;font-weight:600;border:0;background:none;padding:2px 8px;min-height:40px">
    <div id="seList">${seListHTML(s)}</div>
    ${!n?`<p class="empty" style="padding-left:8px">${_("Séance vide pour l'instant.")}</p>`:""}
    ${showAdd&&exs.length?`<div class="row" style="padding:8px"><select id="addEx" style="flex:1 1 180px" aria-label="${_("Exercice")}">${exs.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("")}</select><span class="step bstep"><button data-act="nset" data-d="-1" aria-label="${_("Moins")}">−</button><input id="addSets" type="number" inputmode="numeric" min="1" max="50" value="3" aria-label="${_("Séries")}"><button data-act="nset" data-d="1" aria-label="${_("Plus")}">+</button></span><button class="pri" data-act="addIt">${_("Ajouter")}</button></div>`
      :exs.length?`<button class="ghost" data-act="showAdd" style="width:100%;text-align:left;padding-left:34px">${_("+ Ajouter un exercice")}</button>`:`<p class="empty" style="padding-left:8px">${_("Ta base est vide :")} <a href="#exercices">${_("crée d'abord des exercices")}</a>.</p>`}
  </section>
  ${n?`<p class="note">${(seAll?top:top.slice(0,5)).map(([m,x])=>`${esc(mName(m))} <b style="color:var(--ink)">${fmt(x)}</b>`).join(" · ")}${top.length>5?` · <a href="#" data-act="seAll">${seAll?_("moins"):_("tout voir")}</a>`:""}</p>`:""}
  <div class="row" style="justify-content:space-between"><span class="mute sm">${_("placée {n}× dans la semaine",{n:used})}</span><span class="row nw" style="gap:0"><button class="ghost" data-act="dupSe">${_("Dupliquer")}</button><button class="ghost" data-act="delSe" style="color:var(--red)">${_("Supprimer")}</button></span></div>
  ${n?`<button class="pri big" data-act="start" data-id="${esc(s.id)}">${_("Lancer · {n}",{n:pl(setsSes(s),"{n} série","{n} séries")})}</button>`:""}`;
}

function libResHTML(){
  const q=libQ.trim().toLowerCase();if(q.length<2)return"";
  const w=q.split(/\s+/),have=new Set(S.ex.map(e=>e.name.toLowerCase()));
  const hits=LIB.map((e,i)=>({e,i})).filter(({e})=>w.every(x=>e.k.includes(x))).sort((a,b)=>(a.e.k.startsWith(q)?0:1)-(b.e.k.startsWith(q)?0:1)||a.e.n.length-b.e.n.length).slice(0,8);
  if(!hits.length)return `<p class="empty">No match. Type the name yourself below.</p>`;
  const mn=id=>{const m=S.muscles.find(x=>x.id===id);return m?esc(m.name):""};
  return `<div style="margin-top:6px">${hits.map(({e,i})=>`<button class="ex" data-act="libPick" data-n="${i}"><span><b>${esc(e.n)}</b><small>${[...e.p.map(mn),...e.s.map(x=>mn(x)&&mn(x)+" ½")].filter(Boolean).join(" · ")}${have.has(e.k)?" · already in your list":""}</small></span><span class="pill">${esc(e.eq)}</span></button>`).join("")}</div>`;
}
/* ---------- silhouette (dessin original, de face et de dos) ---------- */
const BM_FRONT=[["trap","M46 40 Q53 36 58 38 L58 42 Q52 42 48 45 Z"],["epa","M36 42 Q44 39 48 45 Q44 52 39 57 Q33 52 36 42 Z"],["epl","M33 46 Q35 42 37 42 Q34 50 36 58 Q31 56 30 52 Q30 48 33 46 Z"],["pec","M49 45 Q55 42 59 44 L59 62 Q51 66 43 61 Q41 52 49 45 Z"],["bic","M31 59 Q37 57 40 60 Q41 72 37 82 Q31 82 29 74 Q28 64 31 59 Z"],["avb","M28 85 Q34 83 37 86 Q35 102 31 114 Q27 114 25 108 Q24 94 28 85 Z"],["obl","M43 64 Q47 66 50 67 L50 102 Q46 104 44 98 Q41 82 43 64 Z"],["abs","M51 66 L59 66 L59 106 Q54 106 51 102 Z"],["quad","M45 110 Q52 106 58 112 Q60 136 57 160 Q51 166 46 160 Q41 136 45 110 Z"],["add","M56 113 Q59 112 59.5 116 L59.5 140 Q58 142 57 140 Q58 126 56 113 Z"],["mol","M46 172 Q51 168 56 172 Q57 196 54 220 Q50 223 47 219 Q43 196 46 172 Z"]];
const BM_BACK=[["trap","M48 40 Q54 36 59 37 L59 76 Q52 64 44 46 Z"],["epp","M36 42 Q44 39 47 46 Q43 53 38 57 Q32 51 36 42 Z"],["epl","M33 46 Q35 42 37 42 Q34 50 36 58 Q31 56 30 52 Q30 48 33 46 Z"],["dos","M45 55 Q52 62 59 78 L59 90 Q50 94 45 88 Q41 70 45 55 Z"],["tri","M30 59 Q36 57 40 60 Q41 72 37 82 Q31 82 29 74 Q28 64 30 59 Z"],["avb","M28 85 Q34 83 37 86 Q35 102 31 114 Q27 114 25 108 Q24 94 28 85 Z"],["lomb","M50 90 Q55 91 59 91 L59 104 Q53 104 49 100 Z"],["fes","M44 106 Q52 102 59 106 L59 124 Q51 130 45 124 Q42 114 44 106 Z"],["isc","M45 128 Q52 132 58 128 Q59 146 57 162 Q51 166 46 160 Q42 144 45 128 Z"],["mol","M45 172 Q51 168 57 172 Q59 190 55 206 Q50 210 46 204 Q42 188 45 172 Z"]];
/* m : {id: 1 (principal) ou .5 (secondaire)} ; tap : muscles cliquables */
function bodySVG(m,w,o={}){
  const cls=id=>m[id]===1?"p":m[id]===.5?"s":"";
  const half=(shapes,back)=>shapes.map(([id,d])=>`<path class="${cls(id)}" d="${d}"${o.tap?` data-act="bmTap" data-m="${id}"`:""}><title>${esc(mName(id))}</title></path>`).join("")+`<ellipse class="n" cx="28" cy="120" rx="4" ry="6"/><ellipse class="n" cx="51" cy="166" rx="5" ry="4"/><ellipse class="n" cx="51" cy="230" rx="5" ry="4"/>${back?`<path class="n" d="M47 208 L55 208 L54 224 L48 224 Z"/>`:""}`;
  const fig=(shapes,back,tx,lab)=>{const hh=half(shapes,back);return `<g transform="translate(${tx},0)"><circle class="n" cx="60" cy="19" r="10"/><rect class="n" x="55" y="27" width="10" height="11"/><g>${hh}</g><g transform="translate(120,0) scale(-1,1)">${hh}</g>${o.labels?`<text x="60" y="248" text-anchor="middle">${lab}</text>`:""}</g>`};
  const p=Object.keys(m).filter(k=>m[k]===1).map(mName),s=Object.keys(m).filter(k=>m[k]===.5).map(mName);
  const lab=o.tap?"Body map: tap a muscle":`Muscles worked. Primary: ${p.join(", ")||"none"}${s.length?". Secondary: "+s.join(", "):""}`;
  return `<svg class="bm${o.tap?" tap":""}" width="${w}" height="${Math.round(w*(o.labels?252:236)/260)}" viewBox="0 0 260 ${o.labels?252:236}" role="img" aria-label="${esc(lab)}">${fig(BM_FRONT,false,0,"Front")}${fig(BM_BACK,true,140,"Back")}</svg>`;
}

const GEAR=`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`;
const BACK=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`;
let detId=null,fM=null,setTab="mus";
const backLink=(act,label)=>`<button class="ghost" data-act="${act}" style="padding:0 6px 0 0;display:inline-flex;align-items:center;gap:2px;min-height:40px">${BACK}${label}</button>`;
const legend=`<p class="legend" style="justify-content:center"><span><i class="lg p"></i>primary</span><span><i class="lg s"></i>secondary · ½ set</span></p>`;

function exForm(){
  return `<div class="row" style="justify-content:space-between">${backLink("cancelEx",draft.id?"Back":"Exercises")}<button class="pri" data-act="saveEx">${draft.id?"Save":"Add exercise"}</button></div>
  <h1 style="font-size:26px">${draft.id?"Edit exercise":"New exercise"}</h1>
  ${!draft.id?`<section class="blk"><label class="lbl" for="libQ" style="margin-top:0">Find it in the exercise library</label>
  <label class="search" style="background:var(--bg)">${SEARCH}<input id="libQ" type="search" value="${esc(libQ)}" placeholder="e.g. hip thrust, leg press…" autocomplete="off"></label>
  <div id="libRes">${libResHTML()}</div>
  <p class="note" style="margin-top:6px">${LIB.length} exercises from Free Exercise DB (public domain). Picking one fills in the name, muscles and a suggested rest.</p></section>`:""}
  <section class="blk">
  <label class="lbl" for="exName" style="margin-top:0">Exercise name</label>
  <input id="exName" value="${esc(draft.name)}" placeholder="e.g. Incline dumbbell press" autocomplete="off">
  <span class="lbl">Muscles worked</span>
  <p class="note" style="text-align:center;margin-bottom:6px">Tap a muscle: once <b style="color:var(--acc)">primary</b>, twice <b style="color:var(--acc)">secondary</b>, three times off</p>
  <div style="display:flex;justify-content:center" id="bmForm">${bodySVG(draft.m,320,{tap:true,labels:true})}</div>
  <div class="chips" id="chipsForm" style="margin-top:10px">${chipsHTML()}</div>
  <span class="lbl">Rest between sets</span>
  <div class="row"><span class="step bstep"><button data-act="dRest" data-d="-15" aria-label="Minus 15 seconds">−</button><output id="restOut">${mmss(draft.rest)}</output><button data-act="dRest" data-d="15" aria-label="Plus 15 seconds">+</button></span><span class="mute sm">starts after each completed set</span></div>
  <p class="note" id="exErr" role="alert" style="margin-top:8px"></p>
  </section>
  ${draft.id?`<button class="ghost" data-act="delEx" data-id="${esc(draft.id)}" style="color:var(--red);align-self:flex-start">Delete this exercise</button>`:""}`;
}
/* puces : alternative au toucher sur la silhouette (et résumé) */
function chipsHTML(){return S.muscles.map(m=>{const c=draft.m[m.id];return `<button class="chip ${c===1?"p":c===.5?"s":""}" data-act="cyc" data-m="${esc(m.id)}" aria-pressed="${!!c}">${esc(m.name)}${c?`<em>${c===1?"primary":"secondary"}</em>`:""}</button>`}).join("")}

function exDetail(e){
  const p=Object.keys(e.m).filter(k=>e.m[k]===1).map(mName),s=Object.keys(e.m).filter(k=>e.m[k]===.5).map(mName);
  const ins=S.sessions.filter(x=>x.items.some(i=>i.ex===e.id));
  return `<div class="row" style="justify-content:space-between">${backLink("detBack","Exercises")}<button data-act="editEx" data-id="${esc(e.id)}">Edit</button></div>
  <div><h1 style="font-size:28px">${esc(e.name)}</h1>
  <div class="row" style="gap:6px;margin-top:8px">${e.eq?`<span class="pill" style="background:var(--blk)">${esc(e.eq)}</span>`:""}<span class="pill" style="background:var(--blk)">Rest ${mmss(e.rest)}</span></div></div>
  <section class="blk" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px 10px">${bodySVG(e.m,330,{labels:true})}${legend}</section>
  <section class="blk" style="padding:2px 14px">
    <div class="kv"><span>Primary</span><b>${esc(p.join(", ")||"—")}</b></div>
    <div class="kv"><span>Secondary</span><b>${esc(s.join(", ")||"—")}</b></div>
    <div class="kv"><span>In your sessions</span><b>${ins.length?ins.map(x=>esc(x.name)).join(", "):"none yet"}</b></div>
  </section>
  ${S.sessions.length?`<select data-act="addTo" data-id="${esc(e.id)}" aria-label="Add ${esc(e.name)} to a session" class="addto"><option value="">+ Add to a session (3 sets)</option>${S.sessions.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("")}</select>`:""}`;
}

function vLib(){
  if(showForm)return exForm();
  const de=detId&&exOf(detId);if(de)return exDetail(de);
  detId=null;
  const used=new Set(S.sessions.flatMap(s=>s.items.map(i=>i.ex)));
  let list=S.ex.filter(e=>e.name.toLowerCase().includes(q.toLowerCase())&&(flt!=="unused"||!used.has(e.id))&&(!fM||e.m[fM]));
  list.sort((a,b)=>fM?(b.m[fM]-a.m[fM])||a.name.localeCompare(b.name,LANG):a.name.localeCompare(b.name,LANG));
  const sel=fM?{[fM]:1}:{};
  return `${ph("Exercises")}
  <label class="search">${SEARCH}<input id="q" type="search" value="${esc(q)}" placeholder="Search ${S.ex.length} exercises" aria-label="Search"></label>
  <section class="blk" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px 8px">
    ${bodySVG(sel,230,{tap:true,labels:true})}
    <p class="note">${fM?`Showing exercises for <b style="color:var(--ink)">${esc(mName(fM))}</b>`:"Tap a muscle on the body to filter the list"}</p>
  </section>
  <div class="fl"><button data-act="fM" data-m="" aria-pressed="${!fM&&flt==="all"}">All</button>${fM?`<button data-act="fM" data-m="" aria-pressed="true">${esc(mName(fM))} ×</button>`:""}<select data-act="fMsel" aria-label="Filter by muscle" class="fsel"><option value="">Muscle…</option>${S.muscles.map(m=>`<option value="${esc(m.id)}"${m.id===fM?" selected":""}>${esc(m.name)}</option>`).join("")}</select><button data-act="flt" data-f="${flt==="unused"?"all":"unused"}" aria-pressed="${flt==="unused"}">Unused</button></div>
  ${S.sample?`<p class="note">Sample data to get started: edit freely, or clear everything in Settings › Backup.</p>`:""}
  <section class="blk" style="padding:0 12px">${list.map(e=>`<button class="exm" data-act="det" data-id="${esc(e.id)}" aria-label="${esc(e.name)}: ${esc(musShort(e).replace(/ ½/g," (secondary)"))}"><span class="mini">${bodySVG(e.m,60)}</span><span><b>${esc(e.name)}</b><small>${musShort(e)||"no muscles"}</small></span>${fM?`<span class="role ${e.m[fM]===1?"p":"s"}">${e.m[fM]===1?"primary":"secondary"}</span>`:`<span class="pill">${mmss(e.rest)}</span>`}</button>`).join("")||`<p class="empty">${S.ex.length?"No results.":"Your library is empty: add your first exercise."}</p>`}</section>
  <div style="height:56px" aria-hidden="true"></div>
  <button class="fab" data-act="newEx" aria-label="New exercise">${PLUS}</button>`;
}

function vSettings(){
  const seg=`<div class="seg" role="tablist"><button role="tab" aria-selected="${setTab==="mus"}" data-act="setTab" data-t="mus">Muscles &amp; targets</button><button role="tab" aria-selected="${setTab==="sv"}" data-act="setTab" data-t="sv">Backup</button></div>`;
  let h=`<div>${backLink("setBack","Back")}</div>${ph("Settings","",true)}${seg}`;
  if(setTab==="mus"){
    h+=`<p class="note">Target range of weekly sets for each muscle.</p>
    <section class="blk" style="padding:4px 14px">
    <div class="mt" style="min-height:32px"><span class="mute sm">Muscle</span><span class="mute sm" style="text-align:center">Min</span><span class="mute sm" style="text-align:center">Max</span><span></span></div>
    ${S.muscles.map((m,i)=>`<div class="mt"><span>${esc(m.name)}</span><input type="number" inputmode="numeric" min="0" value="${m.min}" data-act="tgt" data-i="${i}" data-k="min" aria-label="${esc("Minimum "+m.name)}"><input type="number" inputmode="numeric" min="0" value="${m.max}" data-act="tgt" data-i="${i}" data-k="max" aria-label="${esc("Maximum "+m.name)}">${m.custom?`<button class="x" data-act="delM" data-i="${i}" aria-label="${esc("Delete "+m.name)}">×</button>`:"<span></span>"}</div>`).join("")}
    </section>
    <div class="row"><input id="newM" placeholder="Add a muscle, e.g. Serratus" style="flex:1 1 180px"><button data-act="addM">Add</button></div>
    <p class="note">Custom muscles don't appear on the body map; pick them with the buttons under it.</p>`;
  }else{
    h+=`<section class="blk"><div class="bh"><h2>Backup</h2></div><p class="note" id="stat">${STAT[curStat]}</p></section>
    <section class="blk"><div class="bh"><h2>Export</h2></div>
      <p class="note">${PWA?"Back up now and then: if you clear Chrome's data or uninstall the app, your data is lost.":"Keep a copy of your data to restore or move it."}</p>
      <textarea id="exp" rows="3" readonly style="margin-top:10px;font-size:13px">${esc(JSON.stringify(S))}</textarea>
      <div class="row" style="margin-top:8px">${PWA?`<button class="pri" data-act="dl">Download file</button>`:""}<button class="${PWA?"":"pri"}" data-act="copy">Copy</button><span class="mute sm" id="cpMsg"></span></div>
    </section>
    <section class="blk"><div class="bh"><h2>Import</h2></div>
      <p class="note">Paste an export or pick a .json file. Your current data will be replaced (you can undo).</p>
      <input id="impF" type="file" accept=".json,.txt,application/json" style="margin-top:10px">
      <textarea id="imp" rows="3" placeholder="Paste the exported text here" style="margin-top:8px;font-size:13px"></textarea>
      <div class="row" style="margin-top:8px"><button class="pri" data-act="imp">Import</button><span class="mute sm" id="impMsg" role="alert"></span></div>
    </section>
    <section class="blk"><div class="bh"><h2>Start over</h2></div>
      <div class="row"><button data-act="wipe" style="color:var(--red)">Clear everything</button><button data-act="demo">Reload samples</button></div>
    </section>`;
  }
  return h;
}

/* ---------- bisets (exercices enchaînés) ---------- */
const LINK=`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>`;
const DOTS=`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`;
/* blocs de la séance : un exercice seul, ou plusieurs exercices liés */
function units(s){const u=[];let c=[];s.items.forEach((it,i)=>{c.push(i);if(!it.link||i===s.items.length-1){u.push(c);c=[]}});return u}
function unitOf(s,i){return units(s).find(u=>u.includes(i))||[i]}
function gLetter(s,u){const gs=units(s).filter(x=>x.length>1);return String.fromCharCode(65+Math.max(0,gs.findIndex(x=>x[0]===u[0])))}
const gName=n=>n===2?"Superset":n===3?"Tri-set":"Giant set";
const exName=(s,k)=>exOf(s.items[k].ex).name;
/* aligne tours, repos et transition sur tout le bloc */
function syncGroups(s){
  if(s.items.length)s.items[s.items.length-1].link=false;
  for(const u of units(s)){
    if(u.length<2){const it=s.items[u[0]];delete it.grest;delete it.gtrans;continue}
    const src=u.map(k=>s.items[k]).find(it=>it.grest!=null);
    const R=(src||s.items[u[0]]).sets,gr=src?src.grest:Math.max(...u.map(k=>exOf(s.items[k].ex).rest)),gt=src?(src.gtrans||0):0;
    for(const k of u){const it=s.items[k];it.sets=R;it.grest=gr;it.gtrans=gt}
  }
}
function setGroup(s,head,f){for(const k of unitOf(s,head))f(s.items[k])}

function seListHTML(s){
  const us=units(s);
  return us.map((u,p)=>{
    let h="";
    if(u.length===1){
      const i=u[0],it=s.items[i],e=exOf(it.ex);
      h=`<div class="li dr" data-i="${i}"><button class="grip" data-grip="${i}" aria-label="${esc(`Move ${e.name} (up and down arrows)`)}">${GRIP}</button><span class="nm">${esc(e.name)}<small>${primOf(e)} · rest ${mmss(e.rest)}</small></span><span class="step">${it.sets>1?`<button data-act="iset" data-i="${i}" data-d="-1" aria-label="One set less">−</button>`:`<button data-act="delIt" data-i="${i}" aria-label="${esc(`Remove ${e.name}`)}" style="font-size:17px">×</button>`}<b>${it.sets}</b><button data-act="iset" data-i="${i}" data-d="1" aria-label="One more set">+</button></span></div>`;
    }else{
      const hd=s.items[u[0]],G=gLetter(s,u),open=gOpen===u[0];
      h=`<div class="dr grp" data-i="${u[0]}"><div class="gh"><button class="grip" data-grip="${u[0]}" aria-label="${esc(`Move ${gName(u.length)} ${G} (up and down arrows)`)}">${GRIP}</button><span class="gt">${gName(u.length).toUpperCase()} ${G} · rest ${mmss(hd.grest)}</span><span class="step"><button data-act="gRounds" data-i="${u[0]}" data-d="-1" aria-label="One round less" ${hd.sets<=1?"disabled":""}>−</button><b class="rr">${hd.sets} ${hd.sets>1?"rounds":"round"}</b><button data-act="gRounds" data-i="${u[0]}" data-d="1" aria-label="One more round">+</button><button data-act="gOpen" data-i="${u[0]}" aria-expanded="${open}" aria-label="${gName(u.length)} ${G} settings">${DOTS}</button></span></div>`;
      u.forEach((k,j)=>{
        const e=exOf(s.items[k].ex);
        h+=`<div class="gm"><span class="gl">${G}${j+1}</span><span class="nm">${esc(e.name)}<small>${primOf(e)}</small></span><button class="x" data-act="delIt" data-i="${k}" aria-label="${esc(`Remove ${e.name}`)}">×</button></div>`;
        if(j<u.length-1)h+=`<button class="glk" data-act="unlink" data-i="${k}" aria-label="${esc(`Unlink ${e.name} and ${exName(s,u[j+1])}`)}">${LINK}<span>chained · ${hd.gtrans?`transition ${mmss(hd.gtrans)}`:"no transition"}</span></button>`;
      });
      if(open)h+=`<div class="gs">
        <div class="gsr"><span><b>Rest after each round</b><small>starts after ${esc(G)}${u.length}, then beeps</small></span><span class="step bstep"><button data-act="gRest" data-i="${u[0]}" data-d="-15" aria-label="Minus 15 seconds">−</button><output>${mmss(hd.grest)}</output><button data-act="gRest" data-i="${u[0]}" data-d="15" aria-label="Plus 15 seconds">+</button></span></div>
        <div class="gsr"><span><b>Transition between exercises</b><small>${hd.gtrans?"time to switch stations, then beeps":"0:00 = go straight to the next one"}</small></span><span class="step bstep"><button data-act="gTrans" data-i="${u[0]}" data-d="-5" aria-label="Minus 5 seconds" ${hd.gtrans<=0?"disabled":""}>−</button><output>${mmss(hd.gtrans)}</output><button data-act="gTrans" data-i="${u[0]}" data-d="5" aria-label="Plus 5 seconds">+</button></span></div>
        <div class="row" style="justify-content:space-between;padding-top:8px"><span class="row nw" style="gap:0"><button class="ghost" data-act="gSwap" data-i="${u[0]}">Reverse order</button><button class="ghost" data-act="gSplit" data-i="${u[0]}" style="color:var(--red)">Split</button></span><button class="pri" data-act="gOpen" data-i="${u[0]}">Done</button></div>
      </div>`;
      h+=`</div>`;
    }
    if(p<us.length-1){const a=u[u.length-1],b=us[p+1][0];h+=`<div class="lk"><button data-act="link" data-i="${a}" aria-label="${esc(`Chain ${exName(s,a)} and ${exName(s,b)} as a superset`)}" title="Chain as a superset">${LINK}</button></div>`}
    return h;
  }).join("");
}

function fixLive(){
  const L=S.live,s=L&&sesOf(L.sid);if(!s){S.live=null;return null}
  const n=s.items.length;
  if(L.done.length!==n)L.done=s.items.map((_x,i)=>L.done[i]||0);
  L.done=L.done.map((d,i)=>Math.min(d,s.items[i].sets));
  const us=units(s),seen=new Set(),uo=[];
  for(const x of L.order){const u=us.find(v=>v.includes(x));if(u&&!seen.has(u)){seen.add(u);uo.push(u)}}
  for(const u of us)if(!seen.has(u))uo.push(u);
  L.order=uo.flat();
  if(L.cur>=n)L.cur=L.order[0]||0;
  return s;
}
function nextOpen(L,s,from){const o=L.order,p=o.indexOf(from);for(let k=1;k<=o.length;k++){const i=o[(p+k)%o.length];if(L.done[i]<s.items[i].sets)return i}return from}
/* état d'un bloc pendant la séance : tours faits et exercice actif */
function gState(L,s,u){const R=s.items[u[0]].sets,r=Math.min(...u.map(k=>L.done[k]));const m=r<R?u.find(k=>L.done[k]<=r):null;return{R,r,m}}
function liveNext(){
  const L=S.live,s=L&&sesOf(L.sid);if(!s||!s.items[L.cur])return"";
  const u=unitOf(s,L.cur);
  if(u.length>1){const {R,r,m}=gState(L,s,u);if(m==null)return"";return `Next: round ${r+1}/${R} · ${gLetter(s,u)}${u.indexOf(m)+1} ${exName(s,m)}`}
  const it=s.items[L.cur],d=L.done[L.cur];
  return d<it.sets?`Next: ${exName(s,L.cur)}, set ${d+1}/${it.sets}`:`Next: ${exName(s,L.cur)}`;
}
function vTrain(){
  const s=fixLive(),L=S.live;
  if(!s){
    liveRe=false;
    const td=todayIdx(),list=S.week[td].map(sesOf).filter(Boolean);
    const card=(x,p)=>`<div class="tc"><div><b>${esc(x.name)}</b><span class="mute">${pl(x.items.length,"{n} exercice","{n} exercices")} · ${pl(setsSes(x),"{n} série","{n} séries")}</span></div><button class="${p?"pri":""}" data-act="start" data-id="${esc(x.id)}" ${x.items.length?"":"disabled"}>${_("Commencer")}</button></div>`;
    return `${ph(_("Entraînement"))}
    <section class="blk"><div class="bh"><h2>${_("Aujourd'hui")} · ${esc(DAYS[td])}</h2></div>
    ${list.length?list.map(x=>card(x,true)).join(""):`<p class="empty">${_("Aucune séance prévue aujourd'hui. Tu peux en lancer une ci-dessous.")}</p>`}</section>
    <section class="blk"><div class="bh"><h2>${_("Toutes les séances")}</h2></div>
    ${S.sessions.length?S.sessions.map(x=>card(x,false)).join(""):`<p class="empty">${_("Crée d'abord une séance dans l'onglet")} <a href="#seances">${_("Séances")}</a>.</p>`}</section>
    <p class="note">${_("Valide chaque série d'un toucher : le chrono de repos de l'exercice démarre et sonne à la fin. Le réglage du repos se fait dans Exercices.")}</p>`;
  }
  const total=setsSes(s),dn=L.done.reduce((a,b)=>a+b,0),all=dn>=total;
  const us=[];for(const i of L.order){const u=unitOf(s,i);if(u[0]===i||!us.some(v=>v[0]===u[0]))if(!us.some(v=>v[0]===u[0]))us.push(u)}
  const extra=`<button class="tm" data-act="sound" aria-pressed="${S.sound}" aria-label="${S.sound?_("Couper le son"):_("Activer le son")}">${S.sound?SND_ON:SND_OFF}</button>`;
  let h=`<div><div class="mute sm" style="font-weight:600">${esc(DAYS[L.day])} · ${_("séance en cours")}</div>${ph(esc(s.name),extra)}</div>
  <div class="prog"><span><b style="width:${total?dn/total*100:0}%"></b></span><em>${_("{a} / {b} séries",{a:dn,b:total})}</em></div>`;
  if(all&&!liveRe)h+=`<section class="blk fin"><h2>${_("Séance terminée")}</h2><p class="mute" style="margin:4px 0 12px">${_("{n} séries validées en {m} min. Bravo !",{n:total,m:Math.max(1,Math.round((Date.now()-L.t0)/60000))})}</p><button class="pri big" data-act="endNow">${_("Enregistrer et fermer")}</button></section>`;
  const nx=nextOpen(L,s,L.cur),nxU=unitOf(s,nx),curU=unitOf(s,L.cur);
  const uName=u=>u.map(k=>esc(exName(s,k))).join(" + ");
  const uDone=u=>u.every(k=>L.done[k]>=s.items[k].sets);
  if(liveRe){
    h+=`<p class="note">${_("Fais glisser les poignées : l'ordre change pour cette séance uniquement.")}</p>
    <section class="blk" style="padding:2px 10px 2px 4px"><div id="lvList">${us.map(u=>{const full=uDone(u);const sub=u.length>1?`${gName(u.length)} · ${Math.min(...u.map(k=>L.done[k]))} / ${s.items[u[0]].sets} rounds`:_("{a} / {b} séries",{a:L.done[u[0]],b:s.items[u[0]].sets});return `<div class="li dr" data-i="${u[0]}"><button class="grip" data-grip="${u[0]}" aria-label="${esc(`Move ${u.map(k=>exName(s,k)).join(" + ")} (up and down arrows)`)}">${GRIP}</button><span class="nm">${uName(u)}<small>${sub}</small></span><span>${full?CHECK:""}</span></div>`}).join("")}</div></section>`;
  }else{
    h+=`<div class="wl">${us.map(u=>{
      const isCur=u[0]===curU[0],full=uDone(u);
      if(isCur&&!all&&u.length>1){
        const {R,r,m}=gState(L,s,u),G=gLetter(s,u),hd=s.items[u[0]];
        if(m==null)return `<section class="cur"><h2>${uName(u)}</h2><button class="pri big" data-act="next">${_("Exercice terminé · suivant")}</button></section>`;
        let dots="";for(let k=0;k<R;k++)dots+=`<i class="${k<r?"f":k===r?"c":""}"></i>`;
        const j=u.indexOf(m),last=u.every(k=>k===m||L.done[k]>r);
        const inTrans=L.restKind==="trans"&&L.restUntil>Date.now();
        let rows="";
        u.forEach((k,jj)=>{const e=exOf(s.items[k].ex),did=L.done[k]>r;
          rows+=`<div class="gma ${k===m?"act":did?"ok":""}"><span class="gl">${G}${jj+1}</span><span class="nm"><b>${esc(e.name)}</b><small>${k===m?musShort(e):did?`round ${r+1} done`:`after ${esc(exName(s,u[jj-1]??u[0]))}`}</small></span>${did?`<button class="bub ok" data-act="unval" data-i="${k}" data-k="${L.done[k]-1}" aria-label="${esc(`Round ${r+1} of ${e.name} done, tap to undo`)}">${CHECK}</button>`:k===m&&inTrans?`<span class="pill">transition</span>`:""}</div>`});
        const after=last?(r+1<R?`Then rest ${mmss(hd.grest)} before round ${r+2}`:`Last round`):(hd.gtrans?`Then ${mmss(hd.gtrans)} transition before ${G}${j+2}`:`Then straight to ${G}${j+2}`);
        return `<section class="cur"><div class="ch"><span class="gt">${gName(u.length).toUpperCase()} ${G} · ROUND ${r+1} / ${R}</span><span class="tdots" aria-label="${r} of ${R} rounds done">${dots}</span></div>${rows}<button class="pri big" data-act="val" data-i="${m}">Complete ${G}${j+1} · ${esc(exName(s,m))}</button><p class="note" style="text-align:center;margin-top:-4px">${after}</p></section>`;
      }
      if(isCur&&!all){
        const i=u[0],it=s.items[i],e=exOf(it.ex),d=L.done[i];
        let b="";for(let k=0;k<it.sets;k++)b+=k<d?`<button class="bub ok" data-act="unval" data-i="${i}" data-k="${k}" aria-label="${_("Série {n} validée, toucher pour annuler",{n:k+1})}">${CHECK}</button>`:k===d?`<button class="bub nx" data-act="val" data-i="${i}" aria-label="${_("Valider la série {n}",{n:k+1})}">${k+1}</button>`:`<span class="bub" aria-hidden="true">${k+1}</span>`;
        return `<section class="cur"><div class="ch"><h2>${esc(e.name)}</h2><span class="pill">${_("repos")} ${mmss(e.rest)}</span></div><div class="mute sm" style="margin-top:-6px">${musShort(e)}</div><div class="bubs">${b}</div>${d>=it.sets?`<button class="pri big" data-act="next">${_("Exercice terminé · suivant")}</button>`:`<button class="pri big" data-act="val" data-i="${i}">${_("Valider la série {n}",{n:d+1})}</button>`}</section>`;
      }
      const sub=u.length>1?`${gName(u.length)} · ${Math.min(...u.map(k=>L.done[k]))} / ${s.items[u[0]].sets} rounds`:_("{a} / {b} séries",{a:L.done[u[0]],b:s.items[u[0]].sets});
      return `<button class="oc ${full?"dn":""}" data-act="cur" data-i="${u[0]}"><span class="ck">${full?CHECK:""}</span><span><b>${uName(u)}</b><small>${sub}${!full&&u[0]===nxU[0]&&nxU[0]!==curU[0]?" · "+_("à suivre"):""}</small></span></button>`;
    }).join("")}</div>`;
  }
  h+=`<div class="row" style="justify-content:space-between">${us.length>1?`<button class="${liveRe?"pri":"ghost"}" data-act="liveRe" aria-pressed="${liveRe}">${liveRe?_("Terminé"):_("Réorganiser")}</button>`:"<span></span>"}<button data-act="end" style="${endArm?"background:var(--red);color:#fff;border-color:var(--red)":""}">${endArm?_("Confirmer ?"):_("Terminer la séance")}</button></div>`;
  return h;
}
const VIEWS={semaine:vWk,seances:vSe,entrainement:vTrain,exercices:vLib,settings:vSettings};let prevTab="exercices";
function tab(){const h=location.hash.slice(1);if(h==="donnees"){setTab="sv";return"settings"}return VIEWS[h]?h:(S.live?"entrainement":"semaine")}
function render(){
  applyTheme();
  const t=tab();
  $("app").innerHTML=VIEWS[t]();
  for(const a of $("nav").querySelectorAll("a"))a.getAttribute("href")==="#"+t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current");
  $("navLive").classList.toggle("live",!!S.live&&t!=="entrainement");
  renderRest();
  if(S.live&&S.live.restUntil)startTick();
  const sl=$("seList");if(sl)initDrag(sl,(heads,moved)=>{const s=sesOf(cur);const order=heads.flatMap(h=>unitOf(s,h));if(moved!=null)focusGrip=order.indexOf(moved);commit(()=>applyOrder(s,order))});
  const ll=$("lvList");if(ll)initDrag(ll,(heads,moved)=>{const s=sesOf(S.live.sid);S.live.order=heads.flatMap(h=>unitOf(s,h));if(moved!=null)focusGrip=moved;save();render()});
  if(focusGrip!=null){const g=document.querySelector(`[data-grip="${focusGrip}"]`);focusGrip=null;if(g)g.focus()}
}

/* ---------- glisser-déposer (par bloc) ---------- */
function initDrag(list,onDrop){
  const rows=()=>[...list.children].filter(r=>r.classList.contains("dr"));
  const orderNow=()=>rows().map(r=>+r.dataset.i);
  const sib=(r,dir)=>{let n=dir>0?r.nextElementSibling:r.previousElementSibling;while(n&&!n.classList.contains("dr"))n=dir>0?n.nextElementSibling:n.previousElementSibling;return n};
  list.querySelectorAll(".grip").forEach(g=>{
    g.addEventListener("keydown",ev=>{
      if(ev.key!=="ArrowUp"&&ev.key!=="ArrowDown")return;
      ev.preventDefault();
      const o=orderNow(),i=+g.dataset.grip,p=o.indexOf(i),q2=p+(ev.key==="ArrowUp"?-1:1);
      if(q2<0||q2>=o.length)return;
      o.splice(p,1);o.splice(q2,0,i);onDrop(o,i);
    });
    g.addEventListener("pointerdown",ev=>{
      if(ev.button>0)return;
      ev.preventDefault();
      const row=g.closest(".dr"),start=orderNow();let y0=ev.clientY;
      row.classList.add("drag");list.classList.add("dragging");
      const mv=e=>{
        let dy=e.clientY-y0;
        const nx=sib(row,1),pv=sib(row,-1);
        if(nx&&dy>nx.offsetHeight/2){list.insertBefore(nx,row);y0+=nx.offsetHeight;dy=e.clientY-y0}
        else if(pv&&dy<-pv.offsetHeight/2){list.insertBefore(row,pv);y0-=pv.offsetHeight;dy=e.clientY-y0}
        row.style.transform=`translateY(${dy}px)`;
      };
      const up=()=>{
        document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",up);document.removeEventListener("pointercancel",up);
        row.classList.remove("drag");list.classList.remove("dragging");row.style.transform="";
        const o=orderNow();if(o.join()!==start.join())onDrop(o,null);else render();
      };
      document.addEventListener("pointermove",mv);document.addEventListener("pointerup",up);document.addEventListener("pointercancel",up);
    });
  });
}
/* applique un nouvel ordre à une séance ; garde la séance en cours cohérente */
function applyOrder(s,order){
  s.items=order.map(i=>s.items[i]);
  const L=S.live;
  if(L&&L.sid===s.id){
    const ni=[];order.forEach((old,pos)=>{ni[old]=pos});
    L.done=order.map(i=>L.done[i]||0);L.order=L.order.map(o=>ni[o]);L.cur=ni[L.cur]??0;
  }
}
function removeItem(s,i){
  const it=s.items[i];
  if(!it.link&&i>0&&s.items[i-1].link)s.items[i-1].link=false;
  s.items.splice(i,1);
  const L=S.live;
  if(L&&L.sid===s.id){L.done.splice(i,1);L.order=L.order.filter(x=>x!==i).map(x=>x>i?x-1:x);if(L.cur===i)L.cur=L.order[0]||0;else if(L.cur>i)L.cur--}
  syncGroups(s);
}

/* ---------- interactions ---------- */
function startSession(id){
  const s=sesOf(id);if(!s||!s.items.length)return;
  audio();
  const go=()=>{S.live={sid:s.id,day:todayIdx(),t0:Date.now(),done:s.items.map(()=>0),order:s.items.map((_x,i)=>i),cur:0,restUntil:0,restTotal:0};endArm=false;liveRe=false;save();wake();if(location.hash!=="#entrainement")location.hash="#entrainement";else render()};
  if(S.live&&S.live.sid!==s.id)commit(go,_("Séance précédente remplacée"));else if(S.live)location.hash="#entrainement";else go();
}
function finish(){
  const L=S.live,s=L&&sesOf(L.sid),n=L?L.done.reduce((a,b)=>a+b,0):0;
  cancelBeep();flash="";endArm=false;liveRe=false;
  try{wl&&wl.release()}catch(e){}
  commit(()=>{S.live=null},pl(n,"Séance terminée : {n} série validée","Séance terminée : {n} séries validées")+(s?" ("+s.name+")":""));
}
document.body.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-act]");if(!b||b.tagName==="INPUT"||b.tagName==="SELECT")return;
  const a=b.dataset.act,s=sesOf(cur),i=+b.dataset.i,L=S.live;
  if(b.tagName==="A"&&a!=="toMus")ev.preventDefault();
  if(a==="theme"){S.theme=effTheme()==="dark"?"light":"dark";save();render()}
  else if(a==="day"){selDay=+b.dataset.d;render()}
  else if(a==="cyc"){const m=b.dataset.m,c=draft.m[m];if(!c)draft.m[m]=1;else if(c===1)draft.m[m]=.5;else delete draft.m[m];$("bmForm").innerHTML=bodySVG(draft.m,320,{tap:true,labels:true});$("chipsForm").innerHTML=chipsHTML();const nb=document.querySelector(`#chipsForm [data-m="${m}"]`);if(nb)nb.focus()}
  else if(a==="dRest"){draft.rest=clamp(draft.rest+(+b.dataset.d),0,600);$("restOut").textContent=mmss(draft.rest)}
  else if(a==="newEx"){draft={id:null,name:"",m:{},rest:REST0};libQ="";showForm=true;render();scrollTo({top:0});$("exName").focus()}
  else if(a==="saveEx"){const name=$("exName").value.trim();const err=$("exErr");
    if(!name){err.textContent=_("Donne un nom à l'exercice.");return}
    if(!Object.keys(draft.m).length){err.textContent=_("Choisis au moins un muscle.");return}
    if(S.ex.some(e=>e.id!==draft.id&&e.name.toLowerCase()===name.toLowerCase())){err.textContent=_("Cet exercice existe déjà.");return}
    commit(()=>{if(draft.id){const e=exOf(draft.id);e.name=name;e.m={...draft.m};e.rest=draft.rest}else{S.ex.push({id:uid(),name,m:{...draft.m},rest:draft.rest,...(draft.eq?{eq:draft.eq}:{})});S.sample=false}draft={id:null,name:"",m:{},rest:REST0};showForm=false})}
  else if(a==="cancelEx"){draft={id:null,name:"",m:{},rest:REST0};libQ="";showForm=false;render()}
  else if(a==="libPick"){const e=LIB[+b.dataset.n],ids=new Set(S.muscles.map(m=>m.id));const m={};e.s.forEach(x=>{if(ids.has(x))m[x]=.5});e.p.forEach(x=>{if(ids.has(x))m[x]=1});draft.name=e.n;draft.m=m;draft.rest=e.c?120:75;draft.eq=e.eq;libQ="";render();const f=$("exName");if(f){f.focus({preventScroll:true});f.scrollIntoView({block:"center"})}}
  else if(a==="editEx"){const e=exOf(b.dataset.id);draft={id:e.id,name:e.name,m:{...e.m},rest:e.rest,eq:e.eq};showForm=true;render();scrollTo({top:0})}
  else if(a==="delEx"){const e=exOf(b.dataset.id);detId=null;commit(()=>{S.ex=S.ex.filter(x=>x.id!==e.id);for(const se of S.sessions){for(let k=se.items.length-1;k>=0;k--)if(se.items[k].ex===e.id)removeItem(se,k)}draft={id:null,name:"",m:{},rest:REST0};showForm=false},_("« {e} » supprimé",{e:e.name}))}
  else if(a==="lib"){libTab=b.dataset.t;showForm=false;render()}
  else if(a==="flt"){flt=b.dataset.f;render()}
  else if(a==="toMus"){setTab="mus";prevTab="semaine"}
  else if(a==="gear"){prevTab=tab();setTab=setTab||"mus";location.hash="#settings"}
  else if(a==="setBack"){location.hash="#"+(prevTab&&prevTab!=="settings"?prevTab:"exercices")}
  else if(a==="setTab"){setTab=b.dataset.t;render()}
  else if(a==="det"){detId=b.dataset.id;render();scrollTo({top:0})}
  else if(a==="detBack"){detId=null;render()}
  else if(a==="fM"){fM=b.dataset.m||null;if(!fM)flt="all";render()}
  else if(a==="bmTap"){const m=b.dataset.m;if(showForm){const c=draft.m[m];if(!c)draft.m[m]=1;else if(c===1)draft.m[m]=.5;else delete draft.m[m];$("bmForm").innerHTML=bodySVG(draft.m,320,{tap:true,labels:true});$("chipsForm").innerHTML=chipsHTML()}else{fM=fM===m?null:m;render()}}
  else if(a==="pick"){cur=b.dataset.id;gOpen=null;showAdd=false;seAll=false;render()}
  else if(a==="newSe"){const n={id:uid(),name:_("Séance {n}",{n:S.sessions.length+1}),items:[]};showAdd=true;commit(()=>S.sessions.push(n));cur=n.id;render();const f=$("seName");f.focus();f.select()}
  else if(a==="showAdd"){showAdd=true;render();const f=$("addEx");if(f)f.focus()}
  else if(a==="seAll"){seAll=!seAll;render()}
  else if(a==="nset"){const f=$("addSets");f.value=clamp((+f.value||1)+(+b.dataset.d),1,50)}
  else if(a==="addIt"){const ex=$("addEx").value,n=clamp(Math.round(+$("addSets").value)||1,1,50);showAdd=false;commit(()=>s.items.push({ex,sets:n}))}
  else if(a==="link"){commit(()=>{s.items[i].link=true;syncGroups(s)},`Chained as a superset`)}
  else if(a==="unlink"){commit(()=>{s.items[i].link=false;syncGroups(s)},`Superset split`)}
  else if(a==="gSplit"){gOpen=null;commit(()=>{for(const k of unitOf(s,i))s.items[k].link=false;syncGroups(s)},`Superset split`)}
  else if(a==="gOpen"){gOpen=gOpen===i?null:i;render()}
  else if(a==="gRounds"){commit(()=>setGroup(s,i,it=>{it.sets=clamp(it.sets+(+b.dataset.d),1,50)}))}
  else if(a==="gRest"){commit(()=>setGroup(s,i,it=>{it.grest=clamp((it.grest||0)+(+b.dataset.d),0,600)}))}
  else if(a==="gTrans"){const c=s.items[i].gtrans||0,up=+b.dataset.d>0,st=(up?c<30:c<=30)?5:15;commit(()=>setGroup(s,i,it=>{it.gtrans=clamp(c+(up?st:-st),0,240)}))}
  else if(a==="gSwap"){const u=unitOf(s,i),order=s.items.map((_x,k)=>k),rev=[...u].reverse();u.forEach((k,j)=>{order[k]=rev[j]});commit(()=>{applyOrder(s,order);u.forEach((k,j)=>{s.items[k].link=j<u.length-1});syncGroups(s)});gOpen=u[0];render()}
  else if(a==="iset"){commit(()=>{s.items[i].sets=clamp(s.items[i].sets+(+b.dataset.d),1,50)})}
  else if(a==="delIt"){const n=exOf(s.items[i].ex).name;commit(()=>removeItem(s,i),_("« {e} » retiré de la séance",{e:n}))}
  else if(a==="dupSe"){const n={id:uid(),name:_("{e} (copie)",{e:s.name}),items:s.items.map(x=>({...x}))};commit(()=>S.sessions.push(n));cur=n.id;render()}
  else if(a==="delSe"){commit(()=>{S.sessions=S.sessions.filter(x=>x.id!==s.id);S.week=S.week.map(d=>d.filter(x=>x!==s.id))},_("« {e} » supprimée",{e:s.name}))}
  else if(a==="dayDel"){const d=+b.dataset.d;commit(()=>S.week[d].splice(+b.dataset.k,1),_("Séance retirée du {d}",{d:LANG==="en"?DAYS[d]:DAYS[d].toLowerCase()}))}
  else if(a==="addM"){const f=$("newM"),name=f.value.trim();if(!name)return;if(S.muscles.some(m=>m.name.toLowerCase()===name.toLowerCase())){f.value="";return}commit(()=>S.muscles.push({id:"m"+uid(),name,min:10,max:20,custom:true}))}
  else if(a==="delM"){const m=S.muscles[i];commit(()=>{S.muscles.splice(i,1);for(const e of S.ex)delete e.m[m.id];delete draft.m[m.id]},_("« {e} » supprimé",{e:m.name}))}
  else if(a==="dl"){const blob=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});const u=URL.createObjectURL(blob);const l=document.createElement("a");const d=new Date();l.href=u;l.download=`${LANG==="en"?"training-volume":"carnet-volume"}-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);$("cpMsg").textContent=_("Fichier enregistré dans Téléchargements")}
  else if(a==="copy"){const t=$("exp").value;navigator.clipboard.writeText(t).then(()=>$("cpMsg").textContent=_("Copié ✓"),()=>{$("exp").select();$("cpMsg").textContent=_("Texte sélectionné : copie-le manuellement.")})}
  else if(a==="imp"){const t=$("imp").value.trim(),msg=$("impMsg");try{const o=JSON.parse(t);if(!valid(o))throw 0;const c=clean(o);cancelBeep();commit(()=>{c.theme=S.theme;S=c;S.sample=false},_("Données importées"))}catch(e){msg.textContent=_("Texte invalide : colle un export complet.")}}
  else if(a==="wipe"){cancelBeep();commit(()=>{S={v:1,sample:false,sound:S.sound,theme:S.theme,muscles:S.muscles.map(m=>({...m})),ex:[],sessions:[],week:[[],[],[],[],[],[],[]],live:null}},_("Tout a été effacé"))}
  else if(a==="demo"){cancelBeep();const th=S.theme;commit(()=>{S=sample();S.theme=th},_("Exemples rechargés"))}
  /* entraînement */
  else if(a==="start"){startSession(b.dataset.id)}
  else if(a==="val"&&L){
    audio();const se=sesOf(L.sid),u=unitOf(se,i),it=se.items[i],e=exOf(it.ex);
    L.cur=i;L.done[i]=Math.min(it.sets,L.done[i]+1);endArm=false;
    const all=L.done.reduce((x,y)=>x+y,0)>=setsSes(se);
    let rest=0,kind="rest";
    if(u.length>1){
      const hd=se.items[u[0]];
      if(!u.every(k=>L.done[k]>=L.done[i])){rest=hd.gtrans||0;kind="trans"}
      else{rest=hd.grest||0;if(u.every(k=>L.done[k]>=se.items[k].sets))L.cur=nextOpen(L,se,u[u.length-1])}
    }else{rest=e.rest;if(L.done[i]>=it.sets)L.cur=nextOpen(L,se,i)}
    if(!all&&rest>0){L.restUntil=Date.now()+rest*1000;L.restTotal=rest*1000;L.restKind=kind}else{L.restUntil=0}
    flash="";save();render();scheduleBeep();wake();
  }
  else if(a==="unval"&&L){L.done[i]=+b.dataset.k;L.cur=i;if(L.restKind==="trans"){L.restUntil=0;cancelBeep()}save();render()}
  else if(a==="cur"&&L){L.cur=i;save();render()}
  else if(a==="next"&&L){L.cur=nextOpen(L,sesOf(L.sid),L.cur);save();render()}
  else if(a==="liveRe"){liveRe=!liveRe;render()}
  else if(a==="rAdj"&&L&&L.restUntil){audio();L.restUntil=Math.max(Date.now()+1000,L.restUntil+(+b.dataset.d)*1000);L.restTotal=Math.max(L.restTotal,L.restUntil-Date.now());scheduleBeep();save();tick()}
  else if(a==="rSkip"&&L){L.restUntil=0;cancelBeep();save();renderRest()}
  else if(a==="rOk"){flash="";renderRest()}
  else if(a==="sound"){S.sound=!S.sound;if(S.sound){audio();scheduleBeep()}else cancelBeep();save();render()}
  else if(a==="end"){if(endArm)finish();else{endArm=true;render();setTimeout(()=>{if(endArm){endArm=false;if(tab()==="entrainement")render()}},4000)}}
  else if(a==="endNow"){finish()}
});
const app=$("app");
app.addEventListener("change",ev=>{
  const t=ev.target,a=t.dataset.act,s=sesOf(cur);
  if(t.id==="seName"&&s){const v=t.value.trim()||s.name;commit(()=>s.name=v)}
  else if(a==="fMsel"){fM=t.value||null;render()}
  else if(a==="addTo"&&t.value){const se=sesOf(t.value),id=t.dataset.id;if(se){commit(()=>{se.items.push({ex:id,sets:3});syncGroups(se)},`Added to ${se.name}`)}}
  else if(a==="dayAdd"&&t.value){const d=+t.dataset.d,id=t.value;commit(()=>S.week[d].push(id))}
  else if(a==="tgt"){const m=S.muscles[+t.dataset.i];const n=Math.max(0,Math.round(+t.value)||0);commit(()=>{m[t.dataset.k]=n;if(m.min>m.max){if(t.dataset.k==="min")m.max=m.min;else m.min=m.max}})}
  else if(t.id==="impF"&&t.files[0]){t.files[0].text().then(x=>{$("imp").value=x;$("impMsg").textContent=_("Fichier chargé : touche Importer.")})}
});
app.addEventListener("input",ev=>{
  const t=ev.target;
  if(t.id==="exName"){draft.name=t.value;$("exErr").textContent=""}
  else if(t.id==="libQ"){libQ=t.value;$("libRes").innerHTML=libResHTML()}
  else if(t.id==="q"){q=t.value;const p=t.selectionStart;render();const f=$("q");f.focus();f.setSelectionRange(p,p)}
});
app.addEventListener("keydown",ev=>{
  if(ev.key!=="Enter")return;const t=ev.target;
  if(t.id==="libQ"){ev.preventDefault();const f=document.querySelector('[data-act="libPick"]');if(f)f.click();return}
  if(t.id==="exName"){ev.preventDefault();app.querySelector('[data-act="saveEx"]').click()}
  else if(t.id==="newM"){ev.preventDefault();app.querySelector('[data-act="addM"]').click()}
  else if(t.id==="seName"){t.blur()}
});
addEventListener("hashchange",()=>{showForm=false;detId=null;render();scrollTo({top:0})});
render();
if(S.live)wake();
}

