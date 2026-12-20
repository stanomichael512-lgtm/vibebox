import http from 'http';
let shared=[{t:'ajawa',v:'https://files.catbox.moe/ttqda6.mp4'}];
const page=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>VibeBox</title><link rel=manifest href=/manifest.json><meta name=theme-color content=#e50914>
<style>
*{box-sizing:border-box}body{margin:0;background:#0b0b10;color:#fff;font-family:Arial}
header{position:sticky;top:0;background:#111;padding:12px;display:flex;gap:8px;align-items:center;z-index:2}
.logo{font-size:22px;font-weight:bold}.logo span{color:#e50914}
input{flex:1;padding:11px;border-radius:20px;border:0;background:#222;color:#fff;min-width:0}
.hero{padding:22px;background:linear-gradient(135deg,#e50914,#300)}.hero h1{margin:0;font-size:34px}
.cats{display:flex;gap:8px;padding:12px;overflow:auto}.cats button{width:auto;margin:0;padding:9px 15px;border-radius:20px;background:#222;white-space:nowrap}
.cats button.on{background:#e50914}h2{padding:0 14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:14px}
.row{display:flex;gap:12px;padding:0 14px 14px;overflow:auto}.row .card{min-width:110px}
.num{font-size:64px;font-weight:900;color:#000;-webkit-text-stroke:2px #e50914;line-height:1}
.card{background:#181820;border-radius:12px;overflow:hidden;position:relative}.card img{width:100%;height:150px;object-fit:cover}
.card div{padding:8px;font-size:14px}.rate{color:#ffc107}.heart{position:absolute;top:6px;right:6px;background:rgba(0,0,0,.6);border-radius:50%;padding:5px 8px;z-index:1}
.tag{position:absolute;top:6px;left:6px;background:#00c853;color:#000;font-weight:bold;border-radius:6px;padding:3px 7px;font-size:12px;z-index:1}
#box{display:none;position:fixed;inset:0;background:rgba(0,0,0,.96);padding:18px;z-index:5;overflow:auto}
iframe,video{width:100%;height:260px;border:0;border-radius:12px;background:#000}
button,a.btn{display:block;text-align:center;background:#e50914;color:#fff;border:0;padding:13px;border-radius:10px;margin:10px 0;font-weight:bold;width:100%;text-decoration:none}
.close{background:#333}.wa{background:#25D366;color:#000}.gold{background:linear-gradient(90deg,#ffc107,#ff9800);color:#000}.purple{background:#7c4dff}
.ep{background:#222;text-align:left}.stars{font-size:34px;letter-spacing:6px}
textarea{width:100%;padding:12px;border-radius:10px;border:0;background:#222;color:#fff}
.btns{padding:0 14px}.btns button{margin:8px 0}#install{display:none;background:#333}#loginBtn{background:#222}#shareBtn{background:#25D366;color:#000}
</style></head><body>
<header><div class=logo>Vibe<span>Box</span></div><input id=q placeholder="Search Avengers..." oninput=search()></header>
<div class=hero><h1>Movies & Series</h1><p id=welcome>Search any movie in the world</p></div>
<div class=btns>
<button id=install>📲 Install VibeBox App</button>
<button id=shareBtn onclick=shareApp()>💬 Share VibeBox to Friends</button>
<button class=purple id=upBtn onclick=fileInput.click()>📤 Upload My Movie (Cloud)</button>
<input type=file id=fileInput accept="video/*" style=display:none onchange=uploadMovie(this)>
<button style=background:#00838f onclick=addByLink()>🔗 Add Movie by Link</button>
<button class=gold onclick=premium()>👑 VibeBox Premium - KSh 199/month</button>
<button style=background:#333 onclick=notifyMe()>🔔 Turn On New Movie Alerts</button>
<button id=loginBtn onclick=login()>👤 Login</button>
<button style=background:#000;border:1px solid #ffc107;color:#ffc107 onclick=admin()>👑 Admin Panel</button>
</div>
<div id=uploadBox></div><div id=freeBox></div><div id=continueBox></div><div id=topBox></div>
<div class=cats id=cats></div>
<h2 id=title>🔥 Trending</h2><div class=grid id=grid><p style=padding:14px>⏳ Loading...</p></div><div id=box></div>
<script>
var cat="All",user=localStorage.getItem("user")||"",list=JSON.parse(localStorage.getItem("list")||"[]"),cont=JSON.parse(localStorage.getItem("cont")||"[]"),ratings=JSON.parse(localStorage.getItem("ratings")||"{}"),comments=JSON.parse(localStorage.getItem("comments")||"{}"),custom=JSON.parse(localStorage.getItem("customFree")||"[]"),cloud=JSON.parse(localStorage.getItem("cloud")||"[]"),sharedList=[],results=[],trending=[],uploads=[],timer,cur=null,isAdmin=localStorage.getItem("admin")=="1";
function F(t,y,r,id){return{t:t,y:y,r:r,img:"https://archive.org/services/img/"+id,embed:"https://archive.org/embed/"+id,desc:"Gusa play ▶ Full movie, free."}}
var FREE=[F("Sintel",2010,8.4,"Sintel"),F("Big Buck Bunny",2008,8.1,"BigBuckBunny_124"),F("Elephants Dream",2006,7.5,"ElephantsDream"),F("Night of the Living Dead",1968,7.9,"night_of_the_living_dead"),F("Charade",1963,7.9,"Charade_1963"),F("His Girl Friday",1940,7.8,"his_girl_friday"),F("Plan 9 from Outer Space",1959,4.0,"Plan_9_from_Outer_Space_1959"),F("Nosferatu",1922,7.9,"Nosferatu_most_complete_version_93_mins."),F("The Phantom of the Opera",1925,7.5,"the_phantom_of_the_opera"),F("Steamboat Willie",1928,7.8,"Steamboat_Willie"),F("A Trip to the Moon",1902,8.2,"a-trip-to-the-moon"),F("The General",1926,8.1,"TheGeneral1926"),F("Metropolis",1927,8.3,"Metropolis_1927"),F("The Kid",1921,8.2,"TheKid_1921"),F("Sherlock Jr.",1924,8.2,"SherlockJr"),F("Carnival of Souls",1962,7.0,"CarnivalOfSouls"),F("House on Haunted Hill",1959,6.8,"House_On_Haunted_Hill"),F("The Little Shop of Horrors",1960,6.3,"TheLittleShopOfHorrors")].concat(custom);
async function syncShared(){
try{for(var i=0;i<cloud.length;i++){await fetch("/api/shared",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(cloud[i])})}
var r=await fetch("/api/shared");sharedList=await r.json()}catch(e){}
loadUploads()}
function admin(){if(!isAdmin){var p=prompt("👑 Admin password:");if(p!="2540")return alert("Wrong");isAdmin=true;localStorage.setItem("admin","1")}
var a=prompt("👑 ADMIN\\n1=Add Free Movie\\n2=Add by Link\\n3=Clear Uploads\\n4=Logout");
if(a=="1"){var t=prompt("Title:");var id=prompt("Archive ID:");if(t&&id){custom.push(F(t,"",8,id));localStorage.setItem("customFree",JSON.stringify(custom));alert("✅ Refresh")}}
if(a=="2")addByLink();if(a=="3"){cloud=[];localStorage.setItem("cloud","[]");loadUploads()}
if(a=="4"){isAdmin=false;localStorage.removeItem("admin")}}
function addByLink(){var t=prompt("Movie title:");if(!t)return;var u=prompt("Video link (.mp4):");if(!u)return;
cloud.push({t:t,v:u});localStorage.setItem("cloud",JSON.stringify(cloud));syncShared();alert("✅ Imeingia kwa wote!")}
function db(){return new Promise(function(res){var r=indexedDB.open("vibebox",1);r.onupgradeneeded=function(){r.result.createObjectStore("videos",{keyPath:"t"})};r.onsuccess=function(){res(r.result)}})}
async function loadUploads(){var local=[];
try{var d=await db();var tx=d.transaction("videos").objectStore("videos").getAll();await new Promise(function(r){tx.onsuccess=r});
local=tx.result.map(function(x){return{t:x.t,y:"Mine",r:"-",img:"https://placehold.co/300x450/7c4dff/ffffff/png?text="+encodeURIComponent(x.t.slice(0,12)),v:URL.createObjectURL(x.blob),desc:"Uploaded by you 📤"}})}catch(e){}
var seen={},all=[];
sharedList.concat(cloud).forEach(function(x){if(!seen[x.v]){seen[x.v]=1;all.push(x)}});
uploads=all.map(function(x){return{t:x.t,y:"Cloud ☁️",r:"-",img:"https://placehold.co/300x450/00838f/ffffff/png?text="+encodeURIComponent(x.t.slice(0,12)),v:x.v,desc:"☁️ Kila mtu anaweza kuwatch"}}).concat(local.filter(function(x){return !all.some(function(y){return y.t==x.t})}));renderRows()}
async function uploadMovie(input){var f=input.files[0];if(!f)return;var name=prompt("Movie name:",f.name.replace(/\\.[^.]+$/,""))||f.name;
upBtn.textContent="⏳ Uploading "+name+" to cloud...";
try{var r=await fetch("/upload?name="+encodeURIComponent(f.name),{method:"POST",body:f});var url=(await r.text()).trim();
if(url.startsWith("http")){cloud.push({t:name,v:url});localStorage.setItem("cloud",JSON.stringify(cloud));await syncShared();
upBtn.textContent="📤 Upload My Movie (Cloud)";alert("✅ IMEFANYA! Sasa marafiki wote wataiona kwa VibeBox bila link 🎉");return}
alert("Cloud error: "+url)}catch(e){alert("Cloud error: "+e.message)}
upBtn.textContent="📤 Upload My Movie (Cloud)"}
async function deleteUpload(t){cloud=cloud.filter(function(x){return x.t!=t});localStorage.setItem("cloud",JSON.stringify(cloud));
try{var d=await db();d.transaction("videos","readwrite").objectStore("videos").delete(t)}catch(e){}closeBox();loadUploads()}
function shareApp(){var t="🔥 VibeBox - Free movies + my uploads!";if(navigator.share)navigator.share({title:"VibeBox",text:t,url:location.origin}).catch(function(){});else window.open("https://wa.me/?text="+encodeURIComponent(t+" "+location.origin))}
function shareMovie(t){window.open("https://wa.me/?text="+encodeURIComponent("🎬 "+t+" iko VibeBox: "+location.origin))}
function premium(){var p=prompt("👑 Premium KSh 199/month\\nM-Pesa:");if(p)alert("✅ Asante "+p)}
async function notifyMe(){var perm=await Notification.requestPermission();if(perm=="granted")new Notification("🔔 VibeBox Alerts ON")}
["All","Movies","Series","Action","Comedy","Animation","Drama","❤️ My List"].forEach(function(c){cats.innerHTML+='<button class="'+(c=="All"?"on":"")+'" onclick=setCat(this,\\''+c+'\\')>'+c+'</button>'});
function setCat(b,c){cat=c;q.value="";document.querySelectorAll(".cats button").forEach(function(x){x.className=""});b.className="on";title.textContent=c=="All"?"🔥 Trending":c;results=trending;show()}
function match(m){if(cat=="All")return 1;if(cat=="Movies")return m.type=="Movie";if(cat=="Series")return m.type=="Series";if(cat=="❤️ My List")return list.includes(m.t);return (m.genres||[]).includes(cat)}
function card(m,i,src){var tag=src=="f"?'<span class=tag>FREE FULL</span>':src=="u"?'<span class=tag style=background:#7c4dff;color:#fff>UPLOAD</span>':'<span class=heart onclick="event.stopPropagation();toggleList('+i+',\\''+src+'\\')">'+(list.includes(m.t)?"❤️":"🤍")+'</span>';
return '<div class=card>'+tag+'<div onclick=openM('+i+',\\''+src+'\\') style=padding:0><img loading=lazy src="'+m.img+'" onerror="this.src=\\'https://placehold.co/300x450/333/ffffff/png?text=Movie\\'"><div>'+m.t+'<br><span class=rate>★ '+m.r+'</span> '+m.y+'</div></div></div>'}
function show(){grid.innerHTML=results.map(function(m,i){return match(m)?card(m,i,"r"):""}).join("")||"<p style=padding:14px>Nothing here.</p>";renderRows()}
function renderRows(){
uploadBox.innerHTML=uploads.length?'<h2>📤 Uploads za Wote</h2><div class=row>'+uploads.map(function(m,i){return card(m,i,"u")}).join("")+'</div>':"";
freeBox.innerHTML='<h2>🎬 Free Full Movies ('+FREE.length+')</h2><div class=row>'+FREE.map(function(m,i){return card(m,i,"f")}).join("")+'</div>';
continueBox.innerHTML=cont.length?'<h2>▶ Continue Watching</h2><div class=row>'+cont.map(function(m,i){return card(m,i,"c")}).join("")+'</div>':"";
topBox.innerHTML=trending.length?'<h2>🏆 Top 10 Today</h2><div class=row>'+trending.slice(0,10).map(function(m,i){return '<div><div class=num>'+(i+1)+'</div>'+card(m,i,"t")+'</div>'}).join("")+'</div>':""}
async function loadTrending(){renderRows();syncShared();try{var r=await fetch("/api/trending");trending=await r.json();results=trending;show()}catch(e){}}
function search(){clearTimeout(timer);var s=q.value.trim();if(s.length<3){title.textContent="🔥 Trending";results=trending;show();return}
title.textContent="🔍 Searching "+s+"...";timer=setTimeout(async function(){try{var r=await fetch("/api/search?q="+encodeURIComponent(s));results=await r.json();
title.textContent="🔍 Results for "+s;grid.innerHTML=results.length?results.map(function(m,i){return card(m,i,"r")}).join(""):"<p style=padding:14px>No movie found.</p>"}catch(e){}},600)}
function getM(i,src){return src=="f"?FREE[i]:src=="u"?uploads[i]:src=="c"?cont[i]:src=="t"?trending[i]:src=="x"?cur:results[i]}
function toggleList(i,src){var t=getM(i,src).t;list=list.includes(t)?list.filter(function(x){return x!=t}):list.concat(t);localStorage.setItem("list",JSON.stringify(list));show()}
async function openM(i,src){var m=getM(i,src);cur=m;
box.style.display="block";box.innerHTML='<h2>'+m.t+'</h2><p>⏳ Loading...</p><button class=close onclick=closeBox()>Close</button>';
var eps=[];
if(m.id&&!m.v&&!m.embed){try{var r=await fetch("/api/meta?type="+(m.type=="Series"?"series":"movie")+"&id="+m.id);var d=await r.json();m.yt=d.yt;m.desc=d.desc||m.desc;eps=d.eps||[]}catch(e){}}
var player=m.v?'<video controls autoplay playsinline src="'+m.v+'"></video>':m.embed?'<iframe src="'+m.embed+'" allowfullscreen></iframe>':m.yt?'<iframe src="https://www.youtube.com/embed/'+m.yt+'?autoplay=1&playsinline=1" allow="autoplay;encrypted-media" allowfullscreen></iframe>':'<p>Trailer not available.</p>';
var epHtml=eps.length?'<h3>📺 Episodes ('+eps.length+')</h3>'+eps.slice(0,30).map(function(e){return '<button class=ep>▶ S'+e.s+' E'+e.e+' - '+e.t+'</button>'}).join(""):"";
var my=ratings[m.t]||0,stars=[1,2,3,4,5].map(function(n){return '<span onclick=rate('+n+')>'+(n<=my?"⭐":"☆")+'</span>'}).join("");
var com=(comments[m.t]||[]).map(function(c){return '<p>💬 '+c+'</p>'}).join("");
box.innerHTML='<h2>'+m.t+'</h2>'+player+'<p>★ '+m.r+' • '+m.y+'</p><p>'+(m.desc||"")+'</p>'+epHtml+
(src=="u"&&isAdmin?'<button style=background:#c62828 onclick="deleteUpload(cur.t)">🗑 Delete</button>':"")+
'<h3>Rate this movie</h3><div class=stars>'+stars+'</div>'+com+
'<textarea id=comBox placeholder="Write a comment..."></textarea><button onclick=addComment()>💬 Post Comment</button>'+
'<button class=wa onclick="shareMovie(cur.t)">💬 Share</button><button class=close onclick=closeBox()>Close</button>'}
function closeBox(){box.style.display="none";box.innerHTML="";show()}
function rate(n){ratings[cur.t]=n;localStorage.setItem("ratings",JSON.stringify(ratings));openM(0,"x")}
function addComment(){var v=comBox.value.trim();if(!v)return;comments[cur.t]=(comments[cur.t]||[]).concat((user||"Guest")+": "+v);localStorage.setItem("comments",JSON.stringify(comments));openM(0,"x")}
function login(){var n=prompt("Enter your name:");if(n){user=n;localStorage.setItem("user",n);updateUser()}}
function updateUser(){if(user){welcome.textContent="Welcome back, "+user+" 👋";loginBtn.textContent="👤 "+user}}
updateUser();loadTrending();
var deferred;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;install.style.display="block"});
install.onclick=function(){if(deferred)deferred.prompt()};
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js");
</script></body></html>`;
function map(x){return{id:x.id,t:x.name,c:(x.genres||['Movie'])[0],genres:x.genres||[],type:x.type=='series'?'Series':'Movie',y:x.releaseInfo||'',r:x.imdbRating||'-',img:x.poster||'',desc:x.description||'',yt:''}}
http.createServer(async(req,res)=>{
let u=new URL(req.url,'http://x');
if(u.pathname=='/api/shared'&&req.method=='GET'){res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify(shared))}
if(u.pathname=='/api/shared'&&req.method=='POST'){let b='';for await(let c of req)b+=c;try{let x=JSON.parse(b);
if(x.t&&x.v&&x.v.startsWith('http')&&!shared.some(s=>s.v==x.v))shared.unshift(x)}catch(e){}
res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify(shared))}
if(u.pathname=='/upload'&&req.method=='POST'){try{
let chunks=[];for await(let c of req)chunks.push(c);let buf=Buffer.concat(chunks);
let fd=new FormData();fd.append('reqtype','fileupload');
fd.append('fileToUpload',new Blob([buf],{type:req.headers['content-type']||'video/mp4'}),u.searchParams.get('name')||'movie.mp4');
let r=await fetch('https://catbox.moe/user/api.php',{method:'POST',body:fd,headers:{'user-agent':'Mozilla/5.0'}});
res.writeHead(200,{'content-type':'text/plain'});return res.end((await r.text()).trim())
}catch(e){res.writeHead(200);return res.end('Error '+e.message)}}
if(u.pathname=='/api/trending'||u.pathname=='/api/search'){try{
let q=u.searchParams.get('q');
let urls=q?['https://v3-cinemeta.strem.io/catalog/movie/top/search='+encodeURIComponent(q)+'.json','https://v3-cinemeta.strem.io/catalog/series/top/search='+encodeURIComponent(q)+'.json']:['https://v3-cinemeta.strem.io/catalog/movie/top.json','https://v3-cinemeta.strem.io/catalog/series/top.json'];
let all=await Promise.all(urls.map(async x=>{try{let r=await fetch(x);let d=await r.json();return d.metas||[]}catch(e){return[]}}));
let out=q?all.flat().slice(0,24).map(map):all[0].slice(0,18).concat(all[1].slice(0,12)).map(map);
res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify(out))
}catch(e){res.writeHead(200,{'content-type':'application/json'});return res.end('[]')}}
if(u.pathname=='/api/meta'){try{
let r=await fetch('https://v3-cinemeta.strem.io/meta/'+u.searchParams.get('type')+'/'+u.searchParams.get('id')+'.json');
let d=await r.json();let m=d.meta||{};
let yt=(m.trailers&&m.trailers[0]&&m.trailers[0].source)||(m.trailerStreams&&m.trailerStreams[0]&&m.trailerStreams[0].ytId)||'';
let eps=(m.videos||[]).map(v=>({s:v.season,e:v.episode,t:v.title||v.name||''}));
res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify({yt:yt,desc:m.description||'',eps:eps}))
}catch(e){res.writeHead(200,{'content-type':'application/json'});return res.end('{"yt":"","eps":[]}')}}
if(u.pathname=='/manifest.json'){res.writeHead(200,{'content-type':'application/manifest+json'});return res.end(JSON.stringify({name:'VibeBox',short_name:'VibeBox',start_url:'/',scope:'/',display:'standalone',background_color:'#0b0b10',theme_color:'#e50914',icons:[{src:'https://placehold.co/192x192/e50914/ffffff/png?text=V',sizes:'192x192',type:'image/png',purpose:'any'},{src:'https://placehold.co/512x512/e50914/ffffff/png?text=V',sizes:'512x512',type:'image/png',purpose:'any maskable'}]}))}
if(u.pathname=='/sw.js'){res.writeHead(200,{'content-type':'text/javascript'});return res.end("self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})")}
res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(page)
}).listen(process.env.PORT||3000);
