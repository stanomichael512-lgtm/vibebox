import http from 'http';
const page=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>VibeBox</title><link rel=manifest href=/manifest.json><meta name=theme-color content=#e50914>
<meta property="og:title" content="VibeBox - Movies & Series"><meta property="og:description" content="Search any movie in the world, watch trailers free"><meta property="og:type" content="website">
<style>
*{box-sizing:border-box}body{margin:0;background:#0b0b10;color:#fff;font-family:Arial}
header{position:sticky;top:0;background:#111;padding:12px;display:flex;gap:8px;align-items:center;z-index:2}
.logo{font-size:22px;font-weight:bold}.logo span{color:#e50914}
input{flex:1;padding:11px;border-radius:20px;border:0;background:#222;color:#fff;min-width:0}
.hero{padding:22px;background:linear-gradient(135deg,#e50914,#300)}.hero h1{margin:0;font-size:34px}
.cats{display:flex;gap:8px;padding:12px;overflow:auto}.cats button{width:auto;margin:0;padding:9px 15px;border-radius:20px;background:#222;white-space:nowrap}
.cats button.on{background:#e50914}h2{padding:0 14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:14px}
.card{background:#181820;border-radius:12px;overflow:hidden;position:relative}.card img{width:100%;height:150px;object-fit:cover}
.card div{padding:8px;font-size:14px}.rate{color:#ffc107}.heart{position:absolute;top:6px;right:6px;background:rgba(0,0,0,.6);border-radius:50%;padding:5px 8px;z-index:1}
#box{display:none;position:fixed;inset:0;background:rgba(0,0,0,.96);padding:18px;z-index:5;overflow:auto}
video,iframe{width:100%;height:220px;border:0;border-radius:12px;background:#000}
button,a.btn{display:block;text-align:center;background:#e50914;color:#fff;border:0;padding:13px;border-radius:10px;margin:10px 0;text-decoration:none;font-weight:bold;width:100%}
.close{background:#333}.wa{background:#25D366;color:#000}
#install,#loginBtn,#shareBtn{margin:10px 14px;width:calc(100% - 28px)}#install{display:none}#loginBtn{background:#222}#shareBtn{background:#25D366;color:#000}
</style></head><body>
<header><div class=logo>Vibe<span>Box</span></div><input id=q placeholder="Search Avengers..." oninput=search()></header>
<div class=hero><h1>Movies & Series</h1><p id=welcome>Search any movie in the world</p></div>
<button id=install>📲 Install VibeBox App</button>
<button id=shareBtn onclick=shareApp()>💬 Share VibeBox to Friends</button>
<button id=loginBtn onclick=login()>👤 Login</button>
<div class=cats id=cats></div>
<h2 id=title>🔥 Trending</h2><div class=grid id=grid><p style=padding:14px>⏳ Loading trending...</p></div><div id=box></div>
<script>
var cat="All",user=localStorage.getItem("user")||"",list=JSON.parse(localStorage.getItem("list")||"[]"),results=[],trending=[],timer;
function shareApp(){var text="🔥 VibeBox - Search any movie in the world, watch trailers free!";var url=location.origin;
if(navigator.share){navigator.share({title:"VibeBox",text:text,url:url}).catch(function(){})}
else{window.open("https://wa.me/?text="+encodeURIComponent(text+" "+url))}}
function shareMovie(t){var text="🎬 "+t+" iko VibeBox, angalia trailer:";var url=location.origin;
window.open("https://wa.me/?text="+encodeURIComponent(text+" "+url))}
["All","Movies","Series","Action","Comedy","Animation","Drama","❤️ My List"].forEach(function(c){cats.innerHTML+='<button class="'+(c=="All"?"on":"")+'" onclick=setCat(this,\\''+c+'\\')>'+c+'</button>'});
function setCat(b,c){cat=c;q.value="";document.querySelectorAll(".cats button").forEach(function(x){x.className=""});b.className="on";title.textContent=c=="All"?"🔥 Trending":c;results=trending;show()}
function match(m){if(cat=="All")return 1;if(cat=="Movies")return m.type=="Movie";if(cat=="Series")return m.type=="Series";if(cat=="❤️ My List")return list.includes(m.t);return (m.genres||[]).includes(cat)}
function card(m,i){return '<div class=card><span class=heart onclick="event.stopPropagation();toggleList('+i+')">'+(list.includes(m.t)?"❤️":"🤍")+'</span><div onclick=openM('+i+') style=padding:0><img loading=lazy src="'+m.img+'"><div>'+m.t+'<br><span class=rate>★ '+m.r+'</span> '+m.y+'<br>'+m.type+' • '+m.c+'</div></div></div>'}
function show(){var h=results.map(function(m,i){return match(m)?card(m,i):""}).join("");grid.innerHTML=h||"<p style=padding:14px>Nothing here yet. Gusa 🤍 kuongeza.</p>"}
async function loadTrending(){try{var r=await fetch("/api/trending");trending=await r.json();results=trending;show()}catch(e){grid.innerHTML="<p style=padding:14px>Failed to load, refresh.</p>"}}
function search(){clearTimeout(timer);var s=q.value.trim();if(s.length<3){title.textContent="🔥 Trending";results=trending;show();return}
title.textContent="🔍 Searching "+s+"...";timer=setTimeout(async function(){
try{var r=await fetch("/api/search?q="+encodeURIComponent(s));results=await r.json();
title.textContent="🔍 Results for "+s;grid.innerHTML=results.length?results.map(function(m,i){return card(m,i)}).join(""):"<p style=padding:14px>No movie found.</p>"}
catch(e){grid.innerHTML="<p style=padding:14px>Search failed.</p>"}},600)}
function toggleList(i){var t=results[i].t;list=list.includes(t)?list.filter(function(x){return x!=t}):list.concat(t);localStorage.setItem("list",JSON.stringify(list));if(q.value.trim().length>=3)grid.innerHTML=results.map(function(m,j){return card(m,j)}).join("");else show()}
async function openM(i){var m=results[i];
box.style.display="block";box.innerHTML='<h2>'+m.t+'</h2><p>⏳ Loading trailer...</p><button class=close onclick="box.style.display=\\'none\\';box.innerHTML=\\'\\'">Close</button>';
if(m.id&&!m.yt){try{var r=await fetch("/api/meta?type="+(m.type=="Series"?"series":"movie")+"&id="+m.id);var d=await r.json();m.yt=d.yt;m.desc=d.desc||m.desc}catch(e){}}
var player=m.yt?'<iframe src="https://www.youtube.com/embed/'+m.yt+'?autoplay=1&playsinline=1" allow="autoplay;encrypted-media" allowfullscreen></iframe>':'<p>Trailer not available for this one.</p>';
box.innerHTML='<h2>'+m.t+'</h2>'+player+'<p>★ '+m.r+' • '+m.y+' • '+m.type+' • '+(m.genres||[]).join(", ")+'</p><p>'+(m.desc||"")+'</p><button onclick=toggleList('+i+')>'+(list.includes(m.t)?"❤️ In My List":"🤍 Add to My List")+'</button><button class=wa onclick="shareMovie(\\''+m.t.replace(/'/g,"")+'\\')">💬 Share this Movie</button><button class=close onclick="box.style.display=\\'none\\';box.innerHTML=\\'\\'">Close</button>'}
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
res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify({yt:yt,desc:m.description||''}))
}catch(e){res.writeHead(200,{'content-type':'application/json'});return res.end('{"yt":""}')}}
if(u.pathname=='/manifest.json'){res.writeHead(200,{'content-type':'application/manifest+json'});return res.end(JSON.stringify({name:'VibeBox',short_name:'VibeBox',start_url:'/',scope:'/',display:'standalone',background_color:'#0b0b10',theme_color:'#e50914',icons:[{src:'https://placehold.co/192x192/e50914/ffffff/png?text=V',sizes:'192x192',type:'image/png',purpose:'any'},{src:'https://placehold.co/512x512/e50914/ffffff/png?text=V',sizes:'512x512',type:'image/png',purpose:'any maskable'}]}))}
if(u.pathname=='/sw.js'){res.writeHead(200,{'content-type':'text/javascript'});return res.end("self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})")}
res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(page)
}).listen(process.env.PORT||3000);
