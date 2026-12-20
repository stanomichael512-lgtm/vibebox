import http from 'http';
const page=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>VibeBox</title><link rel=manifest href=/manifest.json><meta name=theme-color content=#e50914><style>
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
.close{background:#333}.ep{background:#222;text-align:left}#install,#loginBtn{margin:10px 14px;width:calc(100% - 28px)}#install{display:none}#loginBtn{background:#222}
</style></head><body>
<header><div class=logo>Vibe<span>Box</span></div><input id=q placeholder="Search Avengers..." oninput=search()></header>
<div class=hero><h1>Movies & Series</h1><p id=welcome>Search any movie in the world</p></div>
<button id=install>📲 Install VibeBox App</button>
<button id=loginBtn onclick=login()>👤 Login</button>
<div class=cats id=cats></div>
<h2 id=title>🔥 Trending</h2><div class=grid id=grid></div><div id=box></div>
<script>
var cat="All",user=localStorage.getItem("user")||"",list=JSON.parse(localStorage.getItem("list")||"[]"),results=[],timer;
var V={bunny:"https://media.w3.org/2010/05/bunny/trailer.mp4",sintel:"https://media.w3.org/2010/05/sintel/trailer.mp4",trailer:"https://media.w3.org/2010/05/video/movie_300.mp4",flower:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",bbb:"https://www.w3schools.com/html/mov_bbb.mp4",ocean:"https://www.w3schools.com/html/movie.mp4"};
var movies=[
{t:"Big Buck Bunny",c:"Animation",type:"Movie",y:2008,r:8.1,v:V.bunny,col:"2e7d32"},
{t:"Sintel",c:"Action",type:"Movie",y:2010,r:8.4,v:V.sintel,col:"6a1b9a"},
{t:"Dragon Quest",c:"Action",type:"Series",y:2022,r:8.0,v:V.sintel,col:"b71c1c"},
{t:"Flower Story",c:"Comedy",type:"Movie",y:2020,r:7.5,v:V.flower,col:"ef6c00"},
{t:"Funny Bunny",c:"Comedy",type:"Series",y:2019,r:7.8,v:V.bunny,col:"00838f"},
{t:"Ocean Life",c:"Animation",type:"Series",y:2021,r:7.0,v:V.ocean,col:"1565c0"},
{t:"Space War",c:"Action",type:"Movie",y:2023,r:8.2,v:V.trailer,col:"283593"},
{t:"Garden Tales",c:"Animation",type:"Movie",y:2018,r:7.4,v:V.flower,col:"558b2f"},
{t:"Wild Ocean",c:"Action",type:"Series",y:2021,r:7.6,v:V.ocean,col:"00695c"},
{t:"Cartoon Fun",c:"Animation",type:"Series",y:2017,r:7.9,v:V.bbb,col:"ad1457"},
{t:"Bunny Adventure",c:"Comedy",type:"Movie",y:2008,r:7.2,v:V.bbb,col:"4527a0"},
{t:"Anaconda",c:"Action",type:"Movie",y:1997,r:7.0,v:V.trailer,col:"1b5e20"}
];
function poster(m){return m.img||"https://placehold.co/300x450/"+m.col+"/ffffff/png?text="+encodeURIComponent(m.t)}
["All","Movies","Series","Action","Comedy","Animation","❤️ My List"].forEach(function(c){cats.innerHTML+='<button class="'+(c=="All"?"on":"")+'" onclick=setCat(this,\\''+c+'\\')>'+c+'</button>'});
function setCat(b,c){cat=c;q.value="";document.querySelectorAll(".cats button").forEach(function(x){x.className=""});b.className="on";title.textContent=c=="All"?"🔥 Trending":c;show()}
function match(m){if(cat=="All")return 1;if(cat=="Movies")return m.type=="Movie";if(cat=="Series")return m.type=="Series";if(cat=="❤️ My List")return list.includes(m.t);return m.c==cat}
function card(m,i,src){return '<div class=card><span class=heart onclick="event.stopPropagation();toggleList('+i+',\\''+src+'\\')">'+(list.includes(m.t)?"❤️":"🤍")+'</span><div onclick=openM('+i+',\\''+src+'\\') style=padding:0><img src="'+poster(m)+'"><div>'+m.t+'<br><span class=rate>★ '+m.r+'</span> '+m.y+'<br>'+m.type+' • '+m.c+'</div></div></div>'}
function show(){grid.innerHTML=movies.map(function(m,i){return match(m)?card(m,i,"local"):""}).join("")||"<p style=padding:14px>Nothing here yet.</p>"}
function search(){clearTimeout(timer);var s=q.value.trim();if(s.length<3){title.textContent="🔥 Trending";show();return}
title.textContent="🔍 Searching "+s+"...";timer=setTimeout(async function(){
try{var r=await fetch("/api/search?q="+encodeURIComponent(s));results=await r.json();
title.textContent="🔍 Results for "+s;grid.innerHTML=results.length?results.map(function(m,i){return card(m,i,"api")}).join(""):"<p style=padding:14px>No movie found.</p>"}
catch(e){grid.innerHTML="<p style=padding:14px>Search failed, check internet.</p>"}},600)}
function toggleList(i,src){var t=(src=="api"?results[i]:movies[i]).t;list=list.includes(t)?list.filter(function(x){return x!=t}):list.concat(t);localStorage.setItem("list",JSON.stringify(list));if(q.value.trim().length>=3)grid.innerHTML=results.map(function(m,j){return card(m,j,"api")}).join("");else show()}
async function openM(i,src){var m=src=="api"?results[i]:movies[i];
box.style.display="block";box.innerHTML='<h2>'+m.t+'</h2><p>⏳ Loading trailer...</p><button class=close onclick="box.style.display=\\'none\\';box.innerHTML=\\'\\'">Close</button>';
if(m.id&&!m.yt){try{var r=await fetch("/api/meta?type="+(m.type=="Series"?"series":"movie")+"&id="+m.id);var d=await r.json();m.yt=d.yt;m.desc=d.desc||m.desc}catch(e){}}
var player=m.yt?'<iframe src="https://www.youtube.com/embed/'+m.yt+'?autoplay=1&playsinline=1" allow="autoplay;encrypted-media" allowfullscreen></iframe>':(m.v?'<video controls autoplay playsinline src="'+m.v+'"></video>':'<p>Trailer not available for this one.</p>');
box.innerHTML='<h2>'+m.t+'</h2>'+player+'<p>★ '+m.r+' • '+m.y+' • '+m.type+' • '+m.c+'</p><p>'+(m.desc||"")+'</p>'+(m.v?'<a class=btn href="/download?u='+encodeURIComponent(m.v)+'&name='+encodeURIComponent(m.t)+'.mp4">⬇ Download Trailer</a>':"")+'<button class=close onclick="box.style.display=\\'none\\';box.innerHTML=\\'\\'">Close</button>'}
function login(){var n=prompt("Enter your name:");if(n){user=n;localStorage.setItem("user",n);updateUser()}}
function updateUser(){if(user){welcome.textContent="Welcome back, "+user+" 👋";loginBtn.textContent="👤 "+user}}
updateUser();show();
var deferred;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;install.style.display="block"});
install.onclick=function(){if(deferred)deferred.prompt()};
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js");
</script></body></html>`;
http.createServer(async(req,res)=>{
let u=new URL(req.url,'http://x');
if(u.pathname=='/api/search'){try{
let q=encodeURIComponent(u.searchParams.get('q')||'');
let urls=['https://v3-cinemeta.strem.io/catalog/movie/top/search='+q+'.json','https://v3-cinemeta.strem.io/catalog/series/top/search='+q+'.json'];
let all=await Promise.all(urls.map(async x=>{try{let r=await fetch(x);let d=await r.json();return d.metas||[]}catch(e){return[]}}));
let out=all.flat().slice(0,24).map(x=>({id:x.id,t:x.name,c:(x.genres||['Movie'])[0],type:x.type=='series'?'Series':'Movie',y:x.releaseInfo||'',r:x.imdbRating||'-',img:x.poster||'',desc:x.description||'',yt:'',v:''}));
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
if(u.pathname=='/download'){try{let r=await fetch(u.searchParams.get('u'));let b=Buffer.from(await r.arrayBuffer());res.writeHead(200,{'content-type':'video/mp4','content-disposition':'attachment; filename="'+(u.searchParams.get('name')||'movie.mp4')+'"'});return res.end(b)}catch(e){res.writeHead(500);return res.end('Download failed')}}
res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(page)
}).listen(process.env.PORT||3000);
