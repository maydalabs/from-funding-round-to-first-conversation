'use strict';
const fs=require('node:fs');
process.chdir(__dirname);
const read=file=>fs.readFileSync(file,'utf8');
const embed=name=>'data:font/woff2;base64,'+fs.readFileSync('fonts/'+name+'-latin.woff2').toString('base64');
const css=read('style.css').replace('__DM__',()=>embed('dmsans-normal')).replace('__NEWS__',()=>embed('newsreader-italic'));
const js=read('model.js')+'\n\n'+read('app.js')+'\n';
const license=['dmsans','newsreader'].map(font=>read('fonts/'+font+'.txt')).join('\n');
const page=read('template.html').replace('/*CSS*/',()=>css).replace('<!--ART-->',()=>read('art.svg')).replace('/*JS*/',()=>js).replace('</html>',()=>'<!--\n'+license+'\n-->\n</html>');
if(process.argv.includes('--check')) {
  if(page!==read('index.html'))throw Error('Rebuild index.html with node build.cjs');
  console.log('Build matches sources.');
} else fs.writeFileSync('index.html',page);
