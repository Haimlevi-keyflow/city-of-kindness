const http=require("http"),fs=require("fs"),path=require("path");
const port=process.env.PORT||3000;
http.createServer((req,res)=>{
 if(req.url==="/healthz"){res.writeHead(200,{"content-type":"application/json"});return res.end(JSON.stringify({ok:true,game:"city-of-kindness",version:"0.7"}))}
 fs.readFile(path.join(__dirname,"index.html"),(e,d)=>{if(e){res.writeHead(500);return res.end("err")}res.writeHead(200,{"content-type":"text/html; charset=utf-8","cache-control":"no-cache"});res.end(d)});
}).listen(port,()=>console.log("עיר החסד http://localhost:"+port));
