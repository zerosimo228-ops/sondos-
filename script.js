const PASSWORD = "332009";
const $ = id => document.getElementById(id);
let started = false, counterTimer = null;
const memories = [
 {date:"18/6/2025",title:"أول تعارف بينا 💗",text:"فاكرة اليوم ده يا سندس؟ 😂😂 اليوم اللي دخلتيلي فيه من حساب فيك علشان كنتي مكسوفة تكلميني، لدرجة إني كنت معلّق طلب الصداقة أصلاً 😂 أنا استغربت أوي لما لقيت واحدة داخلالي بتقولي: عاملة وطنط سعدية عاملة إيه؟ 😂😭 أنا افتكرت إنك حد نعرفه، لدرجة إني حكيت للعيلة كلها 😂😂 مين كان يتخيل إن بداية غريبة ومضحكة زي دي هتبقى ذكرى من أحلى ذكرياتنا؟ 🥹❤️"},
 {date:"03/8/2025",title:"أول مقابلة بينا 💗",text:"ياااه على اليوم ده 😂😂 أنا فضلت ألف كتير أنا ويوسف، وكنت عامل حجة إني رايح أشوف الدروس، وأنا أصلاً كنت جاي أشوفك 😂😭 يلاااهوي حرفيًا أنا ويوسف دخلنا الشبانات مرتين، طلعنا ودخلنا تاني، ومكناش نعرف أصلًا إن فيه مدخل من جوا 😂😂 بس بجد كنتي طالعة عسل أوي أول ما شوفتك 🥹❤️ وعارفة؟ لما خليتي عمك يوصلنا لحد أبوكليب حسيت إن فيه مشاعر من ناحيتك، حتى يوسف شك في الموضوع 😂😂💗"},
 {date:"22/8/2025",title:"يوم الاعتراف بالمشاعر ❤️",text:"فاكرة اليوم ده يا سندس؟ 🥹 كنت خايف أوي إن طريقتنا تتغير بمجرد ما أعترفلك بمشاعري، وعشان كده كنت كل شوية أحاول أخليكي تلاحظي وأديكي إشارة، لحد ما اقتنعت إن فيه مشاعر من ناحيتك ❤️ وقتها قولتلك على طول، بس لما لقيتك بتقولي ممكن يكون إعجاب، قلبي وجعني ساعتها شوية 🥲 لكن بعدها لما قولتيلي: «وأنا كمان بحبك» حسيت إن الدنيا ابتسمتلي من تاني، وإن اليوم ده بقى من الأيام اللي مستحيل أنساها 🥹💗"},
 {date:"25/8/2025",title:"بتتمني أنساااك؟ 😂❤️",text:"فاكرة أغنية: «بتمنى أنساك زي ما أنت نسيتني في يوم»؟ 😂😂 كنتي فكراني لسه بحب رحمة وحنّيتلها، وأنا وقتها كنت آسف إني خليت عقلك يِسَوّحك بالشكل ده 🥹😂 بس بجد أنا فضلت أضحك اليوم ده عليكي 😂😂 احمم، مش هقدر أنساه أبدًا! وآه، على فكرة أنا قولتلك إني هحفظ الحالة بتاعتك، والحالة لسه معايا لحد دلوقتي 😂❤️"},
 {date:"27/9/2025",title:"يوم الدبل 💍❤️",text:"فاكرة اليوم ده يا سندس؟ 🥹💗 اليوم اللي جبتيلي فيه دبلة وأخدتي دبلتي! كنت فرحان أوي بجد، ومن الصدمة مكنتش عارف أعبر عن فرحتي، وأكيد لاحظتي إني حتى مقولتش شكراً أو كنت بتلخبط في الكلام 😂🥹 بس الحقيقة إني ساعتها لما أخدتي دبلتي ولبستيني الدبلة اللي جبتيها، حسيت بشعور حلو أوي ❤️ وفضلت أفكر في اللحظة دي وإحنا بنحط الدبل في إيد بعض، كانت لحظة مميزة بالنسبالي ومش هقدر أنساها 💍✨"}
];
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});if(started){document.body.classList.add('started');document.querySelectorAll('.counter').forEach(c=>c.classList.add('show'));}}
$('showPass').addEventListener('click',()=>{const p=$('password');p.type=p.type==='password'?'text':'password';$('showPass').textContent=p.type==='password'?'إظهار الباسورد':'إخفاء الباسورد';});
$('loginBtn').addEventListener('click',()=>{if($('password').value===PASSWORD){$('loginError').textContent="";document.body.classList.add('logged-in');show('home')}else{$('loginError').textContent="الباسورد مش صحيح، جربي تاني 💗"}});
$('password').addEventListener('keydown',e=>{if(e.key==='Enter')$('loginBtn').click()});
$('startBtn').addEventListener('click',()=>{started=true;document.body.classList.add('started');show('dates');updateCounter();counterTimer=setInterval(updateCounter,1000)});
function updateCounter(){const start=new Date(2025,5,18,0,0,0);let sec=Math.max(0,Math.floor((Date.now()-start)/1000));let days=Math.floor(sec/86400);sec%=86400;let hours=Math.floor(sec/3600);sec%=3600;let mins=Math.floor(sec/60);sec%=60;const html=`<span class="counter-label">من 18/6/2025</span><span class="unit"><b>${days}</b><small>يوم</small></span><span class="unit"><b>${hours}</b><small>ساعة</small></span><span class="unit"><b>${mins}</b><small>دقيقة</small></span><span class="unit"><b>${sec}</b><small>ثانية</small></span>`;document.querySelectorAll('.counter').forEach(c=>c.innerHTML=html)}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
document.querySelectorAll('[data-star]').forEach(b=>b.addEventListener('click',()=>{const m=memories[Number(b.dataset.star)];$('modalDate').textContent=m.date;$('modalTitle').textContent=m.title;$('modalText').textContent=m.text;$('memoryModal').classList.add('open')}));
$('closeModal').addEventListener('click',()=>$('memoryModal').classList.remove('open'));
$('memoryModal').addEventListener('click',e=>{if(e.target===$('memoryModal'))$('memoryModal').classList.remove('open')});
function openGift(){if($('gift').classList.contains('opened'))return;$('gift').classList.add('opened');$('finalMessage').classList.add('show');$('openGift').textContent="اتفتحت الهدية 💗";confetti();}
$('openGift').addEventListener('click',openGift);$('gift').addEventListener('click',openGift);$('gift').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')openGift()});
$('replay').addEventListener('click',()=>{started=false;document.body.classList.remove('started','logged-in');document.querySelectorAll('.counter').forEach(c=>c.classList.remove('show'));if(counterTimer)clearInterval(counterTimer);$('gift').classList.remove('opened');$('finalMessage').classList.remove('show');$('openGift').textContent="افتحي الهدية 💝";$('password').value="";$('revealed').textContent="";show('login')});
function confetti(){const symbols=['💗','✨','⭐','♡','🌸'];for(let i=0;i<24;i++){const el=document.createElement('span');el.className='confetti';el.textContent=symbols[i%symbols.length];el.style.left=(5+Math.random()*90)+'vw';el.style.top=(45+Math.random()*35)+'vh';el.style.animationDelay=(Math.random()*.7)+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),3200)}}

