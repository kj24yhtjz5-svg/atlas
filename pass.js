// 05.12 Паспорт путешественника: печати за страницы атласа (хранятся в телефоне, localStorage)
const K='atlas_pasport_v1';
export function load(){try{return Object.assign({st:{},gm:{}},JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){return{st:{},gm:{}}}}
export function stamp(n,game){const p=load();n=String(n).padStart(2,'0');const isNew=!p.st[n]||(game&&!p.gm[n]);p.st[n]=Date.now();if(game)p.gm[n]=1;try{localStorage.setItem(K,JSON.stringify(p))}catch(e){}return isNew}
export function count(){return Object.keys(load().st).length}
// всплывающая печать поверх страницы
export function popStamp(n,title,img,base,game){const d=document.createElement('a');d.href=(base||'../')+'pasport/';
 d.style.cssText='position:fixed;left:50%;top:38%;z-index:99;transform:translate(-50%,-50%) scale(3) rotate(-25deg);opacity:0;transition:all .5s cubic-bezier(.2,1.6,.4,1);width:190px;height:190px;border-radius:50%;border:7px double #c62828;background:rgba(255,255,255,.96);color:#c62828;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;font:bold 14px Arial;box-shadow:0 6px 24px rgba(0,0,0,.4)';
 d.innerHTML=`<div style="font-size:12px">ПАСПОРТ ПУТЕШЕСТВЕННИКА</div>${img?`<img src="${img}" style="height:78px;max-width:120px;object-fit:contain;margin:3px">`:''}<div>${game?'⭐ ':''}с. ${+n}</div><div style="font-size:11px;max-width:150px">${title}</div>`;
 document.body.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.transform='translate(-50%,-50%) scale(1) rotate(-12deg)';d.style.opacity=1}));
 setTimeout(()=>{d.style.transition='all .6s';d.style.opacity=0;d.style.transform='translate(-50%,-50%) scale(.5) rotate(-12deg)';setTimeout(()=>d.remove(),700)},3200)}
