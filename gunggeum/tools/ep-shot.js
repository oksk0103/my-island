// node epshot.js <ep> [outdir]  → 표지·장면1(누른 뒤)·마무리 등을 1600×820으로 찍는다
const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=require('path').join(__dirname,'..'), ep=process.argv[2], OUT=process.argv[3]||'ep', PORT=9300+Math.floor(Math.random()*500);
const MT={html:'text/html',js:'text/javascript',json:'application/json',jpg:'image/jpeg',png:'image/png',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',css:'text/css'};
(async()=>{const srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200,{'content-type':MT[f.split('.').pop()]||'application/octet-stream'});r.end(d);}});}).listen(PORT);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/googleapis|gstatic/,r=>r.abort());
 await p.goto(`http://localhost:${PORT}/pieces/p2.html?ep=${ep}&v=2`);await p.waitForTimeout(2500);
 fs.mkdirSync(OUT,{recursive:true});let i=0;const names=[];
 for(let k=0;k<16;k++){await p.screenshot({path:`${OUT}/${ep}-${String(i).padStart(2,'0')}.png`});names.push(i);i++;
  const t=await p.evaluate(()=>{const n=document.getElementById('next');return n?n.textContent.trim():'';});
  if(!t||/다 봤어/.test(t)){break;} await p.click('#next');await p.waitForTimeout(4000);}
 console.log('ep',ep,'shots',i,'errors',errs.slice(0,3));await b.close();srv.close();})();
