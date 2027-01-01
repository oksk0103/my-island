(()=>{ /* 183. 소한과 대한 — tools/ep-build.py 가 pieces/src/183.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F183=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P183=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F183(S,id,x,y,w,h)},S);
const U183=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[183]={...{"day": "1월 20일", "topic": "소한과 대한", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"대한이<br>소한 집에<br>놀러 갔다고?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/183-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"곰과 여우",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "겨울 절기", "h": "이름은 대한이<br>더 추워 보인다", "b": "소한과 대한은 겨울 <em>절기</em> 이름이야. 대한은 ‘큰 추위’라는 뜻이라 더 추울 것 같지?", "steps": ["둘을 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P183(S,'art/183-s0.webp',X,Y,W,H,'m183a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"큰 곰은 대한, 작은 여우는 소한",'v28','middle');
    return ()=>U183(im,()=>show(g));}},
  {...{"k": "옛 속담", "h": "대한이 놀러 가<br>꽁꽁 언다", "b": "옛사람들은 대한이 <em>소한</em> 집에 놀러 갔다가 꽁꽁 얼었다고 했어. 소한이 더 춥다는 말이야.", "steps": ["놀러 가기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P183(S,'art/183-s1.webp',X,Y,W,H,'m183b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"소한 집에서 꽁꽁 언 대한",'v28','middle');
    return ()=>U183(im,()=>show(g));}},
  {...{"k": "까닭", "h": "갑자기 추우면<br>더 춥게 느낀다", "b": "소한 무렵엔 <em>강추위</em>가 처음 찾아와 깜짝 놀라. 보름 뒤 대한엔 익숙해져 견딜 만하대.", "steps": ["추위 느끼기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P183(S,'art/183-s2.webp',X,Y,W,H,'m183c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"추위에 익숙해진 대한 곰",'v28','middle');
    return ()=>U183(im,()=>show(g));}}],
 sum:{"lines": ["이름만 보면 대한이<br>소한보다 추워 보인다.", "속담에서는 대한이<br>소한 집에서 꽁꽁 언다.", "처음 온 강추위라<br>소한이 더 춥게 느껴진다."], "words": [["절기", "한 해를 스물넷으로<br>나눈 때"], ["소한", "1월 5일쯤 오는 절기"], ["대한", "1월 20일쯤 오는<br>마지막 절기"]]},
 end:{...{"q": "진짜로는 누가 더 추웠을까?", "a": "서울에서 30년 치를 견줘 봤더니, 소한과 대한이 열다섯 번씩 더 추워서 비겼대!", "h": "창밖 온도를<br>사흘 동안<br>적어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P183(S,'art/183-end.webp',X,Y,W,H,'m183d',.3);
   return ()=>U183(im);}}};
})();
