const dialog=document.querySelector('#lightbox'),large=dialog.querySelector('img');document.querySelectorAll('.image-open').forEach(button=>button.addEventListener('click',()=>{large.src=button.dataset.src;large.alt=button.querySelector('img').alt;dialog.showModal()}));dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const brief=document.querySelector('#brief'),result=document.querySelector('#result'),output=document.querySelector('#output'),status=document.querySelector('#status');brief.addEventListener('submit',e=>{e.preventDefault();const v=new FormData(brief);output.value='展場互動行銷｜合作需求單\n企業／品牌：'+v.get('company')+'\n產業類別：'+(v.get('industry')||'尚未填寫')+'\n展覽名稱：'+(v.get('event')||'尚未確定')+'\n預計展期：'+(v.get('date')||'尚未確定')+'\n體驗範圍：'+v.get('scope')+'\n希望傳達的資訊：\n'+v.get('goal')+'\n\n可提供攤位照片或設計圖、品牌及產品素材。';result.hidden=false;status.textContent='需求單已產生，尚未傳送。';output.focus()});
document.querySelector('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(output.value);status.textContent='已複製需求單。'}catch{output.select();status.textContent='請使用裝置的複製功能複製已選取文字。'}};document.querySelector('#download').onclick=()=>{const url=URL.createObjectURL(new Blob([output.value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='展場互動行銷_合作需求單.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='已準備下載需求單。'};
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],task=$('#task'),game=$('#game'),pins=all('.pin'),done=new Set()
const labels=['農產品展','科技展','資訊展','文創展']
const intro=[
['追查這箱橘子的產地','果園送來一箱橘子，出貨單卻被雨淋濕了。翻開箱標，對照產地表，輸入三碼批號。'],
['啟動分揀機','輸送帶上的果實需要分裝。從底座往外，依序接上能轉動、延伸、抓取的零件。'],
['找回昨天的報表','今天的檔案蓋掉了昨天的銷售報表。請在模擬的雲端系統中還原昨天 17:00 的版本。'],
['幫角色找回包裝','觀察下方角色的胸章，找出印有相同標誌的包裝。']]
let level
function show(html){game.innerHTML=html;task.scrollTop=0;if(!task.open)task.showModal();task.scrollTop=0}
function action(name,fn,parent=game){let b=document.createElement('button');b.textContent=name;b.onclick=fn;parent.append(b);return b}
function feedback(t){const note=$('.feedback');note.textContent=t;if(t)requestAnimationFrame(()=>{if(note.isConnected&&note.getBoundingClientRect().bottom>task.getBoundingClientRect().bottom)task.scrollTop=task.scrollHeight})}
function finish(t){done.add(level);pins[level].classList.add('done');pins[level].querySelector('b').textContent='✓';$('#progress').textContent='0'+done.size+' / 04';show('<div class="win">✓</div><h2 id="mission">'+(done.size===4?'四個展區，全部完成！':'任務完成')+'</h2><p>'+t+'</p>');if(done.size<4)action('探索下一攤',()=>start([0,1,2,3].find(n=>!done.has(n))));else action('重新挑戰',()=>{done.clear();pins.forEach(p=>{p.classList.remove('done');p.querySelector('b').textContent='+'});$('#progress').textContent='00 / 04';start(0)});action('看真實案例',()=>{task.close();location.hash='case'})}
function start(i){
level=i;show('<div class="kicker">模擬任務 ／ '+labels[i]+'</div><h2 id="mission">'+intro[i][0]+'</h2><p>'+intro[i][1]+'</p><div class="board"></div><div class="feedback" role="status"></div>')
const board=$('.board'),btn=(s,f)=>action(s,f,board)
if(i===0){
board.innerHTML='<b>鮮果直送　／　柑橘禮盒</b>'
let back=false;const flip=btn('翻看背標',()=>{back=!back;board.querySelector('b').textContent=back?'溯源標籤　｜　產地代碼 PN':'鮮果直送　／　柑橘禮盒';flip.textContent=back?'回到正面':'翻看背標';board.classList.remove('flip');void board.offsetWidth;board.classList.add('flip')})
board.insertAdjacentHTML('afterend','<p>產地表<br>TN　台南　／　357<br>PN　屏東　／　826<br>CY　嘉義　／　614</p><input aria-label="三碼批號" placeholder="三碼批號" maxlength="3" inputmode="numeric">')
const check=action('核對批號',()=>$('#game input').value.normalize('NFKC').trim()==='826'?finish('你從背標找到了屏東的批號。農產品的產地和溯源資訊，就能這樣成為解謎線索。'):feedback('先翻看背標，再找出相同代碼右邊的數字。'))
$('#game input').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)check.click()}
}else if(i===1){
board.innerHTML='<b>底座</b>';let n=0
;['夾爪','旋轉台','伸縮臂'].forEach((s,j)=>{const b=btn(s,()=>{if(j!==[1,2,0][n])return feedback(['先找負責轉向的零件。','現在需要伸長手臂。'][n]);b.disabled=true;board.querySelector('b').insertAdjacentHTML('beforeend','<span class="step flip">'+s+'</span>');n++;feedback(n===3?'組裝完成，可以試運轉了。':'已接上'+s);if(n===3)action('啟動分揀機',()=>finish('旋轉台轉向、伸縮臂定位、夾爪抓取。參觀者在組裝中認識了三個零件的分工。'))})})
}else if(i===2){
function files(){board.innerHTML='<b>銷售報表　／　今日 09:00</b>';btn('分享檔案',()=>feedback('分享只會寄出目前版本。'));btn('版本紀錄',()=>{feedback('');board.innerHTML='<b>選擇要還原的版本</b>';['今日 09:00','昨日 17:00','昨日 12:00'].forEach((t,j)=>btn(t,()=>{if(j!==1)return feedback('核對一下日期與時間。');board.innerHTML='<b>昨日 17:00　／　銷售報表</b>';feedback('');btn('還原此版本',()=>finish('你已找回報表。把常見的工作困擾做成任務，讓顧客親手走過軟體的操作流程。'));btn('取消',files)}))});btn('重新命名',()=>feedback('更改名稱無法找回舊資料。'))}files()
}else{
board.innerHTML='<div class="toy" role="img" aria-label="角色胸章"></div>'
;['圓環','雙峰','方格'].forEach((t,j)=>{let b=btn(t,()=>j===1?finish('你認出了角色和包裝上的雙峰標誌。玩家透過比對，認識角色與品牌的關聯。'):feedback('再看一次公仔胸前的輪廓。'));b.insertAdjacentHTML('afterbegin','<i class="shape s'+j+'"></i>')})
}}
task.querySelector('.close').onclick=()=>task.close()
task.onclick=e=>{if(e.target===task&&e.clientX<task.getBoundingClientRect().left||e.target===task&&e.clientX>task.getBoundingClientRect().right)task.close()}
pins.forEach((p,i)=>p.onclick=()=>start(i))
const motion=matchMedia('(prefers-reduced-motion:reduce)')
const booths=all('.booth-tabs button'),pairs=all('.case-pair')
booths.forEach((btn,i)=>btn.onclick=()=>{booths.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));pairs.forEach((p,j)=>p.hidden=i!==j)})
booths[0].click()
pairs.forEach((p,i)=>{
let pic=p.querySelector('img')
const ask=i?'哪台螢幕會輪播遊戲曲目？':'兩款桌遊擺在哪裡？'
let find=action('試找現場線索',()=>{
show('<span class="kicker">現場觀察 ／ '+booths[i].textContent+'</span><h2 id="mission">'+ask+'</h2><p>在照片上點選你認為正確的位置。</p><div class="board photo"><button aria-label="選取線索所在位置"><img src="'+pic.getAttribute('src')+'" alt="'+pic.alt+'" draggable="false"></button></div><p role="status" class="feedback"></p>')
const target=$('.photo button'),area=i?[7,27,68,55]:[9,53,32,67]
function reveal(){target.style.setProperty('--area',area[1]+'% '+(100-area[2])+'% '+(100-area[3])+'% '+area[0]+'%');target.classList.add('reveal');feedback(i?'看這台螢幕。選歌任務讓玩家停下來觀看 WotaBeats 的實際展示。':'桌面左側的兩個盒子。玩家要對照作品名稱與封面，才能補完研究報告。');hint.hidden=true;action('對照手機題目',()=>{task.close();p.querySelectorAll('.image-open')[i?2:1].click()})}
target.onclick=e=>{if(target.classList.contains('reveal'))return;if(e.detail===0)return reveal();let r=target.getBoundingClientRect(),x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height;if(x>=area[0]&&x<=area[2]&&y>=area[1]&&y<=area[3])reveal();else feedback(i?'看看角色後方的螢幕。':'看看桌子左側的商品架。')}
const hint=action('直接看線索',reveal)
},p.querySelector('.pair-heading>div'));find.className='find'
})
all('#goals button').forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{const active=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',!active);const g=$('#goal'),lines=g.value.split('\n').filter(v=>v&&v!==b.textContent);if(!active)lines.push(b.textContent);g.value=lines.join('\n');result.hidden=true}})
brief.addEventListener('input',()=>result.hidden=true)
if(!motion.matches&&'IntersectionObserver' in window){let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:600});io.unobserve(e.target)}}),{threshold:.12});all('.journey,.case-intro,.process-grid,.contact-grid').forEach(el=>io.observe(el))}
const steps=all('.steps details')
steps.forEach(step=>step.ontoggle=()=>{if(step.open)steps.forEach(s=>{if(s!==step)s.open=false})})
const hunt=$('#hunt'),scenes=all('.scene'),quest=$('#quest'),options=$('#options'),response=$('#response'),hint=$('#hint')
const missions=[
 {prompt:'延畢醬的報告糊掉了！點出照片裡的兩盒桌遊。',tip:'找找延畢牲桌面上的小木架。',box:[.055,.51,.36,.70],ask:'哪一盒的封面上有三位獵人？',choices:['審判天使有選擇障礙','聖物獵影'],answer:1,miss:'看看紅色盒子上的三張臉。',win:'找到了《聖物獵影》！報告補好了，該去找 Aria 了。'},
 {prompt:'Aria 要上台了！點出背板上的 WotaBeats 標誌。',tip:'在璐光背板上方找一組斜體英文字。',box:[.29,0,.60,.16],ask:'照著標誌從左到右，應援棒要亮哪兩色？',choices:['藍綠＋粉紅','粉紅＋黃','紫＋藍綠'],answer:0,miss:'看字母 W 和最後一個 s 的顏色。',win:'應援成功！你從桌遊封面找回了作品名，也從標誌認出了 WotaBeats 的主題色。'}
]
let stage=0,closeup=false,solved=false
function positionHunt(){hunt.scrollIntoView({block:'center',behavior:motion.matches||matchMedia('(max-width:760px)').matches?'instant':'smooth'})}
function round(n){
 stage=n;closeup=solved=false
 $('#stand').textContent=n?'璐光遊戲工作室':'延畢牲遊戲研究所'
 scenes.forEach((s,i)=>s.classList.toggle('current',i===n))
 scenes.forEach((s,i)=>{s.classList.remove('near','suggest');s.classList.toggle('passed',i<n)})
 $('#count').textContent='0'+n+' / 02'
 quest.textContent=missions[n].prompt;options.replaceChildren();response.textContent='';hint.hidden=false
}
function option(label,fn){return action(label,fn,options)}
function inspect(){
 const m=missions[stage],scene=scenes[stage]
 scene.classList.remove('suggest');scene.classList.add('near')
 closeup=true;hint.hidden=true;quest.textContent=m.ask;response.textContent=''
 options.replaceChildren()
 m.choices.forEach((t,j)=>option(t,()=>{
 if(j!==m.answer){response.textContent=m.miss;return}
 solved=true;scene.classList.add('passed');response.textContent='';quest.textContent=m.win
 $('#count').textContent='0'+(stage+1)+' / 02'
 options.replaceChildren()
 if(!stage)option('前往第二攤 →',()=>round(1))
 else {option('查看完整案例',e=>{e.stopPropagation();location.hash='case'});option('再玩一次',()=>round(0))}
 }))
 option('看全景',()=>round(stage))
}
scenes.forEach((s,i)=>s.onclick=e=>{
 if(solved)return
 if(closeup){round(stage);return}
 const m=missions[stage],r=s.querySelector('img').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,[l,t,right,b]=m.box
 if(i===stage&&(!e.detail||(x>=l&&x<=right&&y>=t&&y<=b)))inspect()
 else response.textContent=m.tip
})
hint.onclick=()=>{scenes[stage].classList.add('suggest');response.textContent=missions[stage].tip}
$('#play').onclick=()=>{hunt.focus({preventScroll:true});if(!closeup)response.textContent='直接點照片找線索，需要幫忙時可以按提示。';positionHunt()}
round(0)
hunt.addEventListener('click',()=>{
 const frame=hunt.getBoundingClientRect()
 if(frame.top<$('.nav').getBoundingClientRect().bottom||frame.bottom>window.innerHeight)positionHunt()
})

const menu=$('#menu')
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open))
 $('#links').classList.toggle('expanded',open)
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}})
