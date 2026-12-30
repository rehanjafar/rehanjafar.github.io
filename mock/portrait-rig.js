/**
 * Depth-aware portrait puppet for the front-facing studio render.
 * Does not read camera, sensor, or user data. Head and eye displacement
 * taper to zero before the laptop, keeping the entry portal stationary.
 * The static source image should remain available as a GPU-free fallback.
 */
export async function createPortraitRig(canvas, img) {
  if (!canvas || !img) return null;
  try { if (!img.complete || !img.naturalWidth) await img.decode(); } catch { return null; }
  if (!img.naturalWidth) return null;
  const gl = canvas.getContext('webgl', {
    alpha:true, antialias:false, premultipliedAlpha:true,
    preserveDrawingBuffer:false, depth:false, stencil:false, powerPreference:'low-power'
  });
  if (!gl) return null;
  const shaders = [], buffers = [], textures = [];
  let program, raf=0, disposed=false, observer, currentX=0, currentY=0, targetX=0,targetY=0;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  let loc, ready=false;
  function clear() {
    disposed=true;
    cancelAnimationFrame(raf); raf=0; observer?.disconnect();
    mq.removeEventListener?.('change',onMotion);
    canvas.removeEventListener('webglcontextlost',onLost);
    if(loc) gl.useProgram(null);
    textures.forEach(t=>gl.deleteTexture(t)); buffers.forEach(b=>gl.deleteBuffer(b));
    if(program) gl.deleteProgram(program); shaders.forEach(s=>gl.deleteShader(s));
  }
  function onLost() { clear(); canvas.hidden=true; }
  function onMotion(){if(mq.matches){targetX=0;targetY=0;currentX=0;currentY=0;} schedule();}
  function schedule(){if(!disposed&&!raf&&ready)raf=requestAnimationFrame(draw);}
  function draw(){
    raf=0;if(disposed || !canvas.clientWidth || !canvas.clientHeight)return;
    const dpr=Math.min(devicePixelRatio||1,1.6);
    const w=Math.max(1,Math.min(1600,Math.round(canvas.clientWidth*dpr)));
    const h=Math.max(1,Math.min(1900,Math.round(canvas.clientHeight*dpr)));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}
    const dx=targetX-currentX,dy=targetY-currentY;
    currentX=Math.abs(dx)<.004?targetX:currentX+dx*.18;
    currentY=Math.abs(dy)<.004?targetY:currentY+dy*.18;
    gl.uniform2f(loc,currentX,currentY);
    gl.drawArrays(gl.TRIANGLES,0,6);
    if(currentX!==targetX||currentY!==targetY)schedule();
  }
  try {
    const shader=(type,source)=>{const s=gl.createShader(type);if(!s)throw Error('shader');shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('compile');return s};
    const vert=shader(gl.VERTEX_SHADER,`
      attribute vec2 xy; varying vec2 uv;
      void main(){uv=vec2(xy.x,1.-xy.y);gl_Position=vec4(xy*2.-1.,0.,1.);}
    `);
    const frag=shader(gl.FRAGMENT_SHADER,`
      precision highp float; uniform sampler2D portrait;
      uniform vec2 pose; varying vec2 uv;
      float bell(vec2 q,vec2 r){vec2 d=q/r;return exp(-dot(d,d));}
      void main(){
        // A planar portrait with smoothly modeled head depth. Coordinates
        // are in the original 1086 x 1448 portrait, not viewport space.
        vec2 q=uv;
        float head=(1.-smoothstep(.163,.275,abs(q.x-.478)))*
                   (1.-smoothstep(.263,.365,q.y));
        float face=bell(q-vec2(.48,.178),vec2(.153,.146));
        float nose=bell(q-vec2(.486,.214),vec2(.07,.055));
        float yaw=pose.x*.25, pitch=pose.y*.115;
        vec2 shift=vec2(sin(yaw)*(.046+.066*face+.021*nose),
                        sin(pitch)*(.032+.067*face+.02*nose));
        shift.x+=(cos(yaw)-1.)*(q.x-.478);
        shift.y+=(cos(pitch)-1.)*(q.y-.26);
        // Prevent clipping the fitted cap at the upper texture boundary.
        shift.y*=smoothstep(0.,.045,q.y);
        q-=head*shift;
        // Local eye lead is limited to the irises; the eyelid silhouette
        // and ears do not translate with the pupil.
        float eyes=max(bell(q-vec2(.434,.184),vec2(.014,.0075)),
                       bell(q-vec2(.536,.178),vec2(.014,.0075)));
        q-=pose*vec2(.0042,.0019)*eyes;
        if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))){gl_FragColor=vec4(0.);return;}
        vec4 c=texture2D(portrait,q);
        gl_FragColor=vec4(c.rgb*c.a,c.a);
      }`);
    program=gl.createProgram();if(!program)throw Error('program');gl.attachShader(program,vert);gl.attachShader(program,frag);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');
    gl.useProgram(program);const attr=gl.getAttribLocation(program,'xy');
    loc=gl.getUniformLocation(program,'pose');
    const b=gl.createBuffer();buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
    const t=gl.createTexture();textures.push(t);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    if(gl.getError()!==gl.NO_ERROR)throw Error('texture');
    gl.uniform1i(gl.getUniformLocation(program,'portrait'),0);
    ready=true;draw();
    observer=new ResizeObserver(schedule);observer.observe(canvas);
    mq.addEventListener?.('change',onMotion);canvas.addEventListener('webglcontextlost',onLost,{once:true});
    return {setPose(x=0,y=0){if(disposed)return;const clamp=v=>Number.isFinite(v)?Math.max(-1,Math.min(1,v)):0;
      targetX=mq.matches?0:clamp(x);targetY=mq.matches?0:clamp(y);if(targetX!==currentX||targetY!==currentY)schedule();},
      destroy:clear};
  }catch {clear();return null;}
}
