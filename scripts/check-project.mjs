import {relative} from 'node:path';import {files,root,localReferences,moduleGraph,publicFiles} from './project-files.mjs';
for(const file of [...files('src'),...files('tests'),...files('dev'),...publicFiles].filter(f=>/\.(?:js|mjs|html|css)$/.test(f)))localReferences(file);
const runtime=moduleGraph('src/main.js'),retained=new Set([...runtime,...files('tests').flatMap(f=>f.endsWith('.js')?moduleGraph(f):[]),...files('dev').flatMap(f=>f.endsWith('.html')?moduleGraph(f):[])]);
const unused=files('src').filter(f=>f.endsWith('.js')&&!retained.has(root+'/'+f));if(unused.length)throw Error('Unreferenced source modules: '+unused.join(', '));
console.log('Project references verified: '+runtime.filter(f=>relative(root,f).startsWith('src/')).length+' runtime modules; no orphan source or broken local links.');