// Persistent music player, live countdown, separate sound mute, and subtle haptics.
const globalCounter=document.getElementById('globalCounter');
const audio=document.getElementById('backgroundMusic');
const musicBtn=document.getElementById('musicBtn');
const muteBtn=document.getElementById('muteBtn');
const progress=document.getElementById('musicProgress');
let effectsMuted=false,ctx=null;
function updateGlobalCounter(){
 const start=new Date(2025,5,18,0,0,0);let t=Math.max(0,Math.floor((Date.now()-start)/1000));
 const d=Math.floor(t/86400);t%=86400;const h=Math.floor(t/3600);t%=3600;const m=Math.floor(t/60);t%=60;
 globalCounter.innerHTML=`<span class="counter-label">من 18/6/2025</span><span class="unit"><b>${d}</b><small>يوم</small></span><span class="unit"><b>${h}</b><small>ساعة</small></span><span class="unit"><b>${m}</b><small>دقيقة</small></span><span class="unit"><b>${t}</b><small>ثانية</small></span>`;
}
updateGlobalCounter();setInterval(updateGlobalCounter,1000);
musicBtn.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();musicBtn.textContent='Ⅱ إيقاف مؤقت';}catch(e){musicBtn.textContent='أضيفي music.mp3 أولاً';}}else{audio.pause();musicBtn.textContent='▶ تشغيل الموسيقى';}});
audio.addEventListener('play',()=>musicBtn.textContent='Ⅱ إيقاف مؤقت');
audio.addEventListener('pause',()=>musicBtn.textContent='▶ تشغيل الموسيقى');
audio.addEventListener('timeupdate',()=>{if(audio.duration)progress.style.width=(audio.currentTime/audio.duration*100)+'%';});
muteBtn.addEventListener('click',()=>{effectsMuted=!effectsMuted;muteBtn.textContent=effectsMuted?'♪ تشغيل الأصوات':'♪ كتم الأصوات';muteBtn.setAttribute('aria-pressed',String(effectsMuted));});
function tone(kind){if(effectsMuted)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=ctx||new AC();const o=ctx.createOscillator(),g=ctx.createGain(),n=ctx.currentTime;o.type='sine';o.frequency.setValueAtTime(kind==='gift'?880:kind==='memory'?660:520,n);o.frequency.exponentialRampToValueAtTime(kind==='gift'?1320:kind==='memory'?880:620,n+.11);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.04,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+.18);o.connect(g);g.connect(ctx.destination);o.start(n);o.stop(n+.19);}catch(e){}}
document.addEventListener('click',e=>{if(e.target.closest('#musicBtn,#muteBtn'))return;if(e.target.closest('[data-star]'))tone('memory');else if(e.target.closest('#openGift,.gift'))tone('gift');else if(e.target.closest('button'))tone('click');if(navigator.vibrate&&e.target.closest('button,.gift'))navigator.vibrate(12);});


