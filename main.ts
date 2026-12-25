import{existsSync as E,mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from"fs";
// Reverse each line's bytes, then flip each multi-byte UTF-8 group back:
// net effect is reversal by Unicode code points, done entirely on bytes.
const d=E("/input")?"/input":"input",o=d=="/input"?"/output":"output",f=D(d)[0],b=R(d+"/"+f),n=b.length,x=n&&b[n-1]!=10?1:0,a=Buffer.alloc(n+x);
b.copy(a);if(x)a[n]=10;
let s=0;
for(let i=0;i<a.length;i++){
 if(a[i]!=10)continue;
 for(let l=s,r=i-1;l<r;l++,r--){let t=a[l];a[l]=a[r];a[r]=t}
 for(let j=s;j<i;j++){
  if((a[j]&192)!=128)continue;
  let k=j;while((a[k]&192)==128)k++;
  for(let l=j,r=k;l<r;l++,r--){let t=a[l];a[l]=a[r];a[r]=t}
  j=k;
 }
 s=i+1;
}
M(o,{recursive:true});W(o+"/"+f.replace(/\.in$/,".out"),a);
