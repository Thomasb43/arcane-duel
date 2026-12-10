// Alpha 4.8: deterministic experience curve, preserving existing level progress.
// A region's quest chain budgets exactly enough XP for its next level gate.
export function xpNeeded(level){let n=Math.max(0,Math.min(58,Math.floor(Number(level)||1)-1));return 180+30*n+3*n*n;}
export function levelBudget(start,end){let xp=0;for(let l=Math.max(1,start);l<Math.min(60,end);l++)xp+=xpNeeded(l);return xp;}
export function questBand(minLevel,index,total){let start=Math.max(1,minLevel||1),end=start===1?10:Math.min(60,start+5),i=Math.max(0,Math.min(total-1,index));let a=start+Math.floor((end-start)*i/total),b=start+Math.floor((end-start)*(i+1)/total);return {a,b,budget:levelBudget(a,b)};}
function questFactor(level,band){let gap=level-band.b;return gap<=2?1:gap<=7?.50:.15;}
export function questXP(minLevel,index,total,level,count){let band=questBand(minLevel,index,total),kills=Math.max(1,Math.floor(count||1)),kill=Math.max(1,Math.ceil(band.budget*.22/kills)),reward=Math.max(1,band.budget-kill*kills),f=questFactor(level,band);return {kill:Math.max(1,Math.round(kill*f)),reward:Math.max(1,Math.round(reward*f)),band};}
export function enemyXP(level,enemyLevel,{boss=false,trash=false,elite=false,dungeon=false}={}){if(level>=60)return 0;let e=Math.max(1,Math.min(60,Number(enemyLevel)||1)),gap=level-e;let factor=gap<=2?1:gap<=5?.65:gap<=9?.25:gap<=14?.08:.02;let rate=dungeon?(trash?.065:boss?.25:.08):(elite?.18:.075);return Math.max(1,Math.round(xpNeeded(e)*rate*factor));}
export function dungeonBonusXP(level,bossLevel,first){if(level>=60)return 0;let e=Math.max(1,Math.min(59,bossLevel||1)),gap=level-e,factor=gap<=2?1:gap<=5?.65:gap<=9?.25:gap<=14?.08:.02;return Math.max(1,Math.round(xpNeeded(e)*(first?.45:.15)*factor));}
export function migrateXP(level,xp,version){if(level>=60)return 0;let n=Math.max(0,Number(xp)||0),need=xpNeeded(level);return Math.min(need-1,Math.floor(version===2?n:Math.min(99,n)*need/100));}
export function applyXP(level,xp,amount){let start=level;xp=Math.max(0,xp)+Math.max(0,Math.floor(amount||0));while(level<60&&xp>=xpNeeded(level)){xp-=xpNeeded(level);level++;}if(level>=60)xp=0;return {level,xp,levels:level-start};}
