// Classic canvas sprite renderer. The anchor is midway below the last pixel.
function actor(c,x,y,dir,moving,bike,t,kind) {
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const phase = moving ? Math.floor(t * (bike ? 10 : 8)) & 3 : 0;
  const step = [0,1,0,-1][phase], bob = Math.abs(step);
  const kid = kind === 'kid', dad = kind === 'dad', friend = kind === 'friend';
  const colors = {
    '#':'#151426', W:'#fff7db', S:'#c2cde0', G:'#77849f', B:'#1764ce', C:'#52dfff',
    a:'#ff9331', o:'#ce4924', h:'#ffcf59', m:'#94fff2', r:'#ef5150',
    f:friend?'#ffbb89':kid?'#d98a58':'#b96843',
    s:friend?'#c26a4c':kid?'#a94e32':'#783728',
    l:friend?'#ffdbab':kid?'#ffb881':'#e29460',
    H:friend?'#672d32':dad?'#372638':'#100f1b',
    J:friend?'#ba5141':dad?'#938092':'#373348',
    D:friend?'#225866':kid?'#ae3927':dad?'#3d436c':'#202030',
    T:friend?'#23998f':kid?'#f77934':dad?'#565f99':'#303043',
    L:friend?'#78eac4':kid?'#ffda62':dad?'#91abdb':'#535568',
    p:'#303854', q:'#526183', k:'#753d2b', K:'#bf6939', A:'#ffc368'
  };
  c.save();
  c.translate(Math.round(x),Math.round(y)-26);
  if(dir === 'left') c.scale(-1,1);
  function box(u,v,w,d,key) {
    c.fillStyle=colors[key];
    c.fillRect(u-9,v,w,d);
  }
  function art(u,v,rows) {
    rows.forEach((row,j)=>{
      for(let i=0,end;i<row.length;i=end) {
        end=i+1;
        while(row[end]===row[i]) end++;
        if(row[i]!=='.') box(u+i,v+j,end-i,1,row[i]);
      }
    });
  }
  function legs(animal) {
    for(let i=0;i<2;i++) {
      const stride=i?-step:step;
      const u=(i?10:4)+(side?stride:0);
      const v=20-(stride>0?1:0);
      art(u,v,animal ? ['.##.','.##.','.aa.','.aa.','.###','####'] :
        ['####','#qp#','#pp#','#pp#','####','#SS#']);
    }
  }
  function pack(u,v) {
    art(u,v,['..####..','.######.','#KAAKKk#','#KKKKKk#','#kkAAkk#','#Kkkkkk#','.######.']);
  }
  function animal() {
    const goose=kind==='goose';
    legs(true);
    if(goose) {
      art(2,15-bob,['.....####....','##.##WWWW##..','#S#WWWWWWWW#.','.#WWWWSSWWWS#',
        '.#SWWSSSWWWS#','..#SSSSWWWSS#','...#########.']);
      art(side?10:5,6-bob,side?['.####...','#WWWW#..','#WWW##..','#WWWaa##','#SWW#hh#',
        '.#WW####','.#WW#...','.#WW#...','.#WW#...','.#WW#...','.#WS#...'] :
        ['..####..','.#WWWW#.',back?'#SWWWWW#':'#W#WW#W#',
         back?'#SWWWWW#':'#WaaaaW#',back?'.#SSSS#.':'.#ahha#.','..####..','..#WW#..','..#WW#..','..#WW#..','..#WW#..']);
      if(back) art(6,17-bob,['#WWWW#','.#SS#.','..##..']);
    } else {
      const tail=['..##..','.#Wh#.','#WWh#.', '#hha#.','#aaa#.','.#ao#.', '.#aoo#','..#oo#','...##.'];
      art(0,10-bob,tail);
      art(3,14-bob,['..########..','.#haaaaaao#.','#haaaaaaaao#','#aaahWWhaao#',
        '#oaaWWWWaoo#','.#ooSWWSoo#.','..########..']);
      if(back) art(5,13-bob,tail);
      art(side?5:2,4-bob,side?[
        '.#.....#.....','.#h#..#h#....','.#ah##ha#....','.#aohaaaa#...','.#ahhaaaha#..',
        '#aaaaaamaa#..','#oaaWaaa#a#..','#oaWWWaa#a###','.#WWWWWWWW##.','..#SWWWWWS#..','...#######...'
      ]:[
        '.#..........#.','.#h#......#h#.','.#ah#....#ha#.','.#aoh####hoa#.','.#aoahhhhaoa#.',
        '#haaahaahaaah#',
        back?'#aaaaaaaaaaaa#':'#aaaahmmhaaaa#',
        back?'#oaaaaaaaaaao#':'#Wa##ahha##aW#',
        back?'#oaaaaaaaaaao#':'#WW#mWaWm#WWW#',
        back?'.#ooaaaaaaoo#.':'.#WWWW##WWWW#.',
        back?'..#oooooooo#..':'..#SWWWWWWS#..','...########...'
      ]);
      box(1,6+Math.round(Math.sin(t*4)),1,1,'m');
      box(16,11-bob,1,1,'h');
    }
  }
  function cycle() {
    const wheel=['..####..','.#GSSG#.','#G....G#','#S.##.S#','#S.##.S#','#G....G#','.#GSSG#.','..####..'];
    if(side) {
      art(0,18,wheel); art(10,18,wheel);
      for(const u of [4,14]) {
        box(u+[-2,0,1,0][phase],22+[0,-2,0,1][phase],1,1,'G');
      }
      art(3,15,['..####...####','...BB.....G..','...#B....BB..','..BCBBBBBCB..',
        '.BC..B..B.B..','BC...BBB..CB.','BBBBBBB....B.','.....##......']);
    } else {
      art(7,17,['.##.','#GG#','#GG#','#GG#','#GG#','#GG#','#GG#','#GG#','.##.']);
      box(5,21,8,1,'G');
    }
    for(let i=0;i<2;i++) {
      const sign=i?1:-1;
      const u=side?8+sign*[2,0,-2,0][phase]:i?10:4;
      const v=20+sign*step*2;
      box(u,16,4,v-15,'#'); box(u+1,16,2,v-15,'p');
      art(u,v,['####','#SS#','####']);
    }
    if(!side) art(3,15,['############','..GGGBBGGG..','....#CC#....','....#BB#....',
      back?'....#rr#....':'....#WW#....','....#BB#....','....#GG#....']);
  }
  function human() {
    const lift=bike?0:bob, top=(kid&&!bike?4:1)-lift;
    const body=top+11;
    if(!bike) legs(false);
    if(side) pack(1,body);
    art(3,body,['..########..','.#LLTTTTLL#.','#DTDDTTDDTD#','#DTWDTTDWTD#',
      '#DTWTTTTWTD#','#DDTTTTTTDD#','#DDDDDDDDDD#','.##########.']);
    if(!side && !back) {
      box(5,body+1,1,5,'K'); box(12,body+1,1,5,'K');
    }
    if(bike) cycle();
    if(back) pack(5,body+1);
    for(let i=0;i<2;i++) {
      if(side && !i) continue;
      const swing=i?step:-step;
      const u=side?6-swing*2:i?13:1;
      if(bike && side) art(7,body+1,['####.....','#LTT####.','#DTTTTTf#','.#######.']);
      else art(u,body+1+(bike?0:kid?Math.min(0,swing):swing),bike?['.##.','#LT#','#DT#','#ff#','.##.']:
        ['.##.','#LT#','#DT#','#DT#','#DD#','#fs#','.##.']);
    }
    art(2,top,[
      '....######....','..##HHHHHH##..','.#HHJJJHHHHH#.','#HHJHHHHHJHHH#',
      '#HHHHHHHHHHHH#',
      back?'#HHHHHHHHHHHH#':side?'#HHHHHHHfffl#.':'#HHHHffHHffHH#',
      back?'#HHHHHHHHHHHH#':side?'#HHHHHfffflf#.':'#HHffffffflHH#',
      back?'#HHHHHHHHHHHH#':side?'.#HHsfflff#f#.':'#sf##ffff##fs#',
      back?'.#HHHHHHHHHH#.':side?'.#HHsfffff#fl#':'#sf##ffff##fs#',
      back?'..#HHHHHHHH#..':side?'..#Hssffffff#.':'.#sffflfflfs#.',
      back?'...##HHHH##...':side?'...##ssffff#..':'..#ssffffss#..',
      '....######....'
    ]);
    if(dad && !back) art(side?9:5,top+9,side?['.HHHH#','HHssH#']:['.HHHHHH.','HHHssHHH']);
    if(kid) art(2,top+1,['..##########..','.#aaaaahhaaa#.','#oooooooooooo#',back?'#oo#HHHHH#ooo#':'#hhhhhhhhhhhh#']);
  }
  if(kind==='goose'||kind==='fox') animal();
  else human();
  c.restore();
}
