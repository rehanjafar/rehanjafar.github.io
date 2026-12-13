function backdrop(c, w, h, t) {
  var floor = Math.floor, round = Math.round, sin = Math.sin;
  var sea = round(h * .73), depth = h - sea, unit = h / 120;
  var sx = round(w * .67), sy = round(h * .485), radius = round(h * .127);
  var seed = 38271;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function box(x, y, a, b, color) {
    c.fillStyle = color;
    c.fillRect(round(x), round(y), round(a), round(b));
  }
  function wash(y, size, stops) {
    var g = c.createLinearGradient(0, y, 0, y + size);
    stops.forEach(function (color, i) { g.addColorStop(i / (stops.length - 1), color); });
    box(0, y, w, size, g);
  }
  c.save();
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  wash(0, sea, ['#312960','#764480','#cd6086','#ff8b76','#ffbd76','#ffe69c']);
  var glow = c.createRadialGradient(sx, sy, 0, sx, sy, radius * 5);
  glow.addColorStop(0, '#fffbb8');
  glow.addColorStop(.24, '#ffdf7dcc');
  glow.addColorStop(.55, '#ff95604d');
  glow.addColorStop(1, '#ff805000');
  box(0, 0, w, sea, glow);
  for (var i = 0; i < w / 11; i++) {
    box(rand()*w, rand()*sea*.32, 1, 1, '#ffdeb678');
  }
  for (var j = -radius; j <= radius; j++) {
    var span = floor(Math.sqrt(radius*radius - j*j));
    box(sx-span, sy+j, 2*span+1, 1, j < 0 ? '#fffed0' : j < radius*.6 ? '#fff6a1' : '#ffe083');
  }

  // Broken ribbons with stepped, sunlit undersides.
  function cloud(x, y, length, thick, high) {
    var shade = high ? '#9e5284' : '#ed777d';
    var rim = high ? '#ff987f' : '#ffca90';
    for (var k = 0; k < 17; k++) {
      var p = rand(), a = length * (.06 + rand()*.27);
      var b = 1 + floor(thick * sin(p*Math.PI) * rand());
      box(x+p*length-a/2, y-b, a, b, shade);
      if (b > 2) box(x+p*length-a/2, y-b, a*.68, 1, high ? '#ba5e89' : '#ff9982');
    }
    box(x, y-1, length, 1, high ? '#e9778b' : '#ffab83');
    for (k = 0; k < 8; k++)
      box(x+rand()*length*.9, y+floor(rand()*3), length*(.05+rand()*.32), 1, rim);
  }
  cloud(-.07*w, h*.19, w*.39, 10*unit, true);
  cloud(.78*w, h*.14, w*.29, 8*unit, true);
  cloud(.43*w, h*.28, w*.18, 4*unit, false);
  cloud(.73*w, h*.39, w*.36, 8*unit, false);
  cloud(-.04*w, h*.45, w*.32, 6*unit, false);
  cloud(.48*w, h*.55, w*.17, 3*unit, false);
  for (i = 0; i < 32; i++) {
    var cy = sea*(.36+rand()*.56);
    box(rand()*w, cy, 3+rand()*w*.085, 1, cy < sy ? '#ffb49499' : '#ffe29aad');
  }

  wash(sea, depth, ['#fa967c','#ac6087','#66467d','#323263']);
  // Haze softens successive rows. Leave the sun a low gap on the waterfront.
  for (var layer = 0; layer < 3; layer++) {
    seed = 7211 + layer*367;
    for (var x = -2; x < w;) {
      var bw = round((3+rand()*6+layer)*unit);
      var d = Math.abs(x-sx)/h;
      var peak = Math.exp(-Math.pow((x/w-.46)*10, 2));
      var bh = round(unit*(3 + rand()*(9+peak*24+6*sin(x/w*11+1)**2)) *
        [ .65, 1, .55 ][layer] * Math.min(1, .28+d*3));
      var y = sea-bh;
      var ink = ['#b05b78','#603b68','#302952'][layer];
      if (d < .34) ink = ['#ec8374','#aa5269','#66365a'][layer];
      box(x, y, bw, bh, ink);
      if (rand() < .55) box(x+1, y-2, bw-2, 2, ink);
      if (rand() < .17) box(x+2, y-5, 1, 5, ink);
      box(x+(x<sx ? bw-1 : 0), y, 1, bh, '#ffae804d');
      for (var row = y+2; row < sea-1; row += 3)
        for (var col = x+1; col < x+bw-1; col += 3)
          if (rand() < .21) box(col, row, 1, 1, rand()<.45 ? '#ffc283' : '#da8296');
      for (j = 0; j < bh*.52; j+=2)
        box(x+sin(j*4+t*2)*2, sea+j, bw, 1, '#38244f66');
      x += bw + floor(rand()*4);
    }
  }

  // CN Tower, observation deck and Rogers Centre roof.
  var tx = round(w*.345-Math.max(0,arguments[4]||0)*.27), dark = '#282346';
  function tower(offset, half, height, color) {
    var r = round(half*unit);
    box(tx-r, sea-round(offset*unit), r*2+1, height*unit, color);
  }
  tower(76, 0, 31, dark);
  tower(64, 1, 4, dark);
  tower(58, 1, 12, dark);
  tower(50, 3, 2, dark);
  tower(48, 5, 4, dark);
  tower(47, 5, 1, '#c37383');
  tower(44, 4, 2, dark);
  tower(42, 2, 2, dark);
  for (j = 1; j <= round(41*unit); j++) {
    var leg = floor(unit*(1.25+4*Math.pow(1-j/(41*unit), 3)));
    box(tx-leg, sea-j, leg*2+1, 1, dark);
    box(tx+leg, sea-j, 1, 1, '#a25874');
  }
  tower(76, 0, 1, sin(t*3)>.45 ? '#fff0b6' : '#fa6973');
  for (j = 0; j < 9*unit; j++) {
    var roof = round(19*unit*Math.sqrt(1-(j/(9*unit))**2));
    box(tx-22*unit-roof, sea-1-j, roof*2, 1, dark);
    box(tx-22*unit+roof-2, sea-1-j, 2, 1, '#cd7482');
  }

  seed = 814;
  for (i = 0; i < w*depth/37; i++) {
    var ry = floor(rand()*depth);
    box(rand()*w, sea+ry, 1+rand()*(4+ry*.4), 1,
        rand()<.5 ? '#29255155' : '#f59bb550');
  }
  for (i = 0; i < w/9; i++) {
    x = rand()*w;
    box(x, sea-2, 1+rand()*2, 1, '#ffce8c');
    for (j = 0; j < 5; j++)
      box(x+sin(j*7+t*2+x)*2, sea+rand()*depth*.55, 1+rand()*3, 1, '#ffad766e');
  }
  for (j = 0; j < depth; j++) {
    var f = j/depth, spread = radius*(.85+f*1.65);
    for (i = 0; i < 9; i++) {
      var drift = (rand()+rand()-1)*spread;
      var len = 1+rand()*(5+f*10);
      var pulse = sin(t*2.5+rand()*30);
      x = sx+drift+3*pulse-len/2;
      box(x, sea+j, len, 1, Math.abs(drift)<spread*.38 && pulse>f-.8 ?
        (pulse>.55 ? '#fff9bc' : '#ffcc77') : '#ff886983');
      if (pulse>.994 && i===0 && j>2) {
        box(x-2, sea+j, 5, 1, '#fffed9');
        box(x, sea+j-1, 1, 3, '#fffed9');
      }
    }
  }
  c.restore();
}
