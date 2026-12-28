import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {resolve,dirname,relative,join} from 'node:path';
export const root=resolve('.');
export const publicFiles=['index.html','style.css','voxel-ui.css','menu.css','assets/voxel-pixel.woff','assets/brand/voxel-wordmark.webp','assets/brand/voxel-x.webp'];
export function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);}
export function localReferences(file){
 const text=readFileSync(file,'utf8');
 const patterns=file.endsWith('.html')?[/\b(?:src|href)=["']([^"']+)["']/g,/(?:from\s*|import\s*\(?\s*)['"](\.[^'"]+)['"]/g]:file.endsWith('.css')?[/url\(['"]?([^'"\)]+)/g]:[/(?:from\s*|import\s*\(?\s*)['"](\.[^'"]+)['"]/g];
 return patterns.flatMap(pattern=>[...text.matchAll(pattern)].map(m=>m[1])).filter(ref=>! /^(?:[a-z]+:|#|\/\/)/i.test(ref)).map(ref=>{
  const path=resolve(dirname(file),ref.split(/[?#]/)[0]);if(relative(root,path).startsWith('..'))throw Error('Reference outside project: '+file+' → '+ref);if(!existsSync(path))throw Error('Missing reference: '+file+' → '+ref);return path;
 });
}
export function moduleGraph(entry){const seen=new Set();function visit(file){file=resolve(file);if(seen.has(file))return;seen.add(file);for(const ref of localReferences(file))if(ref.endsWith('.js'))visit(ref);}visit(entry);return [...seen];}
