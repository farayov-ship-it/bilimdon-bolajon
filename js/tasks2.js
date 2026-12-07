/* Bilimdon Bolajon v4 — yangi o'yinlar: rasm-pazl, farqni top, sehrli barabanlar, labirint */
function puzImage(sc,W=600,H=450){const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,pick(["#7dd3fc","#c4b5fd","#fde68a","#a7f3d0"]));g.addColorStop(1,"#ffffff");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle=pick(["#86efac","#fcd34d","#93c5fd","#f9a8d4"]);x.beginPath();x.moveTo(0,H*.72);x.quadraticCurveTo(W*.5,H*.58,W,H*.72);x.lineTo(W,H);x.lineTo(0,H);x.fill();
 x.textAlign="center";x.textBaseline="middle";const P=[[.18,.2,110],[.5,.55,230],[.83,.5,150],[.2,.78,100]];
 sc.forEach((e,i)=>{const[px,py,s]=P[i];const im=typeof emCanvasImg==="function"&&emCanvasImg(e);if(im){const al=x.textAlign,bl=x.textBaseline;const ox=al==="center"?-s/2:0,oy=bl==="middle"?-s/2:bl==="alphabetic"||!bl?-s*.85:0;x.drawImage(im,px*W+ox,py*H+oy,s*1.05,s*1.05)}else{x.font=`${s}px serif`;x.fillText(e,px*W,py*H)}});
 x.strokeStyle="#fff";x.lineWidth=10;x.strokeRect(5,5,W-10,H-10);return c.toDataURL("image/jpeg",.85)}
