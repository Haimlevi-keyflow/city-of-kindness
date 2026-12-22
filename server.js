const http=require("http"),fs=require("fs"),path=require("path"),zlib=require("zlib");
const port=process.env.PORT||3000;
const html=fs.readFileSync(path.join(__dirname,"index.html"));
const atlas=fs.readFileSync(path.join(__dirname,"assets","city-atlas.webp"));
const fallback=fs.readFileSync(path.join(__dirname,"index-2d.html"));
const credits=fs.readFileSync(path.join(__dirname,"assets","CREDITS.md"));
const manifest=fs.readFileSync(path.join(__dirname,"manifest.webmanifest"));
const icon192=fs.readFileSync(path.join(__dirname,"icon-192.png"));
const icon512=fs.readFileSync(path.join(__dirname,"icon-512.png"));
const sw=fs.readFileSync(path.join(__dirname,"sw.js"));
const game=fs.readFileSync(path.join(__dirname,"game.js"));
const family=fs.readFileSync(path.join(__dirname,"family.js"));
// v9.0: static entrance (no render before Enter); game.js loads only
// after the Enter click. gzip page+game and serve immutable
// character files with Content-Length; sw.js caches them on device.
const gz=b=>zlib.gzipSync(b,{level:9});
const htmlGz=gz(html),fallbackGz=gz(fallback),manifestGz=gz(manifest),swGz=gz(sw),gameGz=gz(game),familyGz=gz(family);
function send(req,res,body,bodyGz,type,cache){
 const useGz=bodyGz&&/\bgzip\b/.test(req.headers["accept-encoding"]||"");
 const buf=useGz?bodyGz:body;
 const head={"Content-Type":type,"Cache-Control":cache,"Content-Length":buf.length,"Vary":"Accept-Encoding"};
 if(useGz)head["Content-Encoding"]="gzip";
 res.writeHead(200,head);res.end(buf)}
http.createServer((req,res)=>{
 const url=req.url.split("?")[0];
 if(url==="/healthz"){res.writeHead(200,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});return res.end(JSON.stringify({ok:true,game:"city-of-kindness",version:"10.0"}))}
 if(url==="/family.js")return send(req,res,family,familyGz,"text/javascript; charset=utf-8","no-cache");
 if(url==="/game.js")return send(req,res,game,gameGz,"text/javascript; charset=utf-8","no-cache");
 if(url==="/sw.js")return send(req,res,sw,swGz,"text/javascript; charset=utf-8","no-cache");
 if(url==="/assets/city-atlas.webp"){res.writeHead(200,{"Content-Type":"image/webp","Cache-Control":"public, max-age=86400","Content-Length":atlas.length});return res.end(atlas)}
 if(url==="/manifest.webmanifest")return send(req,res,manifest,manifestGz,"application/manifest+json; charset=utf-8","no-cache");
 if(url==="/icon-192.png"){res.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public, max-age=604800, immutable","Content-Length":icon192.length});return res.end(icon192)}
 if(url==="/icon-512.png"){res.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public, max-age=604800, immutable","Content-Length":icon512.length});return res.end(icon512)}
 const concept=url.match(/^\/assets\/concept\/([a-z0-9-]+)\.webp$/);
 if(concept){const file=path.join(__dirname,"assets","concept",concept[1]+".webp");
  if(fs.existsSync(file)){res.writeHead(200,{"Content-Type":"image/webp","Cache-Control":"public, max-age=604800, immutable","Content-Length":fs.statSync(file).size});
   return fs.createReadStream(file).pipe(res)}
  res.writeHead(404,{"Content-Type":"text/plain"});return res.end("not found")}
 const thumb=url.match(/^\/assets\/thumbs\/([0-7])\.webp$/);
 if(thumb){const file=path.join(__dirname,"assets","thumbs",thumb[1]+".webp");
  if(fs.existsSync(file)){res.writeHead(200,{"Content-Type":"image/webp","Cache-Control":"public, max-age=604800, immutable","Content-Length":fs.statSync(file).size});
   return fs.createReadStream(file).pipe(res)}
  res.writeHead(404,{"Content-Type":"text/plain"});return res.end("not found")}
 if(url==="/assets/CREDITS.md"){res.writeHead(200,{"Content-Type":"text/markdown; charset=utf-8"});return res.end(credits)}
 // Realistic character models + animation clips (Microsoft Rocketbox, MIT)
 const glb=url.match(/^\/assets\/(characters|anim)\/([a-z0-9-]+)\.glb$/);
 if(glb){const file=path.join(__dirname,"assets",glb[1],glb[2]+".glb");
  if(fs.existsSync(file)){res.writeHead(200,{"Content-Type":"model/gltf-binary","Cache-Control":"public, max-age=604800, immutable","Content-Length":fs.statSync(file).size});
   return fs.createReadStream(file).pipe(res)}
  res.writeHead(404,{"Content-Type":"text/plain"});return res.end("not found")}
 if(url==="/2d")return send(req,res,fallback,fallbackGz,"text/html; charset=utf-8","no-store, no-cache, must-revalidate");
 return send(req,res,html,htmlGz,"text/html; charset=utf-8","no-store, no-cache, must-revalidate");
}).listen(port,()=>console.log("אור הלב http://localhost:"+port));
