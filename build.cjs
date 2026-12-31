const fs=require('node:fs')
fs.mkdirSync('build',{recursive:true})
for(const name of ['app.js','style.css','index.html','assets']) fs.cpSync(name,'build/'+name,{recursive:true})