// Subtle floating hearts across the journey.
(function romanticAtmosphere(){
 const colors=['#ff9fc8','#ffd1e5','#e4c4ff','#ffe0a8'];
 function makeHeart(){
   if(document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const heart=document.createElement('span');
   heart.className='floating-heart';
   heart.textContent=['♡','♥','ღ'][Math.floor(Math.random()*3)];
   heart.style.setProperty('--left',(4+Math.random()*92)+'vw');
   heart.style.setProperty('--heart-color',colors[Math.floor(Math.random()*colors.length)]);
   heart.style.setProperty('--heart-size',(12+Math.random()*17)+'px');
   heart.style.setProperty('--heart-duration',(9+Math.random()*7)+'s');
   heart.style.setProperty('--heart-drift',(-35+Math.random()*70)+'px');
   document.body.appendChild(heart);
   setTimeout(()=>heart.remove(),17000);
 }
 setInterval(makeHeart,1150);
})();

// Soft fade between screens, preserving the existing page navigation logic.
const originalShowScreen = show;
show = function(id){
 const current=document.querySelector('.screen.active');
 if(!current || current.id===id){originalShowScreen(id);return;}
 current.style.transition='opacity .28s ease, filter .28s ease, transform .28s ease';
 current.style.opacity='0';
 current.style.filter='blur(4px)';
 current.style.transform='translateY(-8px) scale(.995)';
 setTimeout(()=>{
   current.style.opacity='';
   current.style.filter='';
   current.style.transform='';
   originalShowScreen(id);
 },230);
};
