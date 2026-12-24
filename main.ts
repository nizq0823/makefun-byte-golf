import s from"fs"
let d=/\d/,z=/^0+/;
let e="/input/",o="/output/",[f]=s.readdirSync(e);
let r=(s.readFileSync(e+f)+"").split`\n`;r.pop();
let k=t=>t.split`\t`[1]??"",h=c=>d.test(c),v=t=>t.replace(z,"");
r.sort((a,b)=>{let i=0,j=0,m=(a=k(a)).length,n=(b=k(b)).length;
for(;i<m&&j<n;){let x=a[i],y=b[j];
if(h(x)&&h(y)){let p=i,q=j;while(h(a[i]))i++;while(h(b[j]))j++;
let u=v(a.slice(p,i)),w=v(b.slice(q,j));if(u!=w)return u.length-w.length||(u<w?-1:1)}
else if(x!=y)return x<y?-1:1;else i++,j++}
return(i<m)-(j<n)});
s.mkdirSync(o,{recursive:true});s.writeFileSync(o+f.replace(/\.in$/,".out"),r.join`\n`+"\n")
