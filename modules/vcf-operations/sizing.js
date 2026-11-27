function sizeOperations(objects,metrics,headroom){
 if(!Number.isSafeInteger(objects)||objects<1||!Number.isSafeInteger(metrics)||metrics<1||!Number.isFinite(headroom)||headroom<0||headroom>=100) throw Error("Invalid inputs");
 const factor=1-headroom/100, results=[];
 for(const [name,cpu,ram,so,sm,max,mo,mm,co,cm] of profiles){
 for(let n=1;n<=max;n++){
 const o=Math.floor(Math.min(n===1?so:n*mo,co)*factor);
 const m=Math.floor(Math.min(n===1?sm:n*mm,cm)*factor);
 if(objects<=o&&metrics<=m) results.push({name,n,cpu:n*cpu,ram:n*ram,o,m});
 }}
 return results.sort((a,b)=>a.cpu-b.cpu||a.ram-b.ram||a.n-b.n);
}