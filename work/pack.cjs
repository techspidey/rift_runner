const fs=require('fs'),root='rift-runners/dist/';
const text=f=>fs.readFileSync(root+f,'utf8');
const embed=f=>'data:image/png;base64,'+fs.readFileSync(root+f).toString('base64');
const html=text('index.html').replace('<link rel="preload" href="sky.png" as="image">','')
.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+text('style.css').replace('sky.png',()=>embed('sky.png'))+'</style>')
.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+text(f).replace(/(worlds|rogues)\.png/g,f=>embed(f))+'</script>');
fs.writeFileSync('outputs/Rift-Rush.html',html);console.log(html.length);


