// 묶음 하나가 사건 한 권. 묶음(set)의 낱말마다 이야기 한두 문장과 다른 보기 셋. 사건을 더하려면 여기에 덧붙인다
(()=>{const L=[
['v6812','A lighthouse stands on a high {} above the sea.','accident grain version'],
['v6817','Every night its light sends a {} to the ships.','cliff grain chimney'],
['v6807','Many ships cross the {} to reach the town.','chimney version court'],
['v6810','The best {} of the lamp is a big glass ball.','haste current accident'],
['v6804','It is very heavy. You must {} it with both hands.','starve mystify share'],
['v6806','One night the light went out! Nora ran up the stairs in {}.','grain chimney cliff'],
['v6805','“This lamp should {} the glass ball, but it is empty!” she said.','starve mystify share'],
['v6813','“This was no {},” said Nora. “Someone took it.”','grain cliff gulf'],
['v6803','“It will {} everyone. Who needs a glass ball?” said Ben, the keeper.','contain grasp starve'],
['v6815','No boat could leave that night. The {} was too strong.','grain chimney version'],
['v6819','So the thief was still in town. Nora asked three people for their {} of the story.','grain cliff current'],
['v6809','First came Kim. She plays the violin, a small {} with four strings.','chimney cliff cube'],
['v6808','“I was at my music {} with ten friends,” said Kim.','grain signal accident'],
['v6816','Next came Max, the baker. He turns {} into bread.','signal court haste'],
['v6801','“The birds {} in winter, so I feed them,” said Max.','contain grasp mystify'],
['v6802','“I {} my bread with them. I was baking by the fire all night.”','starve contain mystify'],
['v6818','Last came Ray, a judge. “I was at the {} until ten,” he said.','chimney cube gulf'],
['v6814','“Then I had a cold drink with one ice {}. My cook made it,” said Ray.','cliff signal court'],
['v6811','Nora looked at the roofs. When a fire burns, smoke comes out of the {}.','signal version club']];
const K='#17181C',R='#EB4D34',Y='#F4C63D';
L.forEach(([i,t,z])=>{WORDS[i].z=z});
const house=(x,w,h,t,smoke)=>`<path d="M${x} 372V${372-h}H${x+w}V372Z" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M${x-8} ${372-h}L${x+w/2} ${372-h-52}L${x+w+8} ${372-h}Z" fill="${K}"/><path d="M${x+w-40} ${372-h-22}V${372-h-82}H${x+w-16}V${372-h-10}Z" fill="${K}"/>${smoke?`<path d="M${x+w-28} ${372-h-96}c-16-16 14-26 0-44s12-26 0-42" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:''}<text x="${x+w/2}" y="${372-h+44}" text-anchor="middle" font-family="AN,Arial Narrow,sans-serif" font-weight="700" font-size="26" fill="${K}">${t}</text><path d="M${x+w/2-17} 372V312H${x+w/2+17}V372Z" fill="${K}"/>`;
CASES.unshift({id:'b1',set:'s68',t:'The Dark Lighthouse',h:'The light is out. The ships cannot see.',s:L.map(([i,t])=>t.replace('{}','{'+i+'}')),
 q:'Whose story is not true?',f:'The town on that night. Look at the roofs.',v:'0 40 548 348',
 g:house(36,138,140,'Music',1)+house(206,138,140,'Bakery',0)+house(376,138,140,'Judge',1)+`<path d="M14 372H534" stroke="${K}" stroke-width="6"/>`,
 o:[{n:'Kim, the violin player',l:'I was at my music club with ten friends.',y:'음악실 굴뚝에서는 연기가 나. 말과 증거가 맞아.'},{n:'Max, the baker',l:'I was baking by the fire all night.',ok:1},{n:'Ray, the judge',l:'I came home and my cook made me a drink.',y:'판사 집 굴뚝에서는 연기가 나. 말과 증거가 맞아.'}],
 e:'There was no fire in the bakery! Max had taken the ball to clean it for Ben’s birthday. “Next time, ask first!” said Ben.'});
ART.b1={c:'#8CCFC4',i:K,a:'#0B5A52',d:R,
 art:`<path d="M-60-150H100L150 330H-110Z" fill="#fff"/><path d="M-73-30H113L124 74H-84ZM-95 178H135L146 282H-106Z" fill="${R}"/><path d="M-90-170H130V-142H-90Z" fill="${K}"/><path d="M-48-280H88V-170H-48Z" fill="${K}"/><path d="M-70-280L20-372L110-280Z" fill="${R}"/><path d="M-6 330V250a26 26 0 0 1 52 0V330Z" fill="${K}"/><path d="M-330 420C-300 340-200 318-110 322H150C250 318 320 360 360 420Z" fill="${K}"/>`,
 s:`<path d="M46 44H74L84 116H36Z" fill="${R}"/><path d="M44 24H76V44H44Z" fill="${K}"/><path d="M38 24L60 6L82 24Z" fill="${R}"/><path d="M10 112H110V122H10z" fill="${K}"/>`};
})();
