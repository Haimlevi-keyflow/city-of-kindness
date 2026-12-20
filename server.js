const http=require("http"),fs=require("fs"),path=require("path");
const port=process.env.PORT||3000;
http.createServer((req,res)=>{
 if(req.url==="/healthz"){res.writeHead(200,{"content-type":"application/json","cache-control":"no-store"});return res.end(JSON.stringify({ok:true,game:"city-of-kindness",version:"1.0"}))}
 fs.readFile(path.join(__dirname,"index.html"),(e,d)=>{if(e){res.writeHead(500);return res.end("err")}res.writeHead(200,{"content-type":"text/html; charset=utf-8","cache-control":"no-store, no-cache, must-revalidate"});res.end(d)});
}).listen(port,()=>console.log("עיר החסד http://localhost:"+port));
