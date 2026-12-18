(()=>{ /* 93. 동지 팥죽 — tools/ep-build.py 가 pieces/src/93.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F93=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P93=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F93(S,id,x,y,w,h)},S);
const U93=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[93]={...{"day": "12월 22일", "topic": "동지 팥죽", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"동지에는<br>왜 팥죽을<br>먹을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/93-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"동지 팥죽",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "동지", "h": "동지는 밤이<br>가장 긴 날이다", "b": "<em>동지</em>는 한 해 가운데 밤이 가장 길고 낮이 가장 짧은 날이야. 해마다 12월 22일쯤 찾아와.", "steps": ["긴 밤 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P93(S,'art/93-s0.webp',X,Y,W,H,'m93a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"해가 일찍 진 동짓날 밤",'v28','middle');
    return ()=>U93(im,()=>show(g));}},
  {...{"k": "팥죽", "h": "붉은 팥으로<br>죽을 쑨다", "b": "동짓날엔 붉은 팥을 삶아 팥죽을 쒀. 찹쌀을 동글게 빚은 <em>새알심</em>도 퐁당퐁당 넣지.", "steps": ["죽 쑤기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P93(S,'art/93-s1.webp',X,Y,W,H,'m93b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"가마솥에서 끓는 팥죽과 새알심",'v28','middle');
    return ()=>U93(im,()=>show(g));}},
  {...{"k": "붉은빛", "h": "붉은빛이 나쁜<br>기운을 쫓는다", "b": "옛사람들은 팥의 <em>붉은빛</em>이 나쁜 기운을 쫓는다고 믿었어. 그래서 팥죽을 먹고 집 곳곳에도 놓아두었대.", "steps": ["놓아 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P93(S,'art/93-s2.webp',X,Y,W,H,'m93c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"장독대와 대문 앞에 놓은 팥죽",'v28','middle');
    return ()=>U93(im,()=>show(g));}}],
 sum:{"lines": ["동지는 한 해 가운데<br>밤이 가장 긴 날이다.", "붉은 팥으로 죽을 쑤고<br>새알심을 넣는다.", "팥의 붉은빛이 나쁜<br>기운을 쫓는다고 믿었다."], "words": [["동지", "한 해 가운데 밤이 가장 긴 날"], ["새알심", "찹쌀을 동글게 빚어<br>팥죽에 넣는 것"], ["작은설", "동지를 달리 부르는 이름"]]},
 end:{...{"q": "동지가 지나면 낮은 어떻게 될까?", "a": "다음 날부터 낮이 조금씩 길어져. 동지를 작은설이라고도 불렀어.", "h": "오늘 해가<br>언제 지는지<br>창밖을 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P93(S,'art/93-end.webp',X,Y,W,H,'m93d',.3);
   return ()=>U93(im);}}};
})();
