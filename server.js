const http=require("http"),fs=require("fs"),path=require("path");
const port=process.env.PORT||3000;
const html=fs.readFileSync(path.join(__dirname,"index.html"));
const atlas=fs.readFileSync(path.join(__dirname,"assets","city-atlas.webp"));
const fallback=fs.readFileSync(path.join(__dirname,"index-2d.html"));
const credits=fs.readFileSync(path.join(__dirname,"assets","CREDITS.md"));
http.createServer((req,res)=>{
 if(req.url==="/healthz"){res.writeHead(200,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});return res.end(JSON.stringify({ok:true,game:"city-of-kindness",version:"4.9"}))}
 if(req.url==="/assets/city-atlas.webp"){res.writeHead(200,{"Content-Type":"image/webp","Cache-Control":"public, max-age=86400"});return res.end(atlas)}
 if(req.url==="/assets/CREDITS.md"){res.writeHead(200,{"Content-Type":"text/markdown; charset=utf-8"});return res.end(credits)}
 res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate"});res.end(req.url==="/2d"?fallback:html);
}).listen(port,()=>console.log("עיר החסד http://localhost:"+port));
