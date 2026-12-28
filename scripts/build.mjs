import {cpSync,mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';import {join,dirname,relative} from 'node:path';import {spawnSync} from 'node:child_process';import {createHash} from 'node:crypto';
import {root,files,publicFiles,localReferences,moduleGraph} from './project-files.mjs';
const out=join(root,'dist'),modules=moduleGraph('src/main.js'),version=JSON.parse(readFileSync('package.json')).version;
for(const file of modules){const result=spawnSync(process.execPath,['--check',file],{stdio:'inherit'});if(result.status!==0)process.exit(result.status??1);}
rmSync(out,{recursive:true,force:true});mkdirSync(out);
for(const file of new Set([...publicFiles.map(f=>join(root,f)),...modules,join(root,'vendor/LICENSE-three.txt')])){const target=join(out,relative(root,file));mkdirSync(dirname(target),{recursive:true});if(file.endsWith('.js'))writeFileSync(target,readFileSync(file,'utf8').replace(/((?:from\s*|import\s*\(?\s*)['"])(\.[^'"]+)(['"])/g,(_,a,ref,b)=>a+ref+'?v='+version+b));else if(file.endsWith('index.html'))writeFileSync(target,readFileSync(file,'utf8').replace(/((?:src|href)=['"])([^'"]+\.(?:js|css))(['"])/g,(_,a,ref,b)=>a+ref+'?v='+version+b));else cpSync(file,target);}
writeFileSync(join(out,'.nojekyll'),'');writeFileSync(join(out,'CNAME'),'voxel.leolune.fun\n');
const manifest=files(out).sort().map(file=>{if(/\.(?:html|js|css)$/.test(file))localReferences(file);const data=readFileSync(file);return {path:relative(out,file),bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')};});
const bytes=manifest.reduce((n,f)=>n+f.bytes,0);writeFileSync(join(out,'release.json'),JSON.stringify({version,files:manifest},null,2)+'\n');
console.log('Static release verified: '+manifest.length+' files, '+(bytes/1024/1024).toFixed(2)+' MiB. No installed dependencies or backend required.');
