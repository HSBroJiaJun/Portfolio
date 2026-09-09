const http = require("http");
const fs = require("fs");
const path = require("path");
const types = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".jpg":"image/jpeg",".JPG":"image/jpeg",".png":"image/png"};
http.createServer((req,res)=>{
 const file = decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\//,"") || "index.html";
 if (!["index.html","styles.css","main.js"].includes(file) && !/^image\/[\w.-]+$/.test(file)) {res.writeHead(404).end();return;}
 fs.readFile(path.join(__dirname,file),(err,data)=>{if(err){res.writeHead(404).end();return;}res.writeHead(200,{"Content-Type":types[path.extname(file)] || "application/octet-stream"}).end(data);});
}).listen(4173,"127.0.0.1",()=>console.log("Local: http://127.0.0.1:4173"));
