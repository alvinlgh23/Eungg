/**
 * Font subsetting: fonts-src/*.ttf -> public/fonts/*.ttf. Run: npm run subset:fonts
 *
 * The shipped faces carried ~1050 glyphs each to render a few dozen Latin characters, and a third
 * of every file was a GPOS table the page has no use for. That table was also the source of the
 * `unsupported GPOS/GSUB table LookupType` lines troika logged while parsing the 3D-text font.
 */
import {readFileSync,writeFileSync} from 'node:fs';
import subsetFont from 'subset-font';

const ascii=Array.from({length:0x7f-0x20},(_,i)=>String.fromCharCode(0x20+i)).join('');
/** The wordmark is all that is set in Nunito 900; a–z and a period survive any rename of it. */
const BRAND='abcdefghijklmnopqrstuvwxyz.';
/**
 * The UI chrome and the English dialogue. Printable ASCII covers every label and any copy edit;
 * the rest are the typographic marks the copy actually uses. Korean, Japanese and Chinese never
 * reach this face — globals.css hands them to system stacks, as does the language selector.
 */
const UI=ascii+'’‘“”…×·–—↗';
/** Troika renders only the sticky note (`later.` / `still later.` / `tomorrow.`) and the `e.` marks. */
const ROOM='abcdefghijklmnopqrstuvwxyz0123456789 .,’';

/** numGlyphs from maxp, for the before/after report. */
function glyphCount(b:Buffer){
 const n=b.readUInt16BE(4);
 for(let i=0;i<n;i++){const o=12+i*16;if(b.toString('latin1',o,o+4)==='maxp')return b.readUInt16BE(b.readUInt32BE(o+8)+4);}
 return NaN;
}
const kb=(n:number)=>`${(n/1024).toFixed(1)} kB`;
let before=0,after=0;
for(const [file,text] of [['nunito-900',BRAND],['nunito-sans-400',UI],['nunito-sans-600',ROOM]] as const){
 const src=readFileSync(`fonts-src/${file}.ttf`);
 // keepFeatures [] drops every layout feature; GPOS/GSUB then carry nothing, so they go entirely.
 const out=Buffer.from(await subsetFont(src,text,{keepFeatures:[],noHinting:true,dropTables:['GPOS','GSUB']}));
 writeFileSync(`public/fonts/${file}.ttf`,out);
 before+=src.length;after+=out.length;
 console.log(`${file.padEnd(17)} ${kb(src.length).padStart(9)} ${String(glyphCount(src)).padStart(5)} glyphs  ->  ${kb(out.length).padStart(8)} ${String(glyphCount(out)).padStart(4)} glyphs`);
}
console.log(`\ntotal ${kb(before)} -> ${kb(after)}  (${(100-after/before*100).toFixed(0)}% smaller)`);
