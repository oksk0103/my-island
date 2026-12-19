(()=>{ /* 111. 정월 연날리기 — tools/ep-build.py 가 pieces/src/111.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F111=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P111=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F111(S,id,x,y,w,h)},S);
const U111=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[111]={...{"day": "1월 8일", "topic": "정월 연날리기", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"연은 왜<br>겨울에<br>날렸을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/111-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"하늘의 방패연",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "설날", "h": "연은 설부터<br>대보름까지 난다", "b": "연은 설날부터 <em>대보름</em>까지 가장 많이 날렸어. 설 전 겨울부터 띄우는 아이도 있었지.", "steps": ["하늘 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P111(S,'art/111-s0.webp',X,Y,W,H,'m111a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"눈 덮인 마을 위의 연들",'v28','middle');
    return ()=>U111(im,()=>show(g));}},
  {...{"k": "방구멍", "h": "방패연 가운데엔<br>구멍이 있다", "b": "<em>방패연</em>은 네모난 우리 연이야. 가운데 <em>방구멍</em>으로 센 바람이 빠져 연이 잘 안 상해.", "steps": ["구멍 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P111(S,'art/111-s1.webp',X,Y,W,H,'m111b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"방구멍으로 빠지는 겨울바람",'v28','middle');
    return ()=>U111(im,()=>show(g));}},
  {...{"k": "액막이", "h": "새해 나쁜 일을<br>연에 실어 보낸다", "b": "대보름엔 연줄을 끊어 연을 멀리 보냈어. 나쁜 일을 쫓는 <em>액막이</em>라고 믿었대.", "steps": ["날려 보내기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P111(S,'art/111-s2.webp',X,Y,W,H,'m111c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"보름달을 향해 떠나는 연",'v28','middle');
    return ()=>U111(im,()=>show(g));}}],
 sum:{"lines": ["연은 설날부터<br>대보름까지 날렸다.", "방패연은 방구멍으로<br>센 바람을 빼낸다.", "대보름에 나쁜 일을<br>연에 실어 보냈다."], "words": [["대보름", "음력 1월 15일,<br>새해 첫 보름달"], ["방구멍", "방패연 가운데의<br>둥근 구멍"], ["액막이", "나쁜 일을 미리<br>막으려는 풍습"]]},
 end:{...{"q": "연줄은 무엇에 감았을까?", "a": "얼레라는 나무 틀에 감았어. 얼레로 줄을 감고 풀면서 연을 움직였지.", "h": "창밖 나뭇잎으로<br>바람 세기를<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P111(S,'art/111-end.webp',X,Y,W,H,'m111d',.3);
   return ()=>U111(im);}}};
})();
