(()=>{ /* 83. 바닷가 모래 — tools/ep-build.py 가 pieces/src/83.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F83=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P83=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F83(S,id,x,y,w,h)},S);
const U83=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[83]={...{"day": "1월 10일", "topic": "바닷가 모래", "cat": "땅", "field": "과학", "frame": "v2"},
 cover:{h:"바닷가 모래는<br>어디서<br>왔을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/83-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"모래 더미",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "바위", "h": "바위가 조금씩<br>부서져 작아진다", "b": "비, 얼음, 바람, 더위와 추위가 바위를 쪼개. 수천 년 동안 <em>조약돌</em>이 되고 모래알이 돼.", "steps": ["바위 쪼개기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P83(S,'art/83-s0.webp',X,Y,W,H,'m83a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"얼음과 뿌리에 갈라진 바위",'v28','middle');
    return ()=>U83(im,()=>show(g));}},
  {...{"k": "강물", "h": "강물이 돌을<br>바다로 나른다", "b": "작은 돌은 강을 따라 바다까지 굴러가. 가는 길에 서로 부딪혀 점점 더 <em>잘게</em> 부서져.", "steps": ["강 따라가기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P83(S,'art/83-s1.webp',X,Y,W,H,'m83b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"강바닥을 구르는 조약돌",'v28','middle');
    return ()=>U83(im,()=>show(g));}},
  {...{"k": "조개껍데기", "h": "조개껍데기도<br>모래가 된다", "b": "파도가 조개껍데기와 산호를 잘게 부숴. 바닷가 모래엔 이런 <em>껍데기</em> 조각도 섞여 있어.", "steps": ["파도 치기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P83(S,'art/83-s2.webp',X,Y,W,H,'m83c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"파도에 부서지는 조개껍데기",'v28','middle');
    return ()=>U83(im,()=>show(g));}}],
 sum:{"lines": ["바위가 오랫동안<br>부서져 모래알이 된다.", "강물이 돌을 나르며<br>더 잘게 부순다.", "조개껍데기도 부서져<br>모래가 된다."], "words": [["모래알", "아주 작게 부서진<br>돌 조각"], ["석영", "잘 안 부서지는<br>단단한 돌 알갱이"], ["산호", "단단한 뼈대를<br>만드는 바다 동물"]]},
 end:{...{"q": "검은 모래는 어디서 왔을까?", "a": "주로 화산의 용암이 굳은 검은 돌이 부서져 생겼어. 그래서 모래가 까만 거야.", "h": "놀이터 모래를<br>검은 종이에 놓고<br>돋보기로 봐 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P83(S,'art/83-end.webp',X,Y,W,H,'m83d',.3);
   return ()=>U83(im);}}};
})();
