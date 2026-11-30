/* 경량 QR 생성기 (Byte 모드, ECC-M, 버전 1~10) */
const QRGen=(function(){
const EC={1:[10,[[1,16]]],2:[16,[[1,28]]],3:[26,[[1,44]]],4:[18,[[2,32]]],5:[24,[[2,43]]],6:[16,[[4,27]]],7:[18,[[4,31]]],8:[22,[[2,38],[2,39]]],9:[22,[[3,36],[2,37]]],10:[26,[[4,43],[1,44]]]};
const AL={1:[],2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34],7:[6,22,38],8:[6,24,42],9:[6,26,46],10:[6,28,50]};
const EXP=new Array(512),LOG=new Array(256);
(function(){let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]})();
const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
function rsGen(n){let g=[1];for(let i=0;i<n;i++){let ng=new Array(g.length+1).fill(0);for(let j=0;j<g.length;j++){ng[j]^=g[j];ng[j+1]^=mul(g[j],EXP[i])}g=ng}return g}
function rsEnc(data,n){const g=rsGen(n);let r=new Array(n).fill(0);for(const d of data){const f=d^r[0];r.shift();r.push(0);for(let i=0;i<n;i++)r[i]^=mul(g[i+1],f)}return r}
function utf8(s){return Array.from(new TextEncoder().encode(s))}
function build(text){
  const bytes=utf8(text);let ver=0;
  for(let v=1;v<=10;v++){const cap=EC[v][1].reduce((a,[c,d])=>a+c*d,0);const cc=v<10?8:16;if(4+cc+bytes.length*8<=cap*8){ver=v;break}}
  if(!ver)throw new Error('URL이 너무 깁니다');
  const [ecn,groups]=EC[ver],cap=groups.reduce((a,[c,d])=>a+c*d,0),cc=ver<10?8:16;
  let bits=[];const put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push((v>>i)&1)};
  put(4,4);put(bytes.length,cc);bytes.forEach(b=>put(b,8));
  put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);
  let data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));
  for(let p=0;data.length<cap;p++)data.push(p%2?0x11:0xEC);
  let blocks=[],k=0;groups.forEach(([c,d])=>{for(let i=0;i<c;i++){const b=data.slice(k,k+d);k+=d;blocks.push({d:b,e:rsEnc(b,ecn)})}});
  let fin=[];const maxD=Math.max(...blocks.map(b=>b.d.length));
  for(let i=0;i<maxD;i++)blocks.forEach(b=>{if(i<b.d.length)fin.push(b.d[i])});
  for(let i=0;i<ecn;i++)blocks.forEach(b=>fin.push(b.e[i]));
  const size=ver*4+17,m=[],fn=[];for(let i=0;i<size;i++){m.push(new Array(size).fill(0));fn.push(new Array(size).fill(false))}
  const set=(x,y,d)=>{m[y][x]=d?1:0;fn[y][x]=true};
  for(let i=0;i<size;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=size||y>=size)continue;const d=Math.max(Math.abs(dx),Math.abs(dy));set(x,y,d!=2&&d!=4)}};
  finder(3,3);finder(size-4,3);finder(3,size-4);
  const al=AL[ver];for(let i=0;i<al.length;i++)for(let j=0;j<al.length;j++){if((i==0&&j==0)||(i==0&&j==al.length-1)||(i==al.length-1&&j==0))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(al[i]+dx,al[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}
  const drawFormat=mask=>{const d=(0<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>(b>>i)&1;
    for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
    for(let i=0;i<8;i++)set(size-1-i,8,g(i));for(let i=8;i<15;i++)set(8,size-15+i,g(i));set(8,size-8,1)};
  drawFormat(0);
  if(ver>=7){let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>11)*0x1f25);const b=(ver<<12)|r;for(let i=0;i<18;i++){const bt=(b>>i)&1,a=size-11+i%3,c=Math.floor(i/3);set(a,c,bt);set(c,a,bt)}}
  let all=[];fin.forEach(b=>{for(let i=7;i>=0;i--)all.push((b>>i)&1)});
  let idx=0;for(let right=size-1;right>=1;right-=2){if(right==6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)==0,y=up?size-1-vert:vert;if(!fn[y][x]){m[y][x]=idx<all.length?all[idx]:0;idx++}}}
  const MF=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2==0,(x,y)=>x*y%2+x*y%3==0,(x,y)=>(x*y%2+x*y%3)%2==0,(x,y)=>((x+y)%2+x*y%3)%2==0];
  const applyMask=k=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!fn[y][x]&&MF[k](x,y))m[y][x]^=1};
  const penalty=()=>{let p=0;for(let y=0;y<size;y++){let run=1;for(let x=1;x<size;x++){if(m[y][x]==m[y][x-1]){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
    for(let x=0;x<size;x++){let run=1;for(let y=1;y<size;y++){if(m[y][x]==m[y-1][x]){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
    for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){const c=m[y][x];if(c==m[y][x+1]&&c==m[y+1][x]&&c==m[y+1][x+1])p+=3}
    const pat=[1,0,1,1,1,0,1,0,0,0,0],pat2=[0,0,0,0,1,0,1,1,1,0,1];
    for(let y=0;y<size;y++)for(let x=0;x<=size-11;x++){let a=true,b=true,c=true,d=true;for(let k=0;k<11;k++){if(m[y][x+k]!=pat[k])a=false;if(m[y][x+k]!=pat2[k])b=false;if(m[x+k][y]!=pat[k])c=false;if(m[x+k][y]!=pat2[k])d=false}p+=40*(a+b+c+d)}
    let dark=0;m.forEach(r=>r.forEach(v=>dark+=v));p+=Math.floor(Math.abs(dark*20-size*size*10)/(size*size))*10;return p};
  let best=0,bp=1e9;for(let k=0;k<8;k++){applyMask(k);drawFormat(k);const p=penalty();if(p<bp){bp=p;best=k}applyMask(k)}
  applyMask(best);drawFormat(best);return m}
function draw(canvas,text,scale){const m=build(text),q=4,n=m.length+q*2,s=scale||8;canvas.width=canvas.height=n*s;const c=canvas.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,n*s,n*s);c.fillStyle='#000';m.forEach((r,y)=>r.forEach((v,x)=>{if(v)c.fillRect((x+q)*s,(y+q)*s,s,s)}))}
return{build,draw}})();
if(typeof module!=='undefined')module.exports=QRGen;
