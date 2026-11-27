export function normalizeAnswer(v){return String(v??'').toLowerCase().replace(/\s+/g,'').replace(/,/g,'.').replace(/−/g,'-').replace(/∞/g,'inf').replace(/\\left|\\right/g,'').replace(/\\cdot/g,'*').replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,'($1)/($2)');}
export function checkAnswer(user,correct){const a=normalizeAnswer(user),b=normalizeAnswer(correct);if(a===b)return true;const num=x=>Number(x);return a!==''&&b!==''&&Number.isFinite(num(a))&&Number.isFinite(num(b))&&Math.abs(num(a)-num(b))<1e-9;}
export const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
export const formatTime=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
