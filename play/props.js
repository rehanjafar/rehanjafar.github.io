// Classic canvas script. The baseline is the first row below the sprite.
function prop(c, type, x, y, seed) {
  const size = {sakura:[56,62],tree:[46,56],lamp:[12,35],house:[94,76],
    school:[112,85],lab:[106,80],sign:[24,20],palm:[44,65],bench:[32,17]}[type];
  if (!Array.isArray(size)) return;
  const [W,H] = size, m = W/2, X = Math.round(x)-m, Y = Math.round(y)-H;
  let state = seed | 0;
  function rand(n) {
    state = (Math.imul(state,1664525)+1013904223) >>> 0;
    return Math.floor(state*n/4294967296);
  }
  const ink='39243f', dark='58304c', bark='884650', wood='bd694d', amber='ee9959',
    gold='ffd17a', light='fff2af', cream='ffdda0', blue='484065', teal='407079',
    mint='7eb49b', red='aa464b', tile='df6046';
  const old = c.fillStyle;
  function r(a,b,w,h,k) {
    a=Math.round(a); b=Math.round(b);
    const l=Math.max(0,a), t=Math.max(0,b);
    w=Math.min(W,a+w)-l; h=Math.min(H,b+h)-t;
    if(w>0 && h>0) { c.fillStyle='#'+k; c.fillRect(X+l,Y+t,w,h); }
  }
  function oval(a,b,u,v,k) {
    for(let j=-v;j<=v;j++) {
      const d=Math.floor((u+.45)*Math.sqrt(1-(j/(v+.45))**2));
      r(a-d,b+j,2*d+1,1,k);
    }
  }
  function line(a,b,d,e,w,k) {
    const n=Math.max(1,Math.abs(d-a),Math.abs(e-b));
    for(let i=0;i<=n;i++) r(a+(d-a)*i/n,b+(e-b)*i/n,w,w,k);
  }
  function post(a,b,w,h) {
    r(a,b,w,h,ink); r(a+1,b+1,w-2,h-2,bark);
    r(a+1,b+1,1,h-2,amber);
  }
  if(type==='sakura'||type==='tree') {
    const pink=type==='sakura', f=pink?
      [dark,'923d66','ce527a','f47f99','ffa9ae','ffdbbd',light]:
      [ink,'324754','336354','538745','91b947','ced85e',gold];
    const base=H-1;
    for(const side of [-1,1]) {
      line(m-2,base-8,m+side*10-2,base-3,4,ink);
      line(m-1,base-7,m+side*10-1,base-2,2,bark);
      line(m-2,base-16,m+side*14,base-31,5,ink);
      line(m-1,base-16,m+side*14,base-30,3,bark);
      line(m,base-17,m+side*12,base-29,1,wood);
    }
    for(let j=0;j<26;j++) {
      const a=m-4+Math.round(2*Math.sin(j/5)), w=8+Math.max(0,5-j);
      r(a,base-j,w,1,ink); r(a+1,base-j,w-3,1,bark);
      r(a+1,base-j,2,1,wood); if(j%7<4) r(a+1,base-j,1,1,amber);
      if(j%9<6) r(a+5,base-j,1,1,dark);
    }
    function puff(a,b,u,v) {
      oval(a,b,u,v,f[0]); oval(a,b-1,u-1,v-1,f[1]);
      oval(a-1,b-2,u-2,v-2,f[2]); oval(a-2,b-3,u-3,v-3,f[3]);
      for(let i=0;i<u*3;i++) {
        const dx=rand(2*u-3)-u+2, dy=rand(2*v-3)-v+2;
        if((dx/u)**2+(dy/v)**2>.74) continue;
        const k=Math.min(6,Math.max(1,3+rand(3)-Math.round(2*dy/v+dx/u)));
        r(a+dx-1,b+dy,2+rand(2),2,f[k]);
        if(rand(2)) r(a+dx,b+dy-1,1,1,f[Math.min(6,k+1)]);
      }
      for(let i=0;i<5;i++) r(a-u+3+i*2,b-v+Math.abs(i-3),3,2,f[4+rand(2)]);
    }
    const u=pink?11:9;
    puff(m,H-29,u+3,9);
    puff(m+6,16,u+2,12); puff(m-7,15,u,11);
    puff(W-u-1,H-34,u,10); puff(u,H-35,u,10);
    puff(m+5,H-36,u,9); puff(m-6,H-38,u,9);
    puff(m-1,10,u,10);
    for(let i=0;i<17;i++) r(rand(W),H-4+rand(4),2,1,f[2+rand(4)]);
  } else if(type==='palm') {
    for(let j=64;j>=15;j--) {
      const a=17+Math.round(4*Math.sin((j-15)/14));
      r(a,j,7,1,ink); r(a+1,j,5,1,j%5?bark:dark);
      r(a+1,j,2,1,j%5?wood:amber); r(a+3,j-1,2,1,wood);
    }
    for(const [dx,dy,lift] of [[-12,17,6],[13,16,7],[21,5,10],[-21,6,10],[14,-10,8],[-13,-9,9],[5,-14,6],[-18,13,8],[19,13,8]]) {
      for(let i=20;i>=0;i--) {
        const t=i/20,a=21+dx*t,b=15+dy*t-4*t*(1-t)*lift;
        const h=Math.round(6*Math.sin(t*Math.PI))+(i%4===0?0:2);
        r(a,b,2,h+1,ink); r(a,b,2,h,'316052'); r(a,b,2,Math.ceil(h*.55),'6a9946');
        r(a,b,2,1,i<13?'caca55':'95b846');
      }
    }
    for(const a of [17,22]) { oval(a,18,3,3,ink); oval(a,17,2,2,bark); r(a-1,16,2,1,amber); }
  } else if(type==='lamp') {
    oval(6,9,6,9,'ffb54722'); oval(6,9,5,7,'ffd35a44');
    post(4,14,4,21); post(2,31,8,4); r(1,34,10,1,ink);
    r(2,5,8,10,ink); r(3,6,6,8,amber); r(3,6,5,7,gold);
    r(4,7,3,5,light); r(7,6,1,8,wood);
    r(1,14,10,2,ink); r(2,14,6,1,wood); r(5,0,2,4,ink);
    for(let j=0;j<4;j++) { r(4-j,2+j,4+2*j,1,ink); r(4-j,2+j,j+1,1,j===3?amber:teal); }
  } else if(type==='bench'||type==='sign') {
    const bench=type==='bench';
    if(bench) {
      for(const a of [3,25]) { post(a,1,4,16); r(a-1,16,6,1,ink); }
      r(0,10,32,4,ink); r(1,10,30,2,wood); r(1,10,30,1,gold);
    } else post(9,5,6,15);
    for(const b of bench?[0,4]:[0,5]) {
      const h=bench?5:7;
      r(1,b,W-2,h,ink); r(2,b+1,W-4,h-2,wood); r(2,b+1,W-5,1,gold);
      for(let i=0;i<4;i++) r(3+rand(W-9),b+2,3,1,amber);
      for(const a of [4,W-5]) r(a,b+2,1,1,dark);
    }
    if(!bench) { r(0,1,1,10,ink); r(23,1,1,10,ink); r(6,4,11,3,dark); for(let i=0;i<4;i++) r(13+i,2+i,2,8-i*2,dark); }
  } else {
    const house=type==='house', lab=type==='lab';
    function wall(a,b,w,h,k) {
      r(a,b,w,h,ink); r(a+2,b+1,w-4,h-2,k);
      for(let j=3;j<h-4;j+=4) for(let i=3+rand(5);i<w-8;i+=9)
        r(a+i,b+j,3+rand(4),1,rand(2)?'fff0a633':'52264233');
      r(a+1,b,2,h-2,cream); r(a+w-7,b,6,h-1,'50254466');
      r(a,b,w,4,dark); r(a,b+h-5,w,5,ink); r(a+1,b+h-4,w-2,2,bark);
    }
    function windowPane(a,b,w,h) {
      r(a-1,b-1,w+2,h+2,dark); r(a,b,w,h,ink);
      r(a+1,b+1,w-2,h-2,amber); r(a+1,b+2,w-3,h-4,gold);
      r(a+1,b+2,2,h-5,light); r(a+Math.floor(w/2),b,1,h,bark);
      r(a,b+4,w,1,dark); r(a-2,b+h,w+4,2,bark); r(a-2,b+h,w+3,1,cream);
    }
    function roof(a,b,w,h,s,k) {
      for(let j=0;j<h;j++) {
        const d=Math.round(s*(1-j/(h-1))), l=a+d, n=w-2*d;
        r(l,b+j,n,1,ink); r(l+2,b+j,n-4,1,j%4===3?dark:k);
        if(j%4===0) for(let i=3+(j%8);i<n-5;i+=8) r(l+i,b+j,5,1,lab?mint:amber);
        r(l+1,b+j,2,1,gold);
      }
      r(a,b+h,w,3,ink); r(a+1,b+h,w-3,1,wood);
    }
    if(house) {
      wall(66,5,11,25,red); r(64,3,15,5,ink); r(65,3,13,2,amber);
      wall(6,34,82,42,amber); roof(0,12,94,24,14,red);
      for(const a of [12,69]) {
        r(a-3,45,19,16,teal); windowPane(a,44,13,17);
        r(a-2,64,17,4,bark);
        for(let i=0;i<10;i++) r(a-2+rand(15),60+rand(5),3,2,i<6?'587442':'ff7790');
      }
      wall(29,31,36,45,cream);
      for(let j=0;j<32;j++) {
        const d=Math.floor(j*.7);
        r(m-d,j,2*d+1,1,ink);
        if(d>4) r(m-d+4,j,2*d-7,1,j%4?amber:wood);
        r(m-d,j,3,1,gold); r(m+d-2,j,3,1,tile);
      }
      windowPane(42,19,10,12); roof(26,37,42,6,5,red);
    } else if(lab) {
      wall(4,43,98,37,'d18a72'); roof(0,31,106,13,12,teal);
      for(const a of [11,25,71,85]) windowPane(a,51,10,16);
      wall(34,29,38,51,cream);
      for(let j=0;j<27;j++) {
        const d=Math.floor(Math.sqrt(26*26-(26-j)**2));
        r(m-d,j,2*d+1,1,ink);
        if(d>2) r(m-d+1,j,2*d-2,1,blue);
        r(m-d+1,j,d,1,teal); r(m-d+2,j,Math.floor(d*.4),1,mint);
        r(m-d+1,j,2,1,gold); r(m+Math.floor(d*.45),j,2,1,ink);
      }
      line(53,17,70,5,8,ink); line(54,17,70,6,5,teal); line(54,17,70,6,2,gold);
      line(69,4,76,12,3,ink); line(70,4,77,12,1,amber);
      roof(24,27,58,5,4,teal);
      for(const a of [39,49,59]) windowPane(a,37,7,10);
    } else {
      wall(4,34,104,51,red); roof(0,21,112,14,10,bark);
      r(4,58,104,3,dark); r(4,58,104,1,cream);
      for(const a of [10,23,80,93]) for(const b of [41,63]) windowPane(a,b,9,12);
      wall(36,32,40,53,tile); wall(41,14,30,31,red);
      roof(37,0,38,15,18,blue);
      oval(m,29,11,11,ink); oval(m,29,10,10,amber); oval(m,29,9,9,light);
      for(let i=0;i<12;i++) r(m+8*Math.sin(i*Math.PI/6),29+8*Math.cos(i*Math.PI/6),1,1,bark);
      line(m,29,m-4,26,2,ink); line(m,29,m+3,24,1,ink);
      roof(33,43,46,6,6,red);
    }
    const b=H-23;
    r(m-10,b-2,20,23,dark); r(m-8,b,16,20,teal);
    windowPane(m-6,b+1,12,9); r(m,b+11,1,9,ink); r(m-3,b+14,2,2,gold);
    for(const a of [m-14,m+10]) post(a,b-2,4,23);
    for(let i=0;i<3;i++) { r(m-14-i,H-6+i*2,28+i*2,2,dark); r(m-14-i,H-6+i*2,27+i*2,1,i?wood:cream); }
  }
  c.fillStyle=old;
}
