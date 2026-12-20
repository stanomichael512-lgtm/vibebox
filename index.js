import http from 'http';
const page=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>VibeBox</title><link rel=manifest href=/manifest.json><meta name=theme-color content=#e50914><style>
*{box-sizing:border-box}body{margin:0;background:#0b0b10;color:#fff;font-family:Arial}
header{position:sticky;top:0;background:#111;padding:14px;display:flex;gap:10px;align-items:center;z-index:2}
.logo{font-size:24px;font-weight:bold}.logo span{color:#e50914}
input{flex:1;padding:11px;border-radius:20px;border:0;background:#222;color:#fff;min-width:0}
.hero{padding:22px;background:linear-gradient(135deg,#e50914,#300)}.hero h1{margin:0;font-size:34px}
.cats{display:flex;gap:8px;padding:14px;overflow:auto}.cats button{width:auto;margin:0;padding:9px 16px;border-radius:20px;background:#222}
.cats button.on{background:#e50914}
h2{padding:0 14px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:14px}
.card{background:#181820;border-radius:12px;overflow:hidden}.card img{width:100%;height:150px;object-fit:cover}
.card div{padding:8px;font-size:14px}.rate{color:#ffc107}
#box{display:none;position:fixed;inset:0;background:rgba(0,0,0,.95);padding:18px;z-index:5;overflow:auto}
video{width:100%;border-radius:12px;background:#000}button,a.btn{display:block;text-align:center;background:#e50914;color:#fff;border:0;padding:13px;border-radius:10px;margin:10px 0;text-decoration:none;font-weight:bold;width:100%}
.close{background:#333}#install{display:none;margin:14px;width:calc(100% - 28px)}
</style></head><body>
<header><div class=logo>Vibe<span>Box</span></div><input id=q placeholder="Search movies..." oninput=show()></header>
<div class=hero><h1>Movies & Trailers</h1><p>Watch and download free legal movies</p></div>
<button id=install>📲 Install VibeBox App</button>
<div class=cats id=cats></div>
<h2>🔥 Trending Now</h2><div class=grid id=grid></div><div id=box></div>
<script>
var cat="All";
var movies=[
{t:"Big Buck Bunny",c:"Animation",y:2008,r:8.1,v:"https://media.w3.org/2010/05/bunny/trailer.mp4"},
{t:"Sintel",c:"Action",y:2010,r:8.4,v:"https://media.w3.org/2010/05/sintel/trailer.mp4"},
{t:"Movie Trailer",c:"Action",y:2012,r:7.9,v:"https://media.w3.org/2010/05/video/movie_300.mp4"},
{t:"Flower Story",c:"Comedy",y:2020,r:7.5,v:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{t:"Bunny Adventure",c:"Comedy",y:2008,r:7.2,v:"https://www.w3schools.com/html/mov_bbb.mp4"},
{t:"Ocean Life",c:"Animation",y:2021,r:7.0,v:"https://www.w3schools.com/html/movie.mp4"},
{t:"Dragon Quest",c:"Action",y:2022,r:8.0,v:"https://media.w3.org/2010/05/sintel/trailer.mp4"},
{t:"Funny Bunny",c:"Comedy",y:2019,r:7.8,v:"https://media.w3.org/2010/05/bunny/trailer.mp4"},
{t:"Space War",c:"Action",y:2023,r:8.2,v:"https://media.w3.org/2010/05/video/movie_300.mp4"},
{t:"Garden Tales",c:"Animation",y:2018,r:7.4,v:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{t:"Wild Ocean",c:"Action",y:2021,r:7.6,v:"https://www.w3schools.com/html/movie.mp4"},
{t:"Cartoon Fun",c:"Animation",y:2017,r:7.9,v:"https://www.w3schools.com/html/mov_bbb.mp4"}
];
["All","Action","Comedy","Animation"].forEach(function(c){cats.innerHTML+='<button class="'+(c=="All"?"on":"")+'" onclick=setCat(this,\\''+c+'\\')>'+c+'</button>'});
function setCat(b,c){cat=c;document.querySelectorAll(".cats button").forEach(function(x){x.className=""});b.className="on";show()}
function show(){var s=q.value.toLowerCase(),h="";movies.forEach(function(m,i){if((cat=="All"||m.c==cat)&&m.t.toLowerCase().includes(s))h+='<div class=card onclick=openM('+i+')><img src="https://picsum.photos/seed/'+m.t+'/300/450"><div>'+m.t+'<br><span class=rate>★ '+m.r+'</span> '+m.y+'<br>'+m.c+'</div></div>'});grid.innerHTML=h||"<p>No movie found</p>"}
function openM(i){var m=movies[i];box.style.display="block";box.innerHTML='<h2>'+m.t+'</h2><video controls autoplay playsinline src="'+m.v+'"></video><p>★ '+m.r+' • '+m.y+' • '+m.c+'</p><a class=btn href="/download?u='+encodeURIComponent(m.v)+'&name='+encodeURIComponent(m.t)+'.mp4">⬇ Download Movie</a><button class=close onclick="box.style.display=\\'none\\'">Close</button>'}
show();
var deferred;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;install.style.display="block"});
install.onclick=function(){if(deferred)deferred.prompt()};
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js");
</script></body></html>`;
http.createServer(async(req,res)=>{
let u=new URL(req.url,'http://x');
if(u.pathname=='/manifest.json'){res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify({name:'VibeBox',short_name:'VibeBox',start_url:'/',display:'standalone',background_color:'#0b0b10',theme_color:'#e50914',icons:[{src:'https://picsum.photos/seed/vibebox/512/512',sizes:'512x512',type:'image/jpeg'}]}))}
if(u.pathname=='/sw.js'){res.writeHead(200,{'content-type':'text/javascript'});return res.end("self.addEventListener('fetch',e=>{})")}
if(u.pathname=='/download'){try{let r=await fetch(u.searchParams.get('u'));let b=Buffer.from(await r.arrayBuffer());res.writeHead(200,{'content-type':'video/mp4','content-disposition':'attachment; filename="'+(u.searchParams.get('name')||'movie.mp4')+'"'});return res.end(b)}catch(e){res.writeHead(500);return res.end('Download failed')}}
res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(page)
}).listen(process.env.PORT||3000);
