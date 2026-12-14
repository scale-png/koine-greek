// Section constructors used by the unit files.
export const p    = x => ({t:'p', x});
export const h    = x => ({t:'h', x});
export const box  = (k, title, x) => ({t:'box', k, title, x});
export const ex   = items => ({t:'ex', items});
export const par  = id => ({t:'par', id});
export const tbl  = (head, rows, caption) => ({t:'tbl', head, rows, caption});
export const ul   = items => ({t:'ul', items});
export const ol   = items => ({t:'ol', items});
export const wgt  = name => ({t:'wgt', name});
