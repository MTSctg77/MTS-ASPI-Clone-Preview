
const days=['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
function tick(){const d=new Date();const c=document.getElementById('clock');if(c)c.textContent=days[d.getDay()]+' · '+d.toLocaleTimeString('bn-BD');
const g=document.getElementById('greeting');if(g){const h=d.getHours();g.textContent=h<12?'শুভ সকাল':h<17?'শুভ দুপুর':h<20?'শুভ সন্ধ্যা':'শুভ রাত্রি';}}
setInterval(tick,1000);tick();
const btn=document.getElementById('themeBtn');
if(localStorage.getItem('aspi-theme')==='dark')document.body.classList.add('dark');
if(btn)btn.onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('aspi-theme',document.body.classList.contains('dark')?'dark':'light');};
fetch('https://api.open-meteo.com/v1/forecast?latitude=22.15&longitude=92.03&current=temperature_2m,weather_code').then(r=>r.json()).then(d=>{
const w=document.getElementById('weather');if(w)w.textContent='চন্দনাইশের আবহাওয়া: '+d.current.temperature_2m+'°C';}).catch(()=>{const w=document.getElementById('weather');if(w)w.textContent='আবহাওয়া পাওয়া যায়নি';});
