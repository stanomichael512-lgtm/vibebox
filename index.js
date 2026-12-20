import http from 'http';
const page=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>VibeBox</title><style>
*{box-sizing:border-box}body{margin:0;background:#0b0b10;color:#fff;font-family:Arial}
header{position:sticky;top:0;background:#111;padding:14px;display:flex;gap:10px;align-items:center;z-index:2}
.logo{font-size:26px;font-weight:bold}.logo span{color:#e50914}
input{flex:1;padding:11px;border-radius:20px;border:0;background:#222;color:#fff}
.hero{padding:22px;background:linear-gradient(135deg,#e50914,#300)} .hero h1{margin:0;font-size:34px}
h2{padding:0 14px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:14px}
.card{background:#181820;border-radius:12px;overflow:hidden}.card img{width:100%;height:150px;object-fit:cover}
.card div{padding:8px;font-size:14px}.rate{color:#ffc107}
#box{display:none;position:fixed;inset:0;background:rgba(0,0,0,.92);padding:18px;z-index:5;overflow:auto}
video{width:100%;border-radius:12px}button,a.btn{display:block;text-align:center;background:#e50914;color:#fff;border:0;padding:13px;border-radius:10px;margin:10px 0;text-decoration:none;font-weight:bold;width:100%}
.close{background:#333}
</style></head><body>
<header><div class=logo>Vibe<span>Box</span></div><input id=q placeholder="Search movies..." oninput=show()></header>
<div class=hero><h1>Movies & Trailers</h1><p>Watch and download free legal movies</p></div>
<h2>🔥 Trending Now</h2><div class=grid id=grid></div>
<div id=box></div>
<script>
var movies=[
{t:"Big Buck Bunny",y:2008,r:8.1,img:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",v:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"},
{t:"Sintel",y:2010,r:8.4,img:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg",v:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"},
{t:"Tears of Steel",y:2012,r:7.9,img:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg",v:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"},
{t:"Elephants Dream",y:2006,r:7.5,img:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",v:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"},
{t:"For Bigger Blazes",y:2015,r:7.2,img:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",v:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
{t:"Subaru Outback",y:2015,r:7.0,img:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg",v:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4"}
];
function show(){var s=q.value.toLowerCase(),h="";movies.forEach(function(m,i){if(m.t.toLowerCase().includes(s))h+='<div class=card onclick=openM('+i+')><img src="'+m.img+'"><div>'+m.t+'<br><span class=rate>★ '+m.r+'</span> '+m.y+'</div></div>'});grid.innerHTML=h||"<p>No movie found</p>"}
function openM(i){var m=movies[i];box.style.display="block";box.innerHTML='<h2>'+m.t+'</h2><video controls autoplay src="'+m.v+'"></video><p>★ '+m.r+' • '+m.y+'</p><a class=btn href="'+m.v+'" download>⬇ Download Movie</a><button class=close onclick="box.style.display=\\'none\\'">Close</button>'}
show();
</script></body></html>`;
http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(page)}).listen(process.env.PORT||3000);
