const SAME=[['炒飯','チャーハン'],['拉麺','ラーメン'],['寿司','すし','鮨'],['餃子','ギョーザ'],['蕎麦','そば'],['饂飩','うどん'],['珈琲','コーヒー'],['お婆','おばあ'],['お爺','おじい']];
const fold=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const canonical=(s:string)=>SAME.reduce((t,words)=>words.slice(1).reduce((u,w)=>u.replaceAll(fold(w),fold(words[0])),t),fold(s));
export function matchesQuery(title:string,productionNo:number,query:string){
  const words=canonical(query).replace(/(#|no\.?)\s+(?=\d)/g,'$1').split(/\s+/).filter(Boolean);
  const text=canonical(title);
  return words.every(word=>{
    const exact=word.match(/^(?:#|no\.?)(\d+)番?$/)||word.match(/^(\d+)番$/);
    if(exact)return productionNo===Number(exact[1]);
    return text.includes(word)||String(productionNo).includes(word);
  });
}
