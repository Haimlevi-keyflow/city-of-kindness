const http=require("http"),fs=require("fs"),path=require("path");
const port=process.env.PORT||3000;
const html=fs.readFileSync(path.join(__dirname,"index.html"));
const atlas=fs.readFileSync(path.join(__dirname,"assets","city-atlas.webp"));
const fallback=fs.readFileSync(path.join(__dirname,"index-2d.html"));
const credits=fs.readFileSync(path.join(__dirname,"assets","CREDITS.md"));
const manifest=fs.readFileSync(path.join(__dirname,"manifest.webmanifest"));
const icon192=fs.readFileSync(path.join(__dirname,"icon-192.png"));
const icon512=fs.readFileSync(path.join(__dirname,"icon-512.png"));
http.createServer((req,res)=>{
 if(req.url==="/healthz"){res.writeHead(200,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});return res.end(JSON.stringify({ok:true,game:"city-of-kindness",version:"6.8"}))}
 if(req.url==="/assets/city-atlas.webp"){res.writeHead(200,{"Content-Type":"image/webp","Cache-Control":"public, max-age=86400"});return res.end(atlas)}
 if(req.url==="/manifest.webmanifest"){res.writeHead(200,{"Content-Type":"application/manifest+json; charset=utf-8","Cache-Control":"no-cache"});return res.end(manifest)}
 if(req.url==="/icon-192.png"){res.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public, max-age=604800"});return res.end(icon192)}
 if(req.url==="/icon-512.png"){res.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public, max-age=604800"});return res.end(icon512)}
 if(req.url==="/assets/CREDITS.md"){res.writeHead(200,{"Content-Type":"text/markdown; charset=utf-8"});return res.end(credits)}
 // Realistic character models + animation clips (Microsoft Rocketbox, MIT)
 const glb=req.url.match(/^\/assets\/(characters|anim)\/([a-z0-9-]+)\.glb$/);
 if(glb){const file=path.join(__dirname,"assets",glb[1],glb[2]+".glb");
  if(fs.existsSync(file)){res.writeHead(200,{"Content-Type":"model/gltf-binary","Cache-Control":"public, max-age=604800, immutable"});
   return fs.createReadStream(file).pipe(res)}
  res.writeHead(404,{"Content-Type":"text/plain"});return res.end("not found")}
 res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate"});res.end(req.url==="/2d"?fallback:html);
}).listen(port,()=>console.log("עיר החסד http://localhost:"+port));
