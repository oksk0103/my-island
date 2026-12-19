(()=>{ /* 64. 비눗방울 — tools/ep-build.py 가 pieces/src/64.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F64=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P64=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F64(S,id,x,y,w,h)},S);
const U64=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[64]={...{"day": "12월 22일", "topic": "비눗방울", "cat": "물의 힘", "field": "과학", "frame": "v2"},
 cover:{h:"비눗방울은<br>왜 늘<br>동그랄까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/64-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"비눗방울",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "얇은 막", "h": "비눗방울은<br>얇은 물 막이다", "b": "비눗방울은 비눗물로 된 아주아주 얇은 <em>막</em>이야. 공기가 그 막 안에 들어 있어.", "steps": ["속 들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P64(S,'art/64-s0.webp',X,Y,W,H,'m64a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"얇은 막 속에 든 공기",'v28','middle');
    return ()=>U64(im,()=>show(g));}},
  {...{"k": "당기는 힘", "h": "막은 늘<br>오므라들려 한다", "b": "막은 부푼 풍선처럼 팽팽하게 당겨져 있어. <em>표면장력</em>이라는 이 힘이 겉을 작게 줄이려 해.", "steps": ["불어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P64(S,'art/64-s1.webp',X,Y,W,H,'m64b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"길게 늘어났다 동그래진 방울",'v28','middle');
    return ()=>U64(im,()=>show(g));}},
  {...{"k": "공 모양", "h": "겉이 가장 작은<br>모양이 공이다", "b": "같은 공기를 쌀 때 겉이 가장 작은 모양이 <em>공</em>이야. 그래서 비눗방울은 늘 동그래.", "steps": ["띄워 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P64(S,'art/64-s2.webp',X,Y,W,H,'m64c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"크기는 달라도 모두 동그란 방울",'v28','middle');
    return ()=>U64(im,()=>show(g));}}],
 sum:{"lines": ["비눗방울은 공기를 싼<br>얇은 비눗물 막이다.", "막은 겉을 줄이려고<br>늘 오므라든다.", "겉이 가장 작은 모양이<br>공이라서 동그랗다."], "words": [["막", "겉을 얇게 싸고 있는 것"], ["표면장력", "물의 겉이 작게 줄어들려는 힘"], ["공 모양", "어디서 봐도 동그란 모양"]]},
 end:{...{"q": "네모난 틀로 불면 네모가 될까?", "a": "아니, 틀이 어떤 모양이어도 날아가면 동그래져. 막이 겉을 가장 작게 줄이거든.", "h": "비눗방울을 불어<br>어떤 모양인지<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P64(S,'art/64-end.webp',X,Y,W,H,'m64d',.3);
   return ()=>U64(im);}}};
})();
