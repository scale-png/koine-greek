// Progress persistence. Everything lives in localStorage; the app works fully offline.
const KEY = 'koine.v1';

const DEFAULT = {
  lessons:{},        // lessonId -> {done:true, at:ts, score:n}
  cards:{},          // cardId   -> SRS state
  readWords:{},      // passageId.wordIndex -> true (words you have looked up)
  settings:{theme:'light', pron:'byz', dailyGoal:20, audio:true, rate:0.8, pronPicked:false},
  stats:{streak:0, lastDay:null, days:{}, reviews:0, correct:0},
};

let state = load();

function load(){
  try{
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT);
    const o = JSON.parse(raw);
    const st = {...structuredClone(DEFAULT), ...o,
      settings:{...DEFAULT.settings, ...(o.settings||{})},
      stats:{...DEFAULT.stats, ...(o.stats||{})}};
    /* Byzantine became the default after this app already had a stored
       setting, so an existing install is moved across once. Picking a scheme
       by hand sets pronPicked, and after that nothing here touches it. */
    if (!st.settings.pronPicked){
      st.settings.pron = 'byz'; st.settings.pronPicked = true;
      /* write it straight back, so the stored copy and the running copy agree
         and an export carries the same value the screen shows */
      try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){}
    }
    return st;
  }catch(e){ console.warn('store reset', e); return structuredClone(DEFAULT); }
}

let saveTimer = null;
function save(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(()=>{
    try{ localStorage.setItem(KEY, JSON.stringify(state)); }
    catch(e){ console.warn('save failed', e); }
  }, 120);
}

export const S = {
  get all(){ return state; },
  get settings(){ return state.settings; },
  get stats(){ return state.stats; },

  setSetting(k,v){ state.settings[k]=v; save(); },

  lesson(id){ return state.lessons[id] || null; },
  isDone(id){ return !!state.lessons[id]?.done; },
  completeLesson(id, score){
    const prev = state.lessons[id] || {};
    state.lessons[id] = {...prev, done:true, at:Date.now(), score: Math.max(score ?? 0, prev.score ?? 0)};
    S.touchDay(); save();
  },
  doneCount(){ return Object.values(state.lessons).filter(l=>l.done).length; },

  card(id){ return state.cards[id] || null; },
  putCard(id, c){ state.cards[id]=c; save(); },
  allCards(){ return state.cards; },

  markWord(pid, i){ state.readWords[pid+'.'+i]=1; save(); },
  wordSeen(pid, i){ return !!state.readWords[pid+'.'+i]; },

  logReview(ok){
    state.stats.reviews++; if (ok) state.stats.correct++;
    const d = today(); state.stats.days[d] = (state.stats.days[d]||0)+1;
    S.touchDay(); save();
  },
  touchDay(){
    const d = today(), st = state.stats;
    if (st.lastDay === d) return;
    const y = new Date(Date.now()-864e5).toISOString().slice(0,10);
    st.streak = (st.lastDay === y) ? st.streak+1 : 1;
    st.lastDay = d;
  },
  todayCount(){ return state.stats.days[today()] || 0; },

  reset(){ state = structuredClone(DEFAULT); localStorage.removeItem(KEY); },
  export(){ return JSON.stringify(state); },
  import(json){ state = {...structuredClone(DEFAULT), ...JSON.parse(json)}; save(); },
};

export function today(){ return new Date().toISOString().slice(0,10); }
