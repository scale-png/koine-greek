import u0 from './units/u0.js';
import u1 from './units/u1.js';
import u2 from './units/u2.js';
import u3 from './units/u3.js';
import u4 from './units/u4.js';
import u5 from './units/u5.js';
import u6 from './units/u6.js';
import u7 from './units/u7.js';

export const UNITS = [u0,u1,u2,u3,u4,u5,u6,u7];

export const LESSONS = UNITS.flatMap(u => u.lessons.map((l,i) => ({...l, unitId:u.id, unitN:u.n, unitTitle:u.title, idx:i})));
export const LESSON_BY_ID = Object.fromEntries(LESSONS.map(l => [l.id, l]));
export const LESSON_ORDER = LESSONS.map(l => l.id);

export function lessonIndex(id){ return LESSON_ORDER.indexOf(id); }
export function nextLesson(id){ const i = lessonIndex(id); return i >= 0 && i < LESSON_ORDER.length-1 ? LESSON_ORDER[i+1] : null; }
export function prevLesson(id){ const i = lessonIndex(id); return i > 0 ? LESSON_ORDER[i-1] : null; }
