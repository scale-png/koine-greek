// Spaced repetition: SM-2, simplified to three grades (again / hard / good).
// Intervals are in days; due is an ISO date string.
import {S, today} from './store.js';

const DAY = 864e5;
const iso = t => new Date(t).toISOString().slice(0,10);

export function newCard(id, kind, ref){
  return {id, kind, ref, ease:2.5, interval:0, reps:0, lapses:0, due:today()};
}

export function grade(card, g){
  // g: 0 = again, 1 = hard, 2 = good
  const c = {...card};
  if (g === 0){
    c.lapses++; c.reps = 0; c.interval = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = today();                       // same session again
    c.relearn = true;
  } else {
    c.reps++;
    if (g === 1){
      c.ease = Math.max(1.3, c.ease - 0.15);
      c.interval = c.reps === 1 ? 1 : Math.max(1, Math.round(c.interval * 1.2));
    } else {
      c.ease = Math.min(3.0, c.ease + 0.05);
      if (c.reps === 1) c.interval = 1;
      else if (c.reps === 2) c.interval = 3;
      else c.interval = Math.round(c.interval * c.ease);
    }
    c.interval = Math.min(c.interval, 365);
    c.due = iso(Date.now() + c.interval * DAY);
    c.relearn = false;
  }
  c.seen = Date.now();
  return c;
}

export function isDue(card){ return !card || card.due <= today(); }

/** All cards currently due, newest-learning first. */
export function dueCards(){
  const all = Object.values(S.allCards());
  return all.filter(isDue).sort((a,b)=>{
    if (a.relearn !== b.relearn) return a.relearn ? -1 : 1;
    if (a.due !== b.due) return a.due < b.due ? -1 : 1;
    return a.reps - b.reps;
  });
}

export function dueCount(){ return dueCards().length; }

/** Register cards for a set of refs if they do not exist yet. */
export function ensureCards(kind, refs){
  for (const ref of refs){
    const id = kind + ':' + ref;
    if (!S.card(id)) S.putCard(id, newCard(id, kind, ref));
  }
}

export function cardStats(){
  const all = Object.values(S.allCards());
  const t = today();
  return {
    total: all.length,
    due: all.filter(isDue).length,
    young: all.filter(c => c.interval > 0 && c.interval < 21).length,
    mature: all.filter(c => c.interval >= 21).length,
    fresh: all.filter(c => c.reps === 0).length,
    tomorrow: all.filter(c => c.due > t && c.due <= iso(Date.now()+DAY)).length,
  };
}
