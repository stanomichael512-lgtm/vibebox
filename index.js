import http from 'http';
const page=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>VibeBox</title><style>
*{box-sizing:border-box}body{margin:0;background:#0b0b10;color:#fff;font-family:Arial}
header{position:sticky;top:0;background:#111;padding:12px;display:flex;gap:8px;align-items:center}
.logo{font-size:22px;font-weight:bold}.logo span{color:#e50914}
input{flex:1;padding:11px;border-radius:20px;border:0;background:#222;color:#fff}
.hero{padding:22px;background:linear-gradient(135deg,#e50914,#300)}.hero h1{margin:0;font-size:34px}
.cats{display:flex;gap:8px;padding:12px;overflow:auto}.cats button{padding:9px 15px;border-radius:20px;background:#222;color:#fff;border:0;white-space:nowrap}
.cats button.on{background:#e50914}h2{padding:0 14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:14px}
.card{background:#181820;border-radius:12px;overflow:hidden}.card img{width:100%;height:150px;object-fit:cover}
.card div{padding:8px;font-size:14px}.rate{color:#ffc107}
#box{display:none;position:fixed;inset:0;background:rgba(0,0,0,.96);padding:18px;z-index:5;overflow:auto}
iframe{width:100%;height:220px;border:0;border-radius:12px;background:#000}
button,a.btn{display:block;text-align:center;background:#e50914;color:#fff;border:0;padding:13px;border-radius:10px;margin:10px 0;text-decoration:none;font-weight:bold;width:100%}
.close{background:#333}#moreBtn{background:#222;margin:10px 14px;width:calc(100% - 28px)}
</style></head><body>
<header><div class=logo>Vibe<span>Box</span></div><input id=q placeholder="Search Avengers..."></header>
<div class=hero><h1>Movies & Series</h1><p>Search any movie in the world</p></div>
<div class=cats id=catsBox></div>
<h2 id=title>🔥 Trending</h2><div class=grid id=grid><p>⏳ Loading trending...</p></div>
<button id=moreBtn>⬇️ Load More Movies</button>
<div id=box></div>
<script>
var cat="All",results=[],trending=[],shown=30;
var catsBox=document.getElementById("catsBox");
var grid=document.getElementById("grid");
var title=document.getElementById("title");
var qInput=document.getElementById("q");
var box=document.getElementById("box");
var moreBtn=document.getElementById("moreBtn");
var catsList=["All","Movies","Series","Action","Comedy","Animation","Drama","Horror","Romance","Thriller"];
for(var k=0;k<catsList.length;k++){var b=document.createElement("button");b.textContent=catsList[k];b.onclick=(function(c){return function(){setCat(c)}})(catsList[k]);if(catsList[k]=="All")b.className="on";catsBox.appendChild(b)}
function setCat(c){cat=c;shown=30;var btns=catsBox.getElementsByTagName("button");for(var i=0;i<btns.length;i++){btns[i].className=(btns[i].textContent==c?"on":"")};title.textContent=c=="All"?"🔥 Trending":c;results=trending;show()}
function match(m){if(cat=="All")return true;if(cat=="Movies")return m.type=="Movie";if(cat=="Series")return m.type=="Series";return (m.genres||[]).indexOf(cat)>=0}
function card(m,i){return '<div class=card onclick="openM('+i+')"><img loading="lazy" src="'+m.img+'"><div>'+m.t+'<br><span class=rate>★ '+m.r+'</span> '+m.y+'<br>'+m.type+' • '+m.c+'</div></div>'}
function getFiltered(){var out=[];for(var i=0;i<results.length;i++){if(match(results[i]))out.push(results[i])}return out}
function show(){var f=getFiltered();var h="";for(var i=0;i<f.length&&i<shown;i++){h+=card(f[i],results.indexOf(f[i]))}grid.innerHTML=h||"<p>Nothing here yet.</p>";moreBtn.style.display=f.length>shown?"block":"none"}
moreBtn.onclick=function(){shown+=30;show()};
qInput.oninput=function(){var s=qInput.value.trim();if(s.length<3){title.textContent="🔥 Trending";results=trending;shown=30;show();return}title.textContent="🔍 Searching "+s+"...";setTimeout(function(){fetch("/api/search?q="+encodeURIComponent(s)).then(function(r){return r.json()}).then(function(d){results=d;shown=100;title.textContent="🔍 Results for "+s;var h="";for(var i=0;i<d.length;i++){h+=card(d[i],i)}grid.innerHTML=h||"<p>No movie found.</p>";moreBtn.style.display="none"}).catch(function(){grid.innerHTML="<p>Search failed.</p>"})},600)};
function openM(i){var m=results[i];box.style.display="block";box.innerHTML='<h2>'+m.t+'</h2><p>⏳ Loading trailer...</p><button class=close onclick="document.getElementById(\'box\').style.display=\'none\'">Close</button>';fetch("/api/meta?type="+(m.type=="Series"?"series":"movie")+"&id="+m.id).then(function(r){return r.json()}).then(function(d){var player=d.yt?'<iframe src="https://www.youtube.com/embed/'+d.yt+'?autoplay=1&playsinline=1" allow="autoplay;encrypted-media" allowfullscreen></iframe>':'<p>Trailer not available.</p>';box.innerHTML='<h2>'+m.t+'</h2>'+player+'<p>★ '+m.r+' • '+m.y+' • '+m.type+' • '+(m.genres||[]).join(", ")+'</p><p>'+(d.desc||"")+'</p><button class=close onclick="document.getElementById(\'box\').style.display=\'none\'">Close</button>'})}
fetch("/api/trending").then(function(r){return r.json()}).then(function(d){trending=d;results=d;show()}).catch(function(){grid.innerHTML="<p>Failed to load, refresh.</p>"});
</script></body></html>`;
function map(x){return{id:x.id,t:x.name,c:(x.genres||['Movie'])[0],genres:x.genres||[],type:x.type=='series'?'Series':'Movie',y:x.releaseInfo||'',r:x.imdbRating||'-',img:x.poster||'',desc:x.description||'',yt:''}}
http.createServer(async(req,res)=>{
let u=new URL(req.url,'http://x');
if(u.pathname=='/api/trending'||u.pathname=='/api/search'){try{
let q=u.searchParams.get('q');
let urls=q?['https://v3-cinemeta.strem.io/catalog/movie/top/search='+encodeURIComponent(q)+'.json','https://v3-cinemeta.strem.io/catalog/series/top/search='+encodeURIComponent(q)+'.json']:['https://v3-cinemeta.strem.io/catalog/movie/top.json','https://v3-cinemeta.strem.io/catalog/series/top.json'];
let all=await Promise.all(urls.map(async x=>{try{let r=await fetch(x);let d=await r.json();return d.metas||[]}catch(e){return[]}}));
let out=q?all.flat().slice(0,60).map(map):all.flat().slice(0,120).map(map);
res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify(out))
}catch(e){res.writeHead(200,{'content-type':'application/json'});return res.end('[]')}}
if(u.pathname=='/api/meta'){try{
let r=await fetch('https://v3-cinemeta.strem.io/meta/'+u.searchParams.get('type')+'/'+u.searchParams.get('id')+'.json');
let d=await r.json();let m=d.meta||{};
let yt=(m.trailers&&m.trailers[0]&&m.trailers[0].source)||(m.trailerStreams&&m.trailerStreams[0]&&m.trailerStreams[0].ytId)||'';
res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify({yt:yt,desc:m.description||''}))
}catch(e){res.writeHead(200,{'content-type':'application/json'});return res.end('{"yt":""}')}}
res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(page)
}).listen(process.env.PORT||3000);