Object.assign(TASKS,{
puzzle(ctx){const[cols,rows]=ctx.d<=2?[2,2]:ctx.d<=5?[3,2]:ctx.d<=8?[3,3]:[4,3];const N=cols*rows;const img=puzImage(pick(PUZ_SCENES));let left=N,err=0,sel=null;
 ctx.prompt(["i_puzzle"],"🧩");
 const W=`min(86vw,${cols>3?560:500}px,calc((100vh - 300px) * 1.333 * .62))`;
 const board=h(`<div class="pzb" style="--w:${W};--c:${cols};--r:${rows}">${ctx.d<=3?`<img class="pzghost" src="${img}" alt="">`:""}</div>`);
 for(let i=0;i<N;i++)board.appendChild(h(`<div class="pzs" data-i="${i}"></div>`));
 const tray=row("pzt");const bg=i=>`background-image:url(${img});background-size:${cols*100}% ${rows*100}%;background-position:${(i%cols)/(cols-1||1)*100}% ${Math.floor(i/cols)/(rows-1||1)*100}%`;
 shuffle([...Array(N).keys()]).forEach(i=>tray.appendChild(h(`<div class="pzp" data-i="${i}" style="${bg(i)};aspect-ratio:${(4*rows/(3*cols)).toFixed(3)}"></div>`)));ctx.stage.append(board,tray);
 const slots=[...board.querySelectorAll(".pzs")];ctx.setHint(()=>{const p=tray.querySelector(".pzp");if(p)coachDrag(p,slots[+p.dataset.i])});
 const place=(p,s)=>{if(s.dataset.done)return;if(s.dataset.i===p.dataset.i){s.dataset.done=1;s.setAttribute("style",bg(+s.dataset.i));s.classList.add("ok","pop");p.remove();SFX.ok();left--;if(left===0){board.classList.add("win");ctx.done(err===0?1:err<=2?.6:.3,null,board)}}else{err++;ctx.wrong(s)}};
 slots.forEach(s=>s.onclick=()=>{if(sel){place(sel,s);sel&&sel.classList.remove("sel");sel=null}});
 const hit=(x,y)=>slots.find(s=>{const r=s.getBoundingClientRect();return x>r.left&&x<r.right&&y>r.top&&y<r.bottom});
 tray.querySelectorAll(".pzp").forEach(p=>{let sx,sy,mv=false,dr=false;
  p.onpointerdown=e=>{if(!ctx.alive())return;e.preventDefault();sx=e.clientX;sy=e.clientY;mv=false;dr=true;try{p.setPointerCapture(e.pointerId)}catch(_){}p.classList.add("drag")};
  p.onpointermove=e=>{if(!dr)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>8)mv=true;p.style.transform=`translate(${dx}px,${dy}px) scale(1.08)`;slots.forEach(s=>s.classList.toggle("hit",s===hit(e.clientX,e.clientY)))};
  p.onpointerup=e=>{if(!dr)return;dr=false;p.classList.remove("drag");p.style.transform="";slots.forEach(s=>s.classList.remove("hit"));
   if(!mv){if(sel)sel.classList.remove("sel");sel=p;p.classList.add("sel");SFX.tap();return}const s=hit(e.clientX,e.clientY);if(s)place(p,s)};
  p.onpointercancel=()=>{dr=false;p.classList.remove("drag");p.style.transform=""}})},
diff(ctx){const[c,r]=ctx.d<=3?[3,2]:ctx.d<=6?[3,3]:[4,3];const N=c*r;const pool=[...ANIMALS2,"🍎","🍌","🍓","🚗","⭐","🎈","🌸","⚽"];
 const left=sample(pool,N);const right=left.slice();const i=rnd(N);const kind=ctx.d<=4?"swap":pick(["swap","gone","small"]);
 if(kind==="swap")right[i]=pick(pool.filter(x=>!left.includes(x)));
 ctx.prompt(["i_diff"],"🔍");const wrap=h(`<div class="dfw"></div>`);
 const grid=(arr,act)=>{const g=h(`<div class="dfg ${act?"act":""}" style="grid-template-columns:repeat(${c},1fr)"></div>`);arr.forEach((e,j)=>{const on=act&&j===i;const st=on&&kind==="gone"?"opacity:0":on&&kind==="small"?"font-size:.45em":"";g.appendChild(h(`<button class="dfc" data-j="${j}"><span style="${st}">${e}</span></button>`))});return g};
 const L=grid(left,false),R=grid(right,true);wrap.append(L,R);ctx.stage.appendChild(wrap);ctx.setHint(()=>coachRun([cTap(L.children[i]),cTap(R.children[i])],2));let tries=0,fin=false;
 R.querySelectorAll(".dfc").forEach(b=>b.onclick=()=>{if(fin||!ctx.alive())return;if(+b.dataset.j===i){fin=true;b.classList.add("yes");b.firstChild.style.opacity=1;L.children[i].classList.add("yes");ctx.done(tries===0?1:tries===1?.5:0,null,b)}else{tries++;ctx.wrong(b);if(tries>=2&&DB.set.hints)R.children[i].classList.add("hint")}})},
simon(ctx){const span=ctx.d<=2?2:ctx.d<=4?3:ctx.d<=6?4:ctx.d<=8?5:6;const D=[["#ef4444",262],["#3b82f6",330],["#22c55e",392],["#eab308",523]];
 const seq=[];while(seq.length<span)seq.push(rnd(4));
 const ui=h(`<div class="drums wait">${D.map(([col],i)=>`<button class="drum" data-i="${i}" style="--dc:${col}"><span>🥁</span></button>`).join("")}</div>`);ctx.stage.appendChild(ui);
 const ds=[...ui.children];let ip=0,fin=false;const hitD=i=>{ds[i].classList.add("lit");tone(D[i][1],.35,0,"triangle",.2);setTimeout(()=>ds[i].classList.remove("lit"),320)};
 (async()=>{ctx.prompt(["i_simon"],"",true);await speak(["i_simon"]);await wait(400);for(const s of seq){if(!ctx.alive())return;hitD(s);await wait(ctx.d>=7?560:720)}
  if(!ctx.alive())return;ui.classList.remove("wait");ctx.prompt(["i_your_turn"]);ctx.setHint(()=>coachTap(ds[seq[ip]],1))})();
 ds.forEach((b,i)=>b.onclick=()=>{if(fin||ui.classList.contains("wait")||!ctx.alive())return;hitD(i);
  if(i===seq[ip]){ip++;if(ip===seq.length){fin=true;ctx.done(1,{span},ui)}}else{fin=true;ctx.wrong(b);ctx.done(ip>=2?.3:0,{span:0},null)}})},
maze(ctx){const n=ctx.d<=2?3:ctx.d<=4?4:ctx.d<=6?5:ctx.d<=8?6:7;
 const W=Array.from({length:n},()=>Array.from({length:n},()=>({t:1,r:1,b:1,l:1})));const vis=W.map(r=>r.map(()=>false));
 const st=[[0,0]];vis[0][0]=true;while(st.length){const[x,y]=st[st.length-1];const nb=[[0,-1,"t","b"],[1,0,"r","l"],[0,1,"b","t"],[-1,0,"l","r"]].map(([dx,dy,a,b])=>[x+dx,y+dy,a,b]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n&&!vis[b][a]);
  if(!nb.length){st.pop();continue}const[nx,ny,a,b]=pick(nb);W[y][x][a]=0;W[ny][nx][b]=0;vis[ny][nx]=true;st.push([nx,ny])}
 const S=100;let lines="";for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=W[y][x],X=x*S,Y=y*S;if(c.t)lines+=`M${X} ${Y}h${S}`;if(c.l)lines+=`M${X} ${Y}v${S}`;if(y===n-1&&c.b)lines+=`M${X} ${Y+S}h${S}`;if(x===n-1&&c.r)lines+=`M${X+S} ${Y}v${S}`}
 ctx.prompt(["i_maze"],"🐰→🥕");
 const box=h(`<div class="mzbox"><svg viewBox="-12 -12 ${n*S+24} ${n*S+24}"><rect x="-12" y="-12" width="${n*S+24}" height="${n*S+24}" rx="24" fill="#ecfccb"/><polyline class="mzt" points="50,50"/><path d="${lines}" class="mzw"/><text class="mzg" x="${(n-1)*S+50}" y="${(n-1)*S+68}" font-size="58">🥕</text><text class="mzr" font-size="60">🐰</text></svg></div>`);
 ctx.stage.appendChild(box);const svg=box.querySelector("svg"),rab=svg.querySelector(".mzr"),trail=svg.querySelector(".mzt");let cx=0,cy=0,bumps=0,fin=false,drag=false,lastBump="";const tp=["50,50"];
 const put=()=>{rab.setAttribute("x",cx*S+50);rab.setAttribute("y",cy*S+72)};put();rab.setAttribute("text-anchor","middle");svg.querySelector(".mzg").setAttribute("text-anchor","middle");svg.querySelector(".mzg").setAttribute("x",(n-1)*S+50);
 const toCell=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());return[Math.floor(q.x/S),Math.floor(q.y/S)]};
 const tryMove=(x,y)=>{if(fin)return;const dx=x-cx,dy=y-cy;if(Math.abs(dx)+Math.abs(dy)!==1)return;const c=W[cy][cx];const wall=dx===1?c.r:dx===-1?c.l:dy===1?c.b:c.t;
  if(wall){const k=cx+","+cy+">"+x+","+y;if(k!==lastBump){bumps++;lastBump=k;SFX.buzz();box.classList.remove("shake");void box.offsetWidth;box.classList.add("shake")}return}
  cx=x;cy=y;lastBump="";put();SFX.tap();tp.push(`${cx*S+50},${cy*S+50}`);trail.setAttribute("points",tp.join(" "));
  if(cx===n-1&&cy===n-1){fin=true;box.classList.add("win");ctx.done(bumps===0?1:bumps<=3?.6:.3,{bumps},box)}};
 const route=()=>{const prev={},q=[[cx,cy]];prev[cx+","+cy]=null;while(q.length){const[x,y]=q.shift();if(x===n-1&&y===n-1)break;const c=W[y][x];for(const[dx,dy,w]of[[1,0,"r"],[-1,0,"l"],[0,1,"b"],[0,-1,"t"]]){const nx=x+dx,ny=y+dy,kk=nx+","+ny;if(!c[w]&&!(kk in prev)){prev[kk]=[x,y];q.push([nx,ny])}}}
  const P=[];let cur=[n-1,n-1];while(cur){P.unshift(cur);cur=prev[cur[0]+","+cur[1]]}return P};
 ctx.setHint(()=>{const m=svg.getScreenCTM();const pts=[];route().slice(0,6).forEach(([x,y],i,a)=>{const nx=a[i+1];for(let s=0;s<(nx?8:1);s++){const fx=x+(nx?(nx[0]-x)*s/8:0),fy=y+(nx?(nx[1]-y)*s/8:0);const p=svg.createSVGPoint();p.x=fx*S+50;p.y=fy*S+50;const q=p.matrixTransform(m);pts.push([q.x,q.y])}});coachPath(pts,2)});
 svg.onpointerdown=e=>{if(!ctx.alive())return;const[x,y]=toCell(e);if(x===cx&&y===cy){drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}}else tryMove(x,y)};
 const walk=(x,y)=>{for(let k=0;k<n*2&&!fin&&(x!==cx||y!==cy);k++){const dx=Math.sign(x-cx),dy=Math.sign(y-cy),c=W[cy][cx];const ox=dx&&!(dx>0?c.r:c.l),oy=dy&&!(dy>0?c.b:c.t);
  if(Math.abs(x-cx)>=Math.abs(y-cy)&&ox)tryMove(cx+dx,cy);else if(oy)tryMove(cx,cy+dy);else if(ox)tryMove(cx+dx,cy);else{tryMove(dx?cx+dx:cx,dx?cy:cy+dy);break}}};
 svg.onpointermove=e=>{if(!drag)return;const[x,y]=toCell(e);if(x>=0&&y>=0&&x<n&&y<n&&(x!==cx||y!==cy))walk(x,y)};svg.onpointerup=svg.onpointercancel=()=>drag=false}
});
