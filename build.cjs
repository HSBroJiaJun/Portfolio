const fs = require('fs');
const path = require('path');
const vm = require('vm');
new vm.Script(fs.readFileSync('main.js', 'utf8'));
const html = fs.readFileSync('index.html', 'utf8');
const keys = [...html.matchAll(/data-key="([^"]+)"/g)].map(m=>m[1]);
const data = fs.readFileSync('main.js','utf8').split('const projects = ')[1].split('// ─── Media Carousel')[0];
const projects = vm.runInNewContext('(' + data.trim().replace(/;$/, '') + ')');
if(keys.length !== 4 || keys.some(k=>!projects[k])) throw new Error('Project mismatch');
for(const match of html.matchAll(/data-slides='([\s\S]*?)'/g)) {
 for(const slide of JSON.parse(match[1])) if(slide.type === 'img' && !fs.existsSync(slide.src)) throw new Error('Missing asset: '+slide.src);
}
fs.mkdirSync('dist', {recursive:true});
for(const name of ['index.html','styles.css','main.js','image']) fs.cpSync(name, path.join('dist',name), {recursive:true});
console.log('Validated 4 project entries, JavaScript syntax and media assets. Static build ready.');
