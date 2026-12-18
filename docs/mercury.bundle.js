// Mercury Typography · MTSK Studio · MIT
// Build with node tools/build-mercury.mjs. The published JS needs no other files.
(() => {
  'use strict';
  if (customElements.get('mercury-card')) return;

  const scene = "\u003c!doctype html>\n\u003chtml lang=\"en\">\n\u003chead>\n\u003cmeta charset=\"utf-8\">\n\u003cmeta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n\u003clink rel=\"icon\" href=\"data:,\">\n\u003ctitle>Mercury Typography · Profile Cards\u003c/title>\n\u003cstyle>\n*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;background:#08090b;color:white}body{display:grid;place-items:center;overflow:hidden;font-family:system-ui,sans-serif}\nmain{position:relative;width:min(100vw,350dvh);aspect-ratio:3.5;overflow:hidden;border-radius:clamp(0px,1.35vw,26px);background:radial-gradient(ellipse at 50% 80%,#42474d,#0b0c0f 75%);isolation:isolate}\ncanvas{display:block;width:100%;height:100%;cursor:grab;touch-action:none;outline:none}canvas:active{cursor:grabbing}canvas:focus-visible{outline:1px solid #ddd;outline-offset:-3px}\nbutton{position:absolute;right:clamp(2px,1vw,20px);top:clamp(2px,1vw,20px);width:46px;height:46px;background:none;border:0;display:grid;place-items:center;cursor:pointer;border-radius:50%;padding:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible{outline:1px solid white}i{display:block;width:20px;height:20px;border-radius:50%;background:radial-gradient(ellipse at 33% 20%,white 2%,transparent 24%),linear-gradient(162deg,var(--b,#848b90),var(--a,#f5fbff) 35%,#1c1b1c 55%,var(--b,#848b90) 76%,var(--a,#f5fbff));box-shadow:0 0 0 3px #08090c,0 0 0 4px #ffffff47,0 2px 6px 3px #0006;transition:transform .2s}button:hover i{transform:scale(1.15)}button:active i{transform:scale(.9)}\noutput{position:absolute;right:52px;white-space:nowrap;font:500 12px system-ui;letter-spacing:.03em;padding:6px 11px;border:1px solid #ffffff26;border-radius:20px;background:#101114c9;opacity:0;pointer-events:none;transition:opacity .25s}button:hover output,button:focus-visible output,button.show output{opacity:1}\n@media(max-width:680px) and (min-aspect-ratio: 1/4){main{width:min(100vw,230dvh);aspect-ratio:2.3}i{width:16px;height:16px}}\n@media(min-aspect-ratio: 25/10) and (max-aspect-ratio: 46/10){main{width:100vw;height:100dvh;aspect-ratio:auto}}\n[hidden]{display:none!important}\nnoscript{position:absolute;inset:0;display:grid;place-items:center;color:#858c9a;font-weight:bold}\nmain{container-type:inline-size}canvas{cursor:crosshair}\nbody.editable{align-content:center;gap:14px;overflow:auto;padding:12px 0}\n.editable main{width:min(100vw,calc((100dvh - 88px)*3.5));height:auto;aspect-ratio:3.5}\n@media(max-width:680px){.editable main{width:min(100vw,calc((100dvh - 88px)*2.3));aspect-ratio:2.3}}\n#edit{display:flex;align-items:center;gap:14px;color:#d0d8e1;font-size:14px}\n#word{width:min(25ch,63vw);height:44px;border:1px solid #fff4;border-radius:9px;color:white;background:#101318;font:16px system-ui;padding:0 12px}\n#word:focus-visible{outline:2px solid #9affdb}\n#notice{text-align:center;font:15px system-ui;color:#ddd}\n.bare,.bare body,.bare main{background:transparent}\nhtml[data-embed] main{width:100%;height:100%;aspect-ratio:auto;min-width:0;min-height:0}\nhtml[data-embed] body{grid-template:100% / 100%}\n@media(max-width:320px){\n html[data-embed] button{width:clamp(24px,14vw,44px);height:clamp(24px,14vw,44px);top:0;right:0}\n html[data-embed] i{width:clamp(9px,5vw,16px);height:clamp(9px,5vw,16px)}\n html[data-embed] output{display:none}\n}\n#count{font:12px ui-monospace,monospace;position:absolute;right:10px;color:#b6bfcc;pointer-events:none}\n#edit{position:relative}\n#word{padding-right:60px}\n#visit{position:absolute;left:5px;bottom:5px;width:clamp(24px,7vw,38px);height:clamp(24px,7vw,38px);display:grid;place-items:center;color:white;background:#08090bbd;border:1px solid #fff5;border-radius:50%;font:18px system-ui;text-decoration:none;z-index:2}\n#visit{pointer-events:none}\n#visit:focus-visible{outline:2px solid #80eed4;outline-offset:-3px}\n\u003c/style>\n\u003c/head>\n\u003cbody>\n\u003cmain>\n\u003cnoscript>Enable JavaScript for Mercury.\u003c/noscript>\n\u003ccanvas tabindex=\"0\" aria-label=\"Mercury Typography. Drag through the word. Double-tap to scatter all the letters. Space pauses motion. R resets.\">\u003c/canvas>\n\u003cbutton id=\"metal\" aria-label=\"Silver. Switch to Gold\">\u003ci>\u003c/i>\u003coutput aria-live=\"polite\">Silver\u003c/output>\u003c/button>\n\u003ca id=\"visit\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>↗\u003c/a>\n\u003c/main>\n\u003clabel id=\"edit\" hidden>Card text \u003cinput id=\"word\" value=\"MTSK\" placeholder=\"MTSK\" dir=\"auto\" spellcheck=\"false\" autocomplete=\"off\">\u003cspan id=\"count\">4/24\u003c/span>\u003c/label>\n\u003cscript>\n'use strict'\nconst $=s=>document.querySelector(s),dot=$('#metal'),stage=$('main')\nconst {sin,cos,pow,min,max,hypot,exp,PI,random,sqrt,abs,floor}=Math,clamp=(x,l,h)=>min(h,max(x,l))\nlet cv=$('canvas'),gl\ntry{gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false})}catch{}\nconst shared=`#version 300 es\nprecision highp float;\nuniform float t,asp,down,pitch,focus;\nuniform vec2 ptr,view;\nuniform vec3 tint;\n`\nconst screen=shared+`\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`\nconst studio=shared+`\nconst vec3 cool=vec3(.77,.89,1.0);\nconst vec3 warm=vec3(1.,.944,.87);\nfloat sat(float v){return clamp(v,0.,1.);}\nfloat sq(float x){return x*x;}\nfloat shine(float v,float a,float b){return 1.-smoothstep(a,b,abs(v));}\nfloat diff(float x,float lo,float hi,float w){return smoothstep(lo-w,lo+w,x)*(1.-smoothstep(hi-w,hi+w,x));}\nvec3 studio(vec3 r,vec3 p){\n // Reflections of a photographic sweep, black flags and suspended diffusion panels.\n vec3 q=normalize(r+p*vec3(.053,.095,.084));\n float x=q.x,y=q.y,z=q.z;\n float h=y+.155*x+.075*z;\n float w=.022;\n vec3 L=vec3(.005,.006,.009);\n L+=cool*.30*exp(-sq((h+.41)*5.5))*(.32+.68*sq(x));\n L+=cool*.068*exp(-sq((h+.84)*6.))*(.36+.64*sq(z));\n L+=vec3(.012,.015,.02)*(1.-smoothstep(-.72,-.24,h));\n L*=mix(.08,1.,smoothstep(-.22,-.09,h)+1.-smoothstep(-.38,-.21,h));\n L+=cool*1.31*exp(-sq((h-.145)*4.9))*smoothstep(-.025-w,.03+w,h)*(.36+.64*sq(z));\n L+=warm*.45*exp(-sq((h-.51)*2.87))*(.44+.56*x);\n float a=x*.954-z*.299,b=z*.954+x*.299;\n float roof=diff(a,-.94,.25,.065+w)*diff(b,-.72,.39,.05+w)*smoothstep(.23,.68,y);\n L+=mix(cool,warm,.58)*roof*(1.8+4.*sat(-a));\n L+=warm*6.3*diff(b,.52,.592,w+.022)*diff(a,-.62,.27,w+.07)*smoothstep(.23,.6,y);\n L+=cool*3.2*diff(a,.49,.64,w+.04)*diff(b,-.57,.29,w+.09)*smoothstep(.1,.55,y);\n float side=z+.1*y;\n L+=cool*5.3*diff(side,-.58,-.38,w+.026)*smoothstep(.42,.8,-x)*diff(y,-.5,.71,w+.085);\n L+=warm*2.3*diff(side,-.42,-.29,w+.03)*smoothstep(.58,.86,x)*diff(y,-.42,.76,w+.07);\n L+=cool*4.5*exp(-sq((z+.915)*22.))*diff(y,-.55,.37,w+.06);\n L+=warm*1.9*diff(h,-.52,-.48,w+.034)*smoothstep(.12,.83,z)*diff(x,-.93,-.18,.09);\n L*=1.-.75*diff(x,-.44,.42,.23+w)*smoothstep(.58,.81,z)*diff(y,-.35,.5,.24);\n L+=vec3(2.3,2.4,2.6)*diff(h,-.72,-.69,.018+w)*diff(x,-.7,.56,.13)*smoothstep(-.3,.34,z);\n L*=1.-.91*diff(a,.16,.485,.045+w)*diff(b,-.75,.32,.08)*smoothstep(.28,.63,y);\n L+=vec3(8.)*exp(-90.*sq(x+.68)-470.*sq(y-.475))*smoothstep(.22,.48,z);\n L+=cool*9.*exp(-2200.*sq(h-.03))*smoothstep(.77,.92,x);\n L+=warm*1.2*diff(x,-.775,-.72,.036)*diff(h,-.48,.18,.06)*smoothstep(.12,.6,z);\n L+=cool*3.*diff(h,-.21,-.176,.012)*smoothstep(.968,.99,-z);\n return L;\n}\nfloat noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}\n\nout vec4 frag;\nvec3 encode(vec3 c){\n c=max(c,vec3(0.));\n return pow(c*(1.+.029*c)/(c+vec3(.62)),vec3(.52));\n}\nvec4 outputColor(vec3 c){return vec4(c+(noise(gl_FragCoord.xy)-.5)*.005,1.);}\nvec3 chrome(vec3 v,vec3 n,vec3 p,float ao){\n float f=pow(1.-sat(dot(v,n)),5.);\n vec3 r=reflect(-v,n);\n vec3 c=studio(r,p)*mix(tint,vec3(1.),f)*ao;\n return encode(c+f*vec3(.12,.135,.15)*tint*ao);\n}\nvec2 coord(){return (2.*gl_FragCoord.xy/view-1.)*vec2(asp,1.);}\n`\nfunction program(v,f){\n const o=gl.createProgram(),u={}\n for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){\n  let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)\n  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh))\n  gl.attachShader(o,sh);gl.deleteShader(sh)\n }\n gl.linkProgram(o)\n if(!gl.getProgramParameter(o,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(o))\n for(let i=0;i\u003cgl.getProgramParameter(o,gl.ACTIVE_UNIFORMS);i++){\n  let name=gl.getActiveUniform(o,i).name.split('[')[0];u[name]=gl.getUniformLocation(o,name)\n }\n return {o,u}\n}\n// Accumulate droplets into a density texture. A shared isosurface lets drops form necks\n// and coalesce before their centers connect.\nconst positions=new Float32Array(6*28500)\nlet stamp,puddle,fb,tex,sprite,buffer,glyph,flat,flatMask,flatLayer,flatKey\nfunction setupGPU(){\nstamp=program(shared+`\nlayout(location=0)in vec4 blob;\nlayout(location=1)in float detail;\nlayout(location=2)in float still;\nout float mark,rest;\nout vec2 st;\nvoid main(){\n mark=detail;rest=still;\n st=vec2((gl_VertexID&1)==0?-1.:1.,gl_VertexID\u003c2?-1.:1.);\n vec2 p=blob.xy+st*vec2(blob.z,blob.w)*1.76;\n gl_Position=vec4(p/vec2(asp,1.),0,1);\n}`,shared+`\nin float mark,rest;\nin vec2 st;\nout vec4 frag;\nvoid main(){\n float q=max(0.,1.-dot(st,st));\n frag=vec4(q*q*q,q*q*q*mark*.14,q*q*q*.14,q*q*q*.14*rest);\n}`)\npuddle=program(screen,studio+`\nuniform sampler2D field,glyph;\nuniform vec4 glyphMap;\nuniform float detailScale;\nuniform bool isolated;\nuniform float reflection,polish;\nuniform vec3 backdrop;\nfloat density(vec2 p,float lod){return textureLod(field,p,lod).r;}\nvec2 slope(vec2 p,float lod){\n vec2 e=vec2(exp2(lod))/view;\n return vec2(density(p-vec2(e.x,0),lod)-density(p+vec2(e.x,0),lod),\n density(p-vec2(0,e.y),lod)-density(p+vec2(0,e.y),lod));\n}\n// Sample the original antialiased outline at the same scale as the liquid.\n// This avoids reflecting the particle grid along curves and diagonal strokes.\nvec2 outlineSlope(vec2 at,float lod,float glyphLod){\n vec2 stepUV=glyphMap.xy*(2.*exp2(lod)/view.y);\n vec2 x=vec2(stepUV.x,0.),y=vec2(0.,stepUV.y);\n float l=max(0.,glyphLod+lod);\n return vec2(textureLod(glyph,at-x,l).a-textureLod(glyph,at+x,l).a,\n             textureLod(glyph,at-y,l).a-textureLod(glyph,at+y,l).a);\n}\nvoid main(){\n vec2 p=coord(),uv=gl_FragCoord.xy/view;\n float z=density(uv,clamp(log2(view.y/145.*detailScale),0.,2.5));\n float scale=log2(max(1.,view.y/360.));\n float border=.48;\n vec3 bg;\n  bg=vec3(.039,.042,.056)+vec3(.214,.226,.25)*exp(-sq(.6*p.x)-sq(1.4*p.y+.6));\n  bg+=.065*exp(-sq((p.y+.85)*6.)-sq(p.x*.5));\n if(backdrop.x>=0.)bg=backdrop;\n if(!isolated){\n  float shadow=density(uv+vec2(-.004,.021),2.3+scale)*.65+density(uv+vec2(-.004,.05),3.4+scale)*.42;\n  bg*=1.-min(.84,shadow);\n }\n // Carry glyph shading with the droplets, even when the type scatters.\n vec3 relief=textureLod(field,uv,scale+.55).gba;\n vec2 at=p*glyphMap.xy+glyphMap.zw;\n vec4 glyphData=texture(glyph,at);\n float inside=step(0.,min(at.x,at.y))*step(max(at.x,at.y),1.);\n float settled=smoothstep(.65,.99,relief.z/max(relief.y,.004))*inside;\n float edge=polish*settled;\n float glyphLod=log2(2.*glyphMap.x*float(textureSize(glyph,0).x)/view.y);\n float mask=textureLod(glyph,at,max(0.,glyphLod+1.2)).a;\n z=mix(z,mask,edge);\n float aa=max(.036,.66*fwidth(z));\n float coverage=smoothstep(border-aa,border+aa,z);\n if(polish>.9)coverage=mix(coverage,glyphData.a,settled);\n float ink=mix(relief.x/max(relief.y,.004),glyphData.r,settled*glyphData.a);\n float reliefDepth=ink+.12*glyphData.g*settled*glyphData.a;\n scale+=log2(detailScale);\n vec2 bevel=vec2(dFdx(reliefDepth),dFdy(reliefDepth))*min(3.,view.y/160.);\n if(coverage\u003c.001){frag=isolated?vec4(0.):outputColor(bg);return;}\n vec2 g;\n  if(polish>.9&&settled>.95){\n   g=outlineSlope(at,scale+1.25,glyphLod)*.52+outlineSlope(at,scale+2.5,glyphLod)*.85;\n  }else{\n   g=slope(uv,scale+1.25)*.52+slope(uv,scale+2.5)*.85;\n  }\n  g+=slope(uv,scale+3.6)*.54+slope(uv,scale+4.6)*.42;\n  g+=.058*vec2(sin(7.*p.x+2.*p.y+t),cos(6.*p.y+2.*p.x-t*.91));\n g+=bevel*.86;\n vec3 n=normalize(vec3(g,.29+.39*smoothstep(.48,1.,z)));\n vec3 v=normalize(vec3(.35*ptr-p,7.5));\n vec3 c=chrome(v,n,vec3(p,z*.23),1.);\n c=clamp(mix(tint*.45,c,reflection),0.,1.);\n c+=vec3(.11,.115,.12)*(1.-smoothstep(border,border+.15,z));\n c*=1.-.84*smoothstep(.37,.84,ink);\n if(isolated){frag=vec4(c,coverage);return;}\n vec3 rgb=mix(bg,c,coverage);\n frag=outputColor(rgb);\n}`)\nfb=gl.createFramebuffer();tex=gl.createTexture()\ngl.bindTexture(gl.TEXTURE_2D,tex)\nfor(const i of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,i,gl.CLAMP_TO_EDGE)\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)\ngl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)\nsprite=gl.createVertexArray();buffer=gl.createBuffer()\ngl.bindVertexArray(sprite);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,positions.byteLength,gl.DYNAMIC_DRAW)\ngl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,24,0);gl.vertexAttribDivisor(0,1)\ngl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,1,gl.FLOAT,false,24,16);gl.vertexAttribDivisor(1,1)\ngl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,24,20);gl.vertexAttribDivisor(2,1)\ngl.bindVertexArray(null)\nglyph=gl.createTexture()\n}\nif(gl){\n try{setupGPU()}catch{\n  // A canvas that already has a GPU context cannot switch to Canvas 2D.\n  const replacement=cv.cloneNode()\n  cv.replaceWith(replacement);cv=replacement;gl=null\n }\n}\nif(!gl)flat=cv.getContext('2d')\ncv.dataset.renderer=gl?'webgl2':'canvas2d'\nlet asp=3.5,width=0,height=0,dirty=true\nlet pointer=false,hold=false,mx=0,my=0,px=0,py=0,press=0,focus=0,lift=0,velocity=0,pitch=1,spacing=1\nconst reduced=matchMedia('(prefers-reduced-motion:reduce)')\nlet clock=0,visualTime=0,previous=0,raf=0,paused=reduced.matches,shown=true\nlet previewing=false, assembling=false, suspended=false, cachedCount=0\nlet userPaused=false,settleAt=0,fieldReady=false\nfunction disturb(seconds=2){cachedCount=0;fieldReady=false;settleAt=max(settleAt,clock+seconds)}\nconst params=new URLSearchParams(location.search)\nconst saved=document.documentElement.dataset\n// Parse author input without ever using it as markup, shader or CSS code.\nfunction readSettings(values){\n const number=(key,fallback,lo,hi)=>{\n  const value=values[key]\n  return value==null||!String(value).trim()||!Number.isFinite(+value)?fallback:clamp(+value,lo,hi)\n }\n const hex=value=>/^#[0-9a-f]{6}$/i.test(value)?value:null\n const font=String(values.font||'').trim()\n let href=''\n try{\n  const url=new URL(values.href)\n  if(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password)href=url.href\n }catch{}\n return {\n  radius:number('radius',0,1,2000),strength:number('strength',1,0,20),\n  scatter:number('scatter-strength',number('scatterStrength',1,.1,5),.1,5),\n  recovery:number('recovery',2.26,.4,12),speed:number('speed',1,.1,4),\n  color:hex(values.color),background:hex(values.background),\n  font:/^[\\p{L}\\p{N} _-]{1,80}$/u.test(font)?font:'',\n  weight:number('weight',0,100,1000),spacing:number('spacing',null,-20,100),\n  reflection:values.reflection==='low'?.62:values.reflection==='high'?1.35:1,\n  quality:['low','high'].includes(values.quality)?values.quality:'auto',\n  interactive:values.interactive!=='no',droplets:values.droplets!=='no',switch:values.switch!=='no',\n  intro:['none','fade','assemble'].includes(values.intro)?values.intro:(saved.embed?'none':'assemble'),href\n }\n}\nfunction rgbArray(value){return value.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255)}\nlet options=readSettings(saved)\nlet singleTap=saved.trigger==='tap',sectionScatter=false\nfunction placement({layout,align,valign,padding}){\n return {\n  layout:layout==='vertical'||layout==='horizontal'?layout:'auto',\n  x:align==='left'?-1:align==='right'?1:0,\n  y:valign==='top'?1:valign==='bottom'?-1:0,\n  inset:padding!=null&&String(padding).trim()&&Number.isFinite(+padding)?clamp(+padding,0,40)/100:null\n }\n}\nlet place=placement(saved)\nfor(const key of ['text','finish','mode'])if(!params.has(key)&&key in saved)params.set(key,saved[key])\nlet bare=params.get('mode')==='text'\nconst visit=$('#visit')\nfunction applyStyle(){\n document.documentElement.classList.toggle('bare',bare)\n stage.style.background=!bare&&options.background?options.background:''\n dot.hidden=bare||!options.switch||!options.interactive||!!options.color\n cv.style.touchAction=options.interactive?'none':options.href?'manipulation':'auto'\n cv.style.cursor=options.interactive?'crosshair':options.href?'pointer':'default'\n cv.tabIndex=options.interactive?0:-1\n visit.hidden=!options.href\n if(options.href){\n  visit.href=options.href\n  cv.title='Double-click or double-tap to open '+new URL(options.href).hostname\n  visit.setAttribute('aria-label','Open '+new URL(options.href).hostname+' in a new tab')\n }else{visit.removeAttribute('href');cv.removeAttribute('title')}\n}\napplyStyle()\nconst segments=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null\nfunction limitText(str){\n const units=segments?segments.segment(str):str\n let result='',count=0\n for(const unit of units){\n  if(++count>24)break\n  result+=segments?unit.segment:unit\n }\n return result\n}\nfunction cardText(value){\n return limitText(value).trim().normalize('NFC')||'MTSK'\n}\nlet letters=[],name=cardText(params.get('text')||''),amount=0\nfunction add(x,y,r,ink=0,still=0){\n if(amount>=28500)return\n const j=6*amount++\n positions[j]=x;positions[j+1]=y;positions[j+2]=positions[j+3]=r;positions[j+4]=ink;positions[j+5]=still\n}\n// Work in grapheme clusters so combining marks and joined emoji stay together.\nfunction paintLabel(ctx,w,h){\n const units=segments?Array.from(segments.segment(name),x=>x.segment):Array.from(name)\n const rtl=/^[^\\p{Letter}]*[\\p{Script=Arabic}\\p{Script=Hebrew}\\p{Script=Syriac}\\p{Script=Thaana}]/u.test(name)\n ctx.direction=rtl?'rtl':'ltr'\n ctx.textAlign='left';ctx.fillStyle='white'\n const family=options.font?(['serif','sans-serif','monospace','system-ui','cursive','fantasy'].includes(options.font)?options.font:'\"'+options.font+'\"'):\n  (units.length>9||options.weight?'Arial':'\"Arial Black\", Arial')\n ctx.font=(options.weight||(units.length>9?700:900))+' 210px '+family+', \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Noto Color Emoji\", system-ui, sans-serif'\n const tracking=rtl?0:options.spacing??(units.length>6?9:0)\n if('letterSpacing' in ctx)ctx.letterSpacing=tracking+'px'\n // Older canvas engines need explicit grapheme placement for custom tracking.\n function run(text){\n  if(!tracking||'letterSpacing' in ctx||options.spacing==null)return null\n  const parts=segments?Array.from(segments.segment(text),v=>v.segment):Array.from(text)\n  let x=0,low=Infinity,high=-Infinity\n  const glyphs=parts.map(part=>{\n   const m=ctx.measureText(part),at=x\n   low=min(low,x-m.actualBoundingBoxLeft);high=max(high,x+m.actualBoundingBoxRight)\n   x+=m.width+tracking\n   return {part,at}\n  })\n  return {glyphs,left:-low,width:high-low}\n }\n function measure(text){\n  const m=ctx.measureText(text)\n  const custom=run(text)\n  return {text,custom,left:custom?.left??m.actualBoundingBoxLeft,up:m.actualBoundingBoxAscent,\n   width:custom?.width??(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),height:m.actualBoundingBoxAscent+m.actualBoundingBoxDescent}\n }\n const full=measure(name)\n // Keep the original banner breaks. For smaller aspect ratios, compare\n // balanced rows of upright graphemes at the available width and height.\n const vertical=place.layout==='vertical'\n if(vertical)for(let i=units.length-1;i>=0;i--)if(!units[i].trim())units.splice(i,1)\n let rows=1\n if(vertical)rows=units.length\n else if(place.layout==='auto'&&asp>=2.2){\n  if(full.width/max(1,full.height)>asp*2.92&&units.length>6)rows=units.length>=19&&asp\u003c2.8?3:2\n }else if(place.layout==='auto'&&(!rtl||name.includes(' '))){\n  let best=0\n  for(let n=1;n\u003c=min(10,units.length);n++){\n   const span=full.width*Math.ceil(units.length/n)/units.length\n   const score=min(asp/max(1,span),1/(full.height*n+40*(n-1)))/(1+.035*(n-1))\n   if(score>best){best=score;rows=n}\n  }\n }\n const lines=[]\n let start=0\n for(let i=0;i\u003crows;i++){\n  let end=units.length\n  if(i\u003crows-1){\n   const middle=start+Math.round((units.length-start)/(rows-i))\n   end=middle\n   for(let d=0;!vertical&&d\u003c=min(3,floor((middle-start)*.45));d++){\n    const space=[middle-d,middle+d].find(j=>units[j]?.trim()===''&&units.slice(start,j).join('').trim()&&units.slice(j).join('').trim())\n    if(space!==undefined){end=space+1;break}\n   }\n  }\n  const line=units.slice(start,end).join('').trim()\n  if(line)lines.push(measure(line))\n  start=end\n }\n const gap=40,total=lines.reduce((sum,m)=>sum+m.height+gap,-gap)\n const longest=max(1,...lines.map(m=>m.width))\n const factor=min((w-64)/longest,(h-48)/max(1,total))\n ctx.translate(w/2,(h-total*factor)/2);ctx.scale(factor,factor)\n let y=0\n for(const m of lines){\n  const offset=vertical?0:place.x*(longest-m.width)/2\n  const origin=offset+m.left-m.width/2\n  if(m.custom)for(const g of m.custom.glyphs)ctx.fillText(g.part,origin+g.at,y+m.up)\n  else ctx.fillText(m.text,origin,y+m.up)\n  y+=m.height+gap\n }\n return lines.length\n}\nlet logo=null, logoSource='', logoRevision=0\nasync function setLogo(source){\n if(typeof source!=='string'||source===logoSource)return\n if(source&&(!source.startsWith('data:image/png;base64,')||source.length>4000000))return\n const rev=++logoRevision\n logoSource=source\n let image=null\n if(source){\n  image=new Image();image.src=source\n  try{await image.decode()}catch{if(rev===logoRevision)logoSource='';return}\n }\n if(rev!==logoRevision)return\n const firstImage=!!image&&!logo\n logo=image;makeText(firstImage);wake()\n}\nlet glyphMap=[1,1,0,0], detailScale=1, wideType=false, typesetAspect=0, typesetHeight=0\nlet burst=null, burstStart=0, letterScale=1\nlet spill=null\nfunction stopSpill(){spill?.close();spill=null}\nfunction surfaceData(hitX=0,hitY=0){\n return {letters,aspect:asp,metal:finish,color:options.color,reach:options.scatter,quality:options.quality,hitX,hitY}\n}\nfunction endBurst(){\n stopSpill()\n if(!burst)return\n burst.close();burst=null;letterScale=1;fieldReady=false\n}\nlet lastTypeset=0, reflowTimer\nfunction makeText(intro=true){\n if(!asp)return\n endBurst()\n clearTimeout(reflowTimer)\n lastTypeset=performance.now()\n typesetAspect=asp\n typesetHeight=cv.clientHeight\n cachedCount=0\n fieldReady=false\n const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true})\n const upright=(!logo&&place.layout==='vertical')||asp\u003c.85\n const w=c.width=upright?768:1536,h=c.height=upright?1536:asp\u003c2.2?1024:640\n let rows=1\n if(logo){\n  const k=min((w-32)/logo.width,(h-32)/logo.height)\n  ctx.drawImage(logo,(w-logo.width*k)/2,(h-logo.height*k)/2,logo.width*k,logo.height*k)\n }else rows=paintLabel(ctx,w,h)\n cv.dataset.lines=rows\n describeInput()\n const pixels=ctx.getImageData(0,0,w,h),data=pixels.data\n let left=w,right=0,top=h,bottom=0,dark=255,light=0\n for(let i=0;i\u003cdata.length;i+=4)if(data[i+3]>100){\n  const p=i>>2,x=p%w,y=floor(p/w)\n  left=min(left,x);right=max(right,x);top=min(top,y);bottom=max(bottom,y)\n  if(logo){\n   const l=.299*data[i]+.587*data[i+1]+.114*data[i+2]\n   dark=min(dark,l);light=max(light,l)\n  }\n }\n if(left>right){\n  if(name!=='MTSK'&&!logo){name='MTSK';makeText(false)}\n  return\n }\n const wide=right-left,tall=bottom-top\n const banner=asp>=2.2&&asp\u003c=4.6&&place.inset===null&&place.layout==='auto'&&!place.x&&!place.y\n // One scale for both axes. Translate the relief map and particle origins\n // together so the shading stays registered during pointer interaction.\n const pad=max(.015,place.inset??.10)*2*min(asp,1)\n const roomX=banner?asp*(rows>1||wide>tall*5?1.69:1.39):2*(asp-pad)\n // Reserve space for the finish switch only when artwork reaches its corner.\n const roomHeight=banner?(rows>1?1.55:1.18):2*(1-pad)\n let headroom=0\n if(!dot.hidden&&!banner){\n  const scale=min(roomX/max(1,wide),roomHeight/max(1,tall))\n  const edgeX=(pad+(1-place.x)*(roomX-wide*scale)/2)*cv.clientHeight/2\n  const edgeY=(pad+(1-place.y)*(roomHeight-tall*scale)/2)*cv.clientHeight/2\n  const corner=dot.offsetWidth+dot.offsetTop\n  if(edgeX\u003ccorner&&edgeY\u003ccorner)headroom=clamp(2*corner/max(1,cv.clientHeight)-pad,0,roomHeight*.25)\n }\n const roomY=roomHeight-headroom\n const ratio=min(roomX/max(1,wide),roomY/max(1,tall))\n wideType=rows>1||wide>tall*5\n detailScale=clamp(tall*ratio/rows,.12,1)\n const complex=logo||rows>1||/\\p{Extended_Pictographic}|\\p{Regional_Indicator}/u.test(name)||wide>tall*5\n const step=max(flat?sqrt(wide*tall/7200):1,(complex?.010:.016)*min(1,asp,detailScale*2)/ratio,sqrt(wide*tall/(complex?23000:12000)),1)\n const cx=(right+left-place.x*(roomX/ratio-wide))/2\n const cy=(top+bottom+place.y*(roomY/ratio-tall)-headroom/ratio)/2\n // Store an exact relief map for settled metal. Monochrome logos use the\n // entire silhouette as polished metal, even when the supplied ink is black.\n for(let i=0;i\u003cdata.length;i+=4){\n  if(!data[i+3])continue\n  const r=data[i],g=data[i+1],b=data[i+2],l=.299*r+.587*g+.114*b\n  data[i]=logo?(light-dark\u003c32?0:Math.round(180*(light-l)/(light-dark))):255-l\n  data[i+1]=max(r,g,b)-min(r,g,b)\n }\n if(gl){\n  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,glyph)\n  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)\n  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)\n  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data)\n  gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0)\n }\n glyphMap=[1/(ratio*w),-1/(ratio*h),cx/w,cy/h]\n if(flat){flatMask=c;flatKey=null}\n letters=[]\n for(let row=0,j=top;j\u003c=bottom;j+=step*.87,row++){\n  for(let i=left+(row%2)*step*.5;i\u003c=right;i+=step){\n   const idx=4*(floor(j)*w+floor(i))\n   if(data[idx+3]\u003c100)continue\n   const a=(i-cx)*ratio,y=(cy-j)*ratio\n   letters.push({a,h:y,ink:data[idx]/255,x:a,y,r:step*ratio*(complex?1.04:1.13),phase:random()*6.28,seed:random(),vx:0,vy:0,time:0,gravity:0})\n  }\n }\n if(intro)entrance()\n}\n\nlet fade\nfunction entrance(manual=false){\n fade?.cancel()\n fade=null\n assembling=previewing=false\n if(!manual&&(paused||reduced.matches))return\n if(options.intro==='assemble'){\n  // An explicit preview plays once, even if automatic motion is disabled.\n  previewing=manual&&paused\n  explode(true)\n }\n if(options.intro==='fade'){\n  // Keep the first frame clear long enough to see the intro restart. Animate\n  // the composited surface once instead of changing thousands of particles.\n  fade=cv.animate([{opacity:0},{opacity:0,offset:.12,easing:'cubic-bezier(.42,0,.38,1)'},{opacity:1}],\n   {duration:1900/options.speed,fill:'backwards'})\n  if(!shown||suspended||document.hidden)fade.pause()\n }\n}\nfunction explode(intro=false,hitX=0,hitY=0){\n assembling=intro\n disturb(3.4)\n if(!intro&&saved.embed){\n  if(burst?.replay(hitX,hitY)){burstStart=clock;return}\n  stopSpill()\n  const detail=surfaceData(hitX,hitY)\n  cv.dispatchEvent(new CustomEvent('mercury-burst',{detail}))\n  endBurst()\n  if(detail.surface){burst=detail.surface;burstStart=clock;return}\n }\n const wave=random()*PI*2,unit=min(1,asp)\n for(const d of letters){\n  if(intro){\n   const r=(.12+1.6*d.seed)*.25\n   d.vx=cos(d.phase)*r*3.65;d.vy=sin(d.phase)*r*2.7\n   d.x=(random()*2-1)*asp;d.y=random()*2-1;d.gravity=0\n   d.time=clock+.12+random()*.67+.12*d.a\n   continue\n  }\n  // Neighbouring drops share a pressure wave. Fine spray moves faster\n  // than heavy beads, with one physical scale for both axes.\n  const x=d.x-hitX,y=d.y-hitY\n  const eddy=sin(7*d.a+4*d.h+wave)+.48*cos(11*d.h-5*d.a+wave)\n  const angle=Math.atan2(y,x)+eddy+1.3*sin(d.phase+wave)\n  const impulse=unit*options.scatter*(1.45+4.5*d.seed)*(.84+.21*cos(eddy*3))\n  d.vx=d.vx*.18+cos(angle)*impulse\n  d.vy=d.vy*.18+sin(angle)*impulse+.42*unit*options.scatter\n  d.gravity=unit*(1.3+1.8*(1-d.seed))*min(1,options.scatter)\n  d.time=clock+.38+.28*d.seed+.17*random()+.12*cos(eddy)\n }\n}\nfunction typography(dt,isolated=bare,simulateOnly=false){\n const drag=options.radius?2*options.radius/cssHeight:(hold?.43:.31)*min(1,asp)\n const power=options.strength\n const open=sectionScatter&&!burst&&options.interactive\n let outside=false\n const looseDecay=exp(-2.7*dt),boundDecay=exp(-8.6*dt)\n for(const p of letters){\n  const dx=p.x-px,dy=p.y-py,d2=dx*dx+dy*dy,free=clock\u003cp.time\n  const force=free?0:37\n  if(free&&p.gravity)p.vy-=dt*p.gravity\n  else if(!free)p.gravity=0\n  if(pointer&&power&&d2\u003cdrag*drag){\n   const push=(1-d2/(drag*drag))*(hold?150:108)*power\n   if(open&&power>1&&d2\u003cdrag*drag*.6)p.time=max(p.time,clock+min(.38,.026*power)*p.seed)\n   p.vx+=(dx+.048*cos(p.phase))*push*dt;p.vy+=(dy+.048*sin(p.phase))*push*dt\n   if(hold)p.time=clock+.16+p.seed*.34\n  }\n  const damping=free?looseDecay:boundDecay\n  p.vx=(p.vx+(p.a-p.x)*force*dt)*damping\n  p.vy=(p.vy+(p.h-p.y)*force*dt)*damping\n  if(power>1){\n   // Bound extreme kicks without changing the angle of the outward impulse.\n   const speed2=p.vx*p.vx+p.vy*p.vy\n   if(speed2>1600){const k=40/sqrt(speed2);p.vx*=k;p.vy*=k}\n  }\n  p.x+=p.vx*dt;p.y+=p.vy*dt\n  if(open){\n   if(abs(p.x)>asp||abs(p.y)>1)outside=true\n  }else{\n   // Reflect the excess travel rather than stacking drops on the wall.\n   if(abs(p.x)>asp){p.vx*=-.46;p.x=Math.sign(p.x)*max(0,asp-(abs(p.x)-asp)*.46)}\n   if(abs(p.y)>1){p.vy*=-.46;p.y=Math.sign(p.y)*max(0,1-(abs(p.y)-1)*.46)}\n  }\n  if(simulateOnly)continue\n  let loose=clamp(6*hypot(p.a-p.x,p.h-p.y),0,1)\n  if(letterScale>0)add(p.x,p.y,p.r*letterScale*(1-loose*(.26+.46*p.seed)),p.ink*(1-loose),1.-min(1,loose*4))\n }\n if(simulateOnly)return\n if(outside){\n  if(!spill){\n   const detail={...surfaceData(),spill:true}\n   cv.dispatchEvent(new CustomEvent('mercury-burst',{detail}))\n   spill=detail.surface\n  }\n  if(spill&&!spill.draw())stopSpill()\n }else stopSpill()\n if(!isolated&&options.droplets)sideDrops()\n}\nfunction sideDrops(){\n for(let i=0;i\u003c48;i++)add((i%2?1:-1)*asp*((wideType?.9:.75)+(wideType?.06:.21)*abs(sin(i*47.72+visualTime*.09))),.87*sin(visualTime*.36+i*35),.009+.043*pow(abs(cos(i*3.2)),8))\n}\n\nlet tintUntil=0,finish=0,tint=[.93,.965,1],labelTimer\nconst colors=[[.93,.965,1],[1,.565,.123],[1,.405,.25]],metals=['Silver','Gold','Rose copper']\nlet metalColor,baseColor\nfunction palette(){\n metalColor=options.color?rgbArray(options.color).map(c=>.015+.985*pow(c,2.1)):null\n baseColor=options.background?rgbArray(options.background):[-1,0,0]\n tint=(metalColor||colors[finish]).slice()\n}\npalette()\ndot.onclick=()=>{setMetal((finish+1)%3);report()}\nfunction setMetal(m){\n tintUntil=clock+.65\n finish=m\n dot.style.setProperty('--a',['#f5fbff','#ffed97','#ffd3ba'][finish]);dot.style.setProperty('--b',['#848b90','#bf7b16','#ca6848'][finish])\n dot.setAttribute('aria-label',metals[finish]+'. Switch to '+metals[(finish+1)%3])\n $('output').textContent=metals[finish];dot.classList.add('show')\n clearTimeout(labelTimer);labelTimer=setTimeout(()=>dot.classList.remove('show'),1200);wake()\n}\nfunction use(p){\n gl.useProgram(p.o)\n const u=p.u\n gl.uniform1f(u.asp,asp);gl.uniform2f(u.view,width,height);gl.uniform1f(u.t,visualTime)\n gl.uniform2f(u.ptr,px,py);gl.uniform1f(u.focus,focus);gl.uniform1f(u.down,press)\n gl.uniform1f(u.pitch,pitch);gl.uniform3fv(u.tint,tint)\n return u\n}\nfunction full(p){if(p)use(p);gl.drawArrays(gl.TRIANGLES,0,3)}\n// A lighter renderer shares the same particle positions and input handlers.\nfunction drawFlat(isolated,skip){\n const g=flat\n g.clearRect(0,0,width,height)\n if(!isolated){\n  const bg=g.createRadialGradient(width*.5,height*.72,0,width*.5,height*.72,width*.68)\n  bg.addColorStop(0,'#42474d');bg.addColorStop(1,'#0b0c0f')\n  g.fillStyle=options.background||bg;g.fillRect(0,0,width,height)\n }\n const scale=height/2\n const shine=g.createLinearGradient(0,0,width*.034,height)\n const rgb=v=>'rgb('+tint.map(t=>Math.round(t*v+max(0,v-190)*(1-t)*2.7)).join(',')+')'\n for(const [at,v] of [[0,65],[.22,210],[.31,255],[.43,100],[.52,42],[.66,175],[.8,250],[1,72]])shine.addColorStop(at,rgb(clamp(145+(v-145)*options.reflection,0,255)))\n const smooth=options.quality==='high'\n const count=amount-(!isolated&&options.droplets?48:0)\n // Batch circles by shading. Only clip the settled metal, so free beads can\n // still travel outside the mask on a device without WebGL.\n function paint(target,start,end,moving=null){\n  for(let pass=0;pass\u003c2;pass++){\n   target.beginPath()\n   for(let j=start*6;j\u003cend*6;j+=6){\n    if(+(positions[j+4]>.52)!==pass)continue\n    if(moving!==null&&(positions[j+5]\u003c.98)!==moving)continue\n    const x=width*.5+positions[j]*scale,y=height*.5-positions[j+1]*scale\n    const r=max(.48,positions[j+2]*scale)\n    target.moveTo(x+r,y);target.arc(x,y,r,0,2*PI)\n   }\n   target.fillStyle=pass?(logo?rgb(98):'#25272d'):shine;target.fill()\n  }\n }\n if(!count||!flatMask){paint(g,0,amount);return}\n const still=!pointer&&!burst&&!spill&&clock>=settleAt\n if(!smooth&&!still){paint(g,0,amount);flatKey=null;return}\n const key=[width,height,options.reflection,smooth,...tint.map(c=>Math.round(c*512))].join(',')\n if(!skip||key!==flatKey){\n  flatLayer??=document.createElement('canvas')\n  if(flatLayer.width!==width)flatLayer.width=width\n  if(flatLayer.height!==height)flatLayer.height=height\n  const layer=flatLayer.getContext('2d')\n  layer.clearRect(0,0,width,height)\n  paint(layer,0,count,smooth&&!still?false:null)\n  if(smooth){\n   const w=scale/glyphMap[0],h=-scale/glyphMap[1]\n   layer.globalCompositeOperation='destination-in'\n   layer.drawImage(flatMask,width/2-glyphMap[2]*w,height/2-glyphMap[3]*h,w,h)\n   layer.globalCompositeOperation='source-over'\n  }\n  flatKey=still?key:null\n }\n g.drawImage(flatLayer,0,0)\n if(smooth&&!still)paint(g,0,count,true)\n if(amount>count)paint(g,count,amount)\n}\nfunction renderDrops(isolated=bare,skip=0){\n if(flat)return drawFlat(isolated,skip)\n if(!fieldReady)buildField(skip)\n const u=use(puddle)\n gl.uniform1f(u.reflection,options.reflection)\n gl.uniform1f(u.polish,options.quality==='high'?1:options.quality==='low'?0:.55)\n gl.uniform3fv(u.backdrop,baseColor)\n gl.uniform1i(u.field,0)\n gl.uniform1i(u.glyph,1);gl.uniform4fv(u.glyphMap,glyphMap)\n gl.uniform1f(u.detailScale,detailScale);gl.uniform1i(u.isolated,isolated?1:0)\n full()\n}\nfunction buildField(skip){\n gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)\n gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)\n use(stamp);gl.bindVertexArray(sprite);gl.bindBuffer(gl.ARRAY_BUFFER,buffer)\n if(amount>skip)gl.bufferSubData(gl.ARRAY_BUFFER,skip*24,positions,skip*6,(amount-skip)*6)\n gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,amount)\n gl.bindVertexArray(null);gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null)\n gl.generateMipmap(gl.TEXTURE_2D)\n}\nfunction setResolution(w,h){\n cachedCount=0\n fieldReady=false\n width=cv.width=w;height=cv.height=h\n if(flat)return\n gl.viewport(0,0,w,h)\n gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)\n gl.bindFramebuffer(gl.FRAMEBUFFER,fb)\n gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)\n gl.bindFramebuffer(gl.FRAMEBUFFER,null)\n}\nlet cssHeight=1\nfunction resize(firstIntro=true){\n const rect=cv.getBoundingClientRect()\n const a=rect.width/max(1,rect.height)\n if(!a||!rect.height)return\n cssHeight=rect.height\n const quality=options.quality\n const limit=quality==='low'?960:quality==='high'?2880:1800\n const density=quality==='low'?1:quality==='high'?clamp(devicePixelRatio,2,3):clamp(devicePixelRatio,1.25,2)\n const factor=min(density,limit/rect.width,limit/rect.height)\n const w=max(1,Math.round(factor*rect.width)),h=max(1,Math.round(factor*rect.height))\n if(w!==width||h!==height)setResolution(w,h)\n asp=a;dirty=false\n // Avoid rasterizing a million-pixel mask at pointer speed during a resize.\n // Preserve motion when the proportions are stable, and always fit the final size.\n clearTimeout(reflowTimer)\n const adjustCorner=!bare&&abs(typesetHeight-rect.height)>.08*rect.height\n if(!typesetAspect||!letters.length)makeText(firstIntro&&!letters.length)\n else if(abs(typesetAspect-asp)>.005*asp||adjustCorner){\n  if(performance.now()-lastTypeset>85)makeText(false)\n  else reflowTimer=setTimeout(()=>{typesetAspect=0;dirty=true;wake()},90)\n }\n}\nfunction draw(dt){\n if(dirty)resize()\n if(dirty)return\n focus+=(+pointer-focus)*(1-exp(-dt*9))\n press+=(+hold-press)*(1-exp(-dt*7.4))\n pitch+=(spacing-pitch)*(1-exp(-dt*10))\n const fx=pointer?mx:.34*asp*sin(visualTime*.52)\n const fy=pointer?my:.34*cos(visualTime*.6)\n const follow=1-exp(-dt*(19))\n px+=(fx-px)*follow;py+=(fy-py)*follow\n for(let i=0;i\u003c3;i++)tint[i]+=((metalColor||colors[finish])[i]-tint[i])*(paused?1:1-exp(-dt*12))\n // Once transparent lettering settles, only the highlights need updating.\n if(pointer&&!burst)disturb()\n if(burst){\n  letterScale=burst.draw(clock-burstStart)\n  if(letterScale>=1&&clock>burstStart)endBurst()\n  if(letterScale>0)fieldReady=false\n }\n // Settled letters need no spring integration or repeated vertex uploads.\n // Retain their buffer prefix and update only the 48 moving side droplets.\n const resting=!burst&&!pointer&&!spill&&clock>=settleAt\n const skip=resting?cachedCount:0\n if(!fieldReady){\n  if(skip){\n   amount=skip\n   if(!bare&&options.droplets)sideDrops()\n  }else{amount=0;typography(dt)}\n }\n if(!fieldReady||!burst||letterScale>0)renderDrops(bare,skip)\n cachedCount=resting?letters.length:0\n fieldReady=(bare||!options.droplets)&&(burst?letterScale===0:resting)\n if(resting)assembling=previewing=false\n}\n\n// Keep full-size render targets. Idle frames must not count as GPU stalls.\nlet deadline=0,lag=0,hz=60,retry=0\nfunction wake(){\n if(!raf&&shown&&!suspended&&!document.hidden&&!gl?.isContextLost())raf=requestAnimationFrame(tick)\n}\nfunction tick(now){\n raf=0\n if(document.hidden||!shown||suspended)return\n if((!paused||previewing)&&now\u003cdeadline-1.2){wake();return}\n const elapsed=previous?now-previous:16\n previous=now\n const active=pointer||clock\u003csettleAt\n if(!active)lag=0\n else if(hz===60){\n  lag=elapsed>26?lag+1:max(0,lag-1)\n  if(lag>15){hz=30;retry=now+8000}\n }else if(now>=retry){hz=60;lag=0}\n const frame=1000/(active?hz:30)\n deadline=(now-deadline>frame?now:deadline)+frame\n const elapsedSeconds=min(.05,elapsed*.001)\n // Recovery only retimes the springs, never the lighting or idle beads.\n const elapsedMotion=paused&&!previewing?0:elapsedSeconds*options.speed\n visualTime+=elapsedMotion\n const dt=assembling?elapsedMotion:elapsedMotion*2.26/options.recovery\n // Integrate stiff springs in bounded steps. Upload and shade just once.\n const steps=min(12,max(1,Math.ceil(dt/.035)))\n const step=min(dt/steps,.035)\n if(!dirty&&!fieldReady&&!burst&&active&&steps>1){\n  for(let n=1;n\u003csteps;n++){clock+=step;amount=0;typography(step,bare,true)}\n  clock+=dt-(steps-1)*step;draw(step)\n }else{clock+=dt;draw(min(dt,.035))}\n if((!paused||previewing)&&(burst||!(flat&&fieldReady&&clock>tintUntil)))wake()\n else previous=deadline=0\n}\nfunction play(){\n assembling=previewing=false\n userPaused=false\n paused=false;report()\n deadline=0;wake()\n}\nconst pointers=new Set()\nlet pressStart=null,previousTap=null\nfunction clearTaps(){pressStart=previousTap=null}\nfunction describeInput(){\n if(!options.interactive){cv.setAttribute('aria-label',logo?'Mercury logo':name);return}\n const gesture=options.href?(singleTap?'Tap to scatter.':'Tap for a ripple.')+' Double-tap to open the link':''\n const action=gesture?gesture+'. Press Enter':(singleTap?'Tap':'Double-tap')+' or press Enter'\n cv.setAttribute('aria-label','Mercury Typography, '+(logo?'custom logo':name)+'. Drag to move the metal. '+action+' to scatter. Space pauses motion. R resets.')\n}\nlet currentBox='yes'\ncv.addEventListener('mercury-input',e=>{\n clearTaps()\n singleTap=e.detail.trigger==='tap'\n if(currentBox!==e.detail.box)endBurst()\n currentBox=e.detail.box\n sectionScatter=currentBox!=='yes'\n describeInput()\n wake()\n})\nfunction restart(manual=false){\n pointers.clear();clearTaps();hold=pointer=false\n endBurst()\n clock=visualTime=px=py=focus=lift=press=velocity=previous=deadline=0\n pitch=spacing=1;settleAt=0;fieldReady=false;cachedCount=0\n if(dirty)resize(false)\n // Replay the existing mask. Re-rasterizing a large logo here stalls the first frame.\n for(const p of letters){p.x=p.a;p.y=p.h;p.vx=p.vy=p.time=p.gravity=0}\n entrance(manual)\n wake()\n}\n\nconst input=$('#word')\nlet textTimer\nfunction changeText(value){\n const next=cardText(value)\n if(next!==name){name=next;if(!logo)makeText(false);wake()}\n}\nif(!bare&&!saved.embed&&!saved.logo&&window===parent&&!params.has('text')){\n document.body.classList.add('editable')\n $('#edit').hidden=false\n input.oninput=e=>{\n  clearTimeout(textTimer)\n  if(e.isComposing)return\n  const limited=limitText(input.value)\n  if(limited!==input.value)input.value=limited\n  $('#count').textContent=Array.from(segments?segments.segment(limited):limited).length+'/24'\n  textTimer=setTimeout(()=>changeText(input.value),150)\n }\n input.oncompositionend=()=>input.oninput({isComposing:false})\n input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)input.blur()}\n}\nconst chosen=['silver','gold','copper'].indexOf(params.get('finish'))\nif(chosen>0){setMetal(chosen);palette();dot.classList.remove('show')}\n// On a section embed, one tap pushes a wider ring than a drag. Apply the\n// impulse once so a quick touch still registers between animation frames.\nfunction ripple(x,y){\n if(!options.strength)return\n const radius=options.radius?2*options.radius/cssHeight:.68*min(1,asp)\n disturb()\n for(const p of letters){\n  const dx=p.x-x,dy=p.y-y\n  const d2=dx*dx+dy*dy\n  if(d2>=radius*radius)continue\n  const distance=sqrt(d2)\n  const strength=min(36,radius*3.4*options.strength)*(1-distance/radius)/max(.035,distance)\n  p.vx+=dx*strength\n  p.vy+=dy*strength\n  p.time=max(p.time,clock+.11)\n }\n wake()\n}\nfunction finishTap(e){\n const start=pressStart\n pressStart=null\n const now=performance.now()\n if(e.type!=='pointerup'||now-start.time>=600||hypot(e.clientX-start.x,e.clientY-start.y)>12){\n  previousTap=null\n  return\n }\n const double=previousTap&&previousTap.type===e.pointerType&&now-previousTap.time\u003c330&&\n    hypot(e.clientX-previousTap.x,e.clientY-previousTap.y)\u003c25\n if(double&&options.href){\n  clearTaps()\n  visit.click()\n  return\n }\n previousTap={time:now,type:e.pointerType,x:e.clientX,y:e.clientY}\n if(!options.interactive)return\n if(singleTap||double){\n  if(!options.href)clearTaps()\n  explode(false,start.mx,start.my)\n }else if((options.href||sectionScatter||options.radius||options.strength!==1)&&!burst){\n  ripple(start.mx,start.my)\n }\n}\nfunction track(e){\n const r=cv.getBoundingClientRect()\n if(!r.width||!r.height)return\n mx=asp*clamp((e.clientX-r.left)/r.width*2-1,-1,1);my=clamp(1-2*(e.clientY-r.top)/r.height,-1,1)\n if(!pointer){px=mx;py=my;deadline=previous=0}\n pointer=true\n if(paused&&reduced.matches&&!userPaused)play()\n wake()\n}\nlet nativeMouse=false,nativeHover=false,lastContact=-Infinity\nfunction pressPointer(e){\n if(!(options.interactive||options.href)||e.button!==0)return\n if(e.pointerId!==-1)try{cv.setPointerCapture?.(e.pointerId)}catch{ /* The pointer may have already left. */ }\n pointers.add(e.pointerId)\n if(options.interactive){play();track(e);hold=true}\n if(e.isPrimary&&pointers.size===1)\n  pressStart={id:e.pointerId,x:e.clientX,y:e.clientY,mx,my,time:performance.now()}\n else clearTaps()\n}\nfunction movePointer(e){\n if(e.pointerId===pressStart?.id&&hypot(e.clientX-pressStart.x,e.clientY-pressStart.y)>12)clearTaps()\n if(e.isPrimary&&options.interactive)track(e)\n}\nfunction releasePointer(e){\n if(!pointers.delete(e.pointerId))return\n if(e.pointerId===pressStart?.id)finishTap(e)\n if(!pointers.size){\n  hold=false\n  if(e.pointerType!=='mouse')pointer=false\n }\n}\ncv.onpointerdown=e=>{\n if(e.pointerType==='mouse')nativeMouse=true\n else lastContact=performance.now()\n pressPointer(e)\n}\ncv.onpointermove=e=>{\n if(e.pointerType==='mouse')nativeHover=true\n movePointer(e)\n}\ncv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{\n if(e.pointerType!=='mouse')lastContact=performance.now()\n releasePointer(e)\n}\n// Some touch-enabled hosts deliver real mouse events without mouse pointers.\n// Ignore compatibility events following touch, pen or native pointer input.\nconst mouseOnly=e=>!nativeMouse&&!e.sourceCapabilities?.firesTouchEvents&&\n !e.pointerType&&performance.now()-lastContact>650\nconst mouseEvent=(e,type)=>({type,button:e.button,isPrimary:true,pointerType:'mouse',\n pointerId:-1,clientX:e.clientX,clientY:e.clientY})\ncv.onmousedown=e=>{if(mouseOnly(e))pressPointer(mouseEvent(e,'pointerdown'))}\ncv.onmousemove=e=>{if(!nativeHover&&mouseOnly(e))movePointer(mouseEvent(e,'pointermove'))}\nwindow.addEventListener('mouseup',e=>{\n if(pointers.has(-1))releasePointer(mouseEvent(e,'pointerup'))\n})\ncv.onpointerleave=cv.onmouseleave=()=>{if(!hold)pointer=false}\ncv.oncontextmenu=e=>{if(options.interactive)e.preventDefault()}\n\nwindow.onkeydown=e=>{\n if(!options.interactive||e.target===visit||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return\n if(e.key==='Enter'&&e.target===cv&&!e.repeat){e.preventDefault();play();explode()}\n if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();paused=!paused;userPaused=paused;report();wake()}\n if(e.key.toLowerCase()==='r')restart()\n}\nwindow.onblur=()=>{pointers.clear();clearTaps();hold=pointer=false;}\nfunction visibility(){\n previous=deadline=0\n if(fade&&fade.playState!=='finished'){\n  if(!shown||suspended||document.hidden)fade.pause()\n  else if(fade.playState==='paused')fade.play()\n }\n if(!shown||suspended||document.hidden){endBurst();cancelAnimationFrame(raf);raf=0;pointers.clear();clearTaps();pointer=hold=false}\n else wake()\n}\ndocument.addEventListener('visibilitychange',visibility)\nif('ResizeObserver' in window)new ResizeObserver(()=>{dirty=true;wake()}).observe(cv)\nelse window.addEventListener('resize',()=>{dirty=true;wake()})\nif('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;visibility()}).observe(stage)\ncv.addEventListener('webglcontextlost',e=>{e.preventDefault();endBurst();cancelAnimationFrame(raf);raf=0})\ncv.addEventListener('webglcontextrestored',()=>{\n setupGPU();width=height=typesetAspect=0;dirty=true;restart()\n})\nlet artworkReady=Promise.resolve()\nif(saved.logo){\n cv.style.visibility='hidden'\n resize()\n artworkReady=setLogo(saved.logo).finally(()=>{cv.style.visibility='';wake()})\n}else restart()\nif(params.has('logo')&&parent!==window)cv.style.visibility='hidden'\n// The gallery requests a snapshot of the live shader. No permanent drawing\n// buffer or second WebGL context is needed during animation.\nasync function capture(type){\n if(gl?.isContextLost())throw Error('WebGL unavailable')\n if(dirty)resize()\n const isolate=type==='image/png'\n const originalTint=tint,oldWidth=width,oldHeight=height\n fieldReady=false\n tint=(metalColor||colors[finish]).slice()\n const copy=document.createElement('canvas')\n try{\n  // Keep PNGs sharp even when the preview is phone-sized.\n  if(isolate){\n   const w=min(2048,floor(asp*1280))\n   setResolution(max(1,w),max(1,Math.round(w/asp)))\n  }\n  copy.width=width;copy.height=height\n  amount=0\n  if(isolate){\n   // Keep a clean word even if a drag or the opening scatter is in progress.\n   for(const p of letters)add(p.a,p.h,p.r,p.ink,1)\n  }else typography(0,false)\n  renderDrops(isolate)\n  copy.getContext('2d').drawImage(cv,0,0)\n }finally{\n  if(isolate)setResolution(oldWidth,oldHeight)\n  fieldReady=false;tint=originalTint;draw(0)\n }\n return new Promise((resolve,reject)=>copy.toBlob(blob=>blob?resolve(blob):reject(Error('Image unavailable')),type,.97))\n}\n// Standalone cards also accept controls from their embedding gallery.\nlet subscribed=!saved.embed\nfunction report(){\n if(subscribed&&window!==parent)parent.postMessage({channel:'card',paused,finish},'*')\n}\nwindow.addEventListener('message',event=>{\n const data=event.data\n if(window===parent||event.source!==parent||data?.channel!=='dimensional')return\n if(data.action==='suspend'||data.action==='resume'){\n  suspended=data.action==='suspend';visibility();return\n }\n if(data.action==='sync')subscribed=true\n let rebuild=false,replay=false\n if(data.options){\n  const next=readSettings(data.options)\n  if(Object.keys(next).some(key=>next[key]!==options[key])){\n   rebuild=['font','weight','spacing','switch','interactive','color'].some(key=>next[key]!==options[key])\n   if(next.quality!==options.quality)dirty=true\n   replay=next.intro!==options.intro\n   options=next\n   endBurst();clearTaps()\n   if(!options.interactive){pointers.clear();pointer=hold=false}\n   applyStyle();describeInput();palette();disturb()\n  }\n }\n if(data.placement){\n  const next=placement(data.placement)\n  if(Object.keys(next).some(key=>next[key]!==place[key])){place=next;rebuild=true}\n }\n if(rebuild)makeText(false)\n if([0,1,2].includes(data.finish)&&finish!==data.finish){\n  setMetal(data.finish)\n  dot.classList.remove('show')\n }\n if(typeof data.paused==='boolean'){paused=data.paused;if(!paused)userPaused=false}\n if((!params.has('text')||saved.embed)&&typeof data.text==='string')changeText(data.text)\n if(typeof data.logo==='string'&&(!params.has('text')||saved.embed)){\n  if(data.logo!==logoSource)artworkReady=setLogo(data.logo).then(()=>{cv.style.visibility=''})\n }\n if(replay||data.action==='replay-intro'){\n  artworkReady.then(()=>restart(data.action==='replay-intro'))\n }\n // about:srcdoc inherits its parent's security origin, but its URL origin is null.\n if(data.action==='capture'&&window.origin!=='null'&&event.origin===window.origin&&['image/png','image/jpeg'].includes(data.type)){\n  const reply=blob=>parent.postMessage({channel:'card',id:data.id,blob},event.origin)\n  artworkReady.then(()=>capture(data.type)).then(reply,()=>reply(null))\n }\n if(data.action==='restart')restart()\n wake()\n})\n\u003c/script>\n\u003c/body>\n\u003c/html>\n";
  const nonce = document.currentScript?.nonce;
  const finishes = ['silver', 'gold', 'copper'];
  const attr = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const image = value => typeof value === 'string' && value.length <= 4000000 &&
    /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(value) ? value : '';

  const placement = ['layout','align','valign','padding'];

  const settings = ['color','font','weight','spacing','interactive','radius','strength',
    'scatter-strength','recovery','speed','droplets','switch','background','reflection','intro','href','quality'];

  // A frame cannot paint outside its own viewport. Only the component can
  // lend the scene a temporary, non-interactive surface in the host page.
  function scatterSurface(card, frame, {letters, aspect, metal, color, reach, spill, quality, hitX, hitY}) {
    const scope = card.box === 'viewport' ? null : card.closest('[data-mercury-scope]') || card.closest('header,section,article,dialog');
    const fullscreen = document.fullscreenElement;
    const root = card.closest('dialog[open]') || (fullscreen?.contains(card) ? fullscreen : document.body);
    const bounds = () => {
      const r = scope?.getBoundingClientRect();
      const left = Math.max(0, r?.left ?? 0), top = Math.max(0, r?.top ?? 0);
      return {left, top, w:Math.min(innerWidth, r?.right ?? innerWidth)-left,
        h:Math.min(innerHeight, r?.bottom ?? innerHeight)-top};
    };
    const {w,h} = bounds();
    if (!letters.length || w<1 || h<1 || !root) return;
    const layer = document.createElement('canvas');
    layer.setAttribute('aria-hidden','true');
    layer.dataset.mercuryScatter = '';
    layer.style.cssText = 'position:fixed;display:block;inset:auto;left:0;top:0;max-width:none;max-height:none;pointer-events:none;z-index:2147483646;background:transparent;margin:0;border:0;padding:0';
    const ctx = layer.getContext('2d');
    if (!ctx) return;
    const scale = Math.min(devicePixelRatio || 1,2,Math.sqrt((quality==='low'?900000:2200000)/(w*h)));
    layer.width = Math.max(1,Math.round(w*scale));
    layer.height = Math.max(1,Math.round(h*scale));
    layer.style.width = w+'px';
    layer.style.height = h+'px';
    ctx.scale(layer.width/w,layer.height/h);
    // Bake one polished bead, then sample the actual glyph particles.
    const bead = document.createElement('canvas');
    bead.width = bead.height = 40;
    const g = bead.getContext('2d');
    if (!g) return;
    const [light,mid,dark] = color ? ['#fff',color,'#12131a'] : [
      ['#f7fbff','#a5b4c8','#252934'], ['#fff7b7','#efa838','#673205'],
      ['#ffebdc','#e58d6c','#62281c']
    ][metal];
    const shine = g.createLinearGradient(0,1,5,39);
    for (const [stop,color] of [[0,mid],[.22,light],[.45,mid],[.5,dark],[.65,dark],[.85,light],[1,mid]]) shine.addColorStop(stop,color);
    g.fillStyle=shine; g.strokeStyle=light; g.lineWidth=1.6;
    g.beginPath(); g.arc(20,20,18,0,Math.PI*2); g.fill(); g.stroke();
    const rim=g.createRadialGradient(16,13,3,20,20,18);
    rim.addColorStop(0,'#ffffff55');rim.addColorStop(.53,'#00000000');
    rim.addColorStop(.91,'#08091188');rim.addColorStop(1,'#ffffff88');
    g.fillStyle=rim;g.fill();
    g.fillStyle='white'; g.beginPath(); g.arc(13,11,4,0,Math.PI*2); g.fill();
    // Outside the frame draw the same displaced particles at their physical
    // coordinates. Restrict painting to the spill, never intercept input.
    if (spill) {
      root.append(layer);
      return {
        close: () => layer.remove(),
        draw() {
          const b=bounds(), r=frame.getBoundingClientRect();
          if (!layer.isConnected || Math.abs(b.w-w)>1 || Math.abs(b.h-h)>1) return false;
          const left=r.left-b.left, top=r.top-b.top;
          layer.style.transform='translate('+b.left+'px,'+b.top+'px)';
          const sx=r.width/(2*aspect), sy=r.height/2;
          ctx.clearRect(0,0,w,h);
          ctx.save();
          ctx.beginPath();
          ctx.rect(0,0,w,h);
          ctx.rect(left,top,r.width,r.height);
          ctx.clip('evenodd');
          const stride=Math.max(1,Math.ceil(letters.length/(quality==='low'?2000:5500)));
          for (let i=0;i<letters.length;i+=stride) {
            const p=letters[i];
            if (Math.abs(p.x)<aspect-p.r && Math.abs(p.y)<1-p.r) continue;
            const x=left+r.width/2+p.x*sx, y=top+sy-p.y*sy;
            if (x<-10||y<-10||x>w+10||y>h+10) continue;
            const size=Math.min(14,Math.max(1.6,p.r*sy*(1.5+1.9*p.seed)*Math.sqrt(stride)));
            ctx.drawImage(bead,x-size/2,y-size/2,size,size);
          }
          ctx.restore();
          return true;
        }
      };
    }
    const count = Math.min(letters.length,Math.round(Math.min(1150,(320+w*.54)*(quality==='low'?.6:1))));
    const points = Array.from({length:count},(_,i)=>{
      const p=letters[Math.floor((i+Math.random())*letters.length/count)];
      const mass=Math.random()**3, depth=Math.random()*.58-.24;
      return {p,mass,depth,size:1.6+mass*8+Math.random()**10*7};
    }).sort((a,b)=>a.depth-b.depth);
    // Launch from the glyph in CSS pixels, never from an ellipse scaled to
    // the page. Vary direction, depth and mass once, outside the render loop.
    function launch(x,y) {
      const wave=Math.random()*Math.PI*2;
      const extent=Math.hypot(w,h)*.51*(reach<=1?reach**.8:1+.52*Math.log(reach));
      for(const d of points){
        const p=d.p;
        const outward=Math.atan2(y-p.h,p.a-x);
        const swirl=Math.sin(p.a*5+p.h*3+wave)+.6*Math.cos(p.h*8-p.a*3+wave);
        const angle=outward+swirl+(Math.random()-.5)*3.7;
        const speed=extent*(.2+.85*Math.random())*(1-.45*d.mass);
        d.vx=Math.cos(angle)*speed;
        d.vy=Math.sin(angle)*speed-Math.min(h*.18,extent*.21);
        d.gravity=Math.min(h*.17,extent*.22)*(.42+.75*d.mass);
        d.delay=.024*Math.min(3,Math.hypot(p.a-x,p.h-y))+.06*Math.random();
        d.drag=2.7+Math.random()*1.6;
        d.returnAt=.57+Math.random()*.46;
        d.startX=d.lastX;d.startY=d.lastY;
      }
    }
    launch(hitX,hitY);
    function rebound(pos,limit){
      // A strong burst in a thin banner may cross both edges.
      while(pos<0||pos>limit)pos=pos<0?-pos*.48:limit-(pos-limit)*.48;
      return pos;
    }
    root.append(layer);
    const smooth = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x);
    let opacity = 0, from = 0;
    return {
      close: () => layer.remove(),
      // Redirect a moving cloud on a second tap without flashing the title.
      replay(x,y) {
        if (!layer.isConnected) return false;
        from = opacity;
        launch(x,y);
        return true;
      },
      draw(t) {
        const b = bounds(), r = frame.getBoundingClientRect();
        if (!layer.isConnected || t>=2.26 || Math.abs(b.w-w)>1 || Math.abs(b.h-h)>1) return 1;
        layer.style.transform = 'translate('+b.left+'px,'+b.top+'px)';
        ctx.clearRect(0,0,w,h);
        opacity = (from+(1-from)*smooth(t/.14))*(1-smooth((t-1.97)/.28));
        ctx.globalAlpha=opacity;
        const sx=r.width/(2*aspect), sy=r.height/2;
        for (const d of points) {
          const age=Math.max(0,t-d.delay);
          const travel=1-Math.exp(-d.drag*age);
          const back=smooth((t-d.returnAt)/(1.95+.22*d.mass-d.returnAt));
          const ox=r.left-b.left+r.width/2+d.p.x*sx, oy=r.top-b.top+sy-d.p.y*sy;
          const perspective=1/(1-d.depth*travel*(1-back));
          const distance=travel*perspective;
          const tx=rebound((d.startX??ox)+d.vx*distance,w);
          const ty=rebound((d.startY??oy)+d.vy*distance+d.gravity*age*age,h);
          const x=d.lastX=tx+(ox-tx)*back;
          const y=d.lastY=ty+(oy-ty)*back;
          const size=d.size*perspective*(1-.38*back);
          ctx.drawImage(bead,x-size/2,y-size/2,size,size);
        }
        return 1-opacity;
      }
    };
  }
  class MercuryCard extends HTMLElement {
    static observedAttributes = ['text', 'finish', 'mode', 'logo', 'box', 'trigger', ...placement, ...settings];

    // The same document is used for the live frame and portable HTML exports.
    static documentFor({text, finish, mode, logo, trigger, ...options} = {}) {
      const metal = finishes.includes(finish) ? finish : 'silver';
      const data = image(logo);
      const artwork = data ? 'data-logo="' + data + '"' : 'data-text="' + attr(text || 'MTSK') + '"';
      const attrs = artwork + ' data-finish="' + metal + '" data-mode="' + (mode === 'text' ? 'text' : 'card') + '"';
      const gesture = trigger === 'tap' ? ' data-trigger="tap"' : '';
      const attrsExtra = [...placement,...settings].filter(key => options[key] != null)
        .map(key => ' data-' + key + '="' + attr(String(options[key])) + '"').join('');
      return scene.replace('<html lang="en">', () => '<html lang="en" data-embed="1" ' + attrs + gesture + attrsExtra + '>');
    }

    #frame;
    #ready = false;
    #pending = false;
    #replay = false;
    #mode;
    #linkReturn;
    #burst;
    #spill;
    #queued = false;
    #clearLayers() {
      this.#burst?.close();
      this.#spill?.close();
      this.#burst = this.#spill = null;
    }
    get text() { return this.getAttribute('text') || 'MTSK'; }
    set text(value) { this.setAttribute('text', value); }
    get finish() { return this.getAttribute('finish') || 'silver'; }
    set finish(value) { this.setAttribute('finish', value); }
    get mode() { return this.getAttribute('mode') || 'card'; }
    set mode(value) { this.setAttribute('mode', value); }
    get logo() { return this.getAttribute('logo') || ''; }
    set logo(value) { this.setAttribute('logo', value); }
    get box() { return ['no','viewport'].includes(this.getAttribute('box')) ? this.getAttribute('box') : 'yes'; }
    set box(value) { this.setAttribute('box', value); }
    get trigger() { return this.getAttribute('trigger') === 'tap' ? 'tap' : 'double'; }
    set trigger(value) { this.setAttribute('trigger', value); }
    get options() {
      return Object.fromEntries(settings.map(key => [key, this.getAttribute(key)]));
    }
    get placement() {
      return Object.fromEntries(placement.map(key => [key, this.getAttribute(key)]));
    }

    connectedCallback() {
      if (this.#frame) return;
      const f = this.#frame = document.createElement('iframe');
      if (getComputedStyle(this).display === 'inline') this.style.display = 'block';
      f.style.cssText = 'display:block;width:100%;height:100%;aspect-ratio:var(--mercury-ratio,3.5);border:0;background:transparent;color-scheme:normal;pointer-events:auto';
      f.loading = 'lazy';
      f.addEventListener('load', () => {
        const canvas = f.contentDocument?.querySelector('canvas');
        if (this.#frame !== f || !canvas || f.contentDocument.URL !== 'about:srcdoc') return;
        // Firefox can stop generating clicks in the parent after a touch opens
        // a tab from an iframe. Refresh just its layout on return, without a
        // navigation, a new WebGL context or a second synthetic click.
        if (CSS.supports('-moz-appearance', 'none')) {
          let touched = false;
          f.contentDocument.addEventListener('pointerdown', e => { touched = e.pointerType === 'touch'; }, true);
          f.contentDocument.querySelector('#visit')?.addEventListener('click', () => {
            if (!touched) return;
            const child = f.contentWindow;
            this.#linkReturn?.abort();
            const controller = this.#linkReturn = new AbortController();
            const {signal} = controller;
            const refresh = () => {
              if (signal.aborted || document.hidden) return;
              controller.abort();
              this.#linkReturn = null;
              if (this.#frame !== f) return;
              const display = f.style.display;
              f.style.display = 'none';
              void f.offsetWidth;
              f.style.display = display;
            };
            child.addEventListener('focus', refresh, {signal});
            window.addEventListener('focus', refresh, {signal});
            document.addEventListener('visibilitychange', refresh, {signal});
            // A blocked popup never moves focus away from the frame.
            child.setTimeout(refresh, 220);
          });
        }
        canvas.addEventListener('mercury-burst', e => {
          if (this.box === 'yes' || this.#frame !== f) return;
          this.#clearLayers();
          const surface = scatterSurface(this,f,e.detail);
          if (!surface) return;
          if (e.detail.spill) this.#spill = surface;
          else this.#burst = surface;
          e.detail.surface = {
            draw: surface.draw,
            replay: surface.replay,
            close: () => {
              surface.close();
              if (this.#burst === surface) this.#burst = null;
              if (this.#spill === surface) this.#spill = null;
            }
          };
        });
        this.#gesture();
        this.#ready = true;
        if (this.#pending) this.#sync();
        this.dispatchEvent(new Event('mercury-ready'));
      });
      this.#mount();
      this.append(f);
    }

    connectedMoveCallback() {}

    disconnectedCallback() {
      this.#clearLayers();
      this.#linkReturn?.abort();
      this.#frame?.remove();
      this.#frame = null;
      this.#ready = this.#pending = this.#replay = false;
    }

    attributeChangedCallback(key, before, after) {
      if (!this.#frame || before === after) return;
      if (key === 'box' || key === 'trigger') {
        if (key === 'box') this.#clearLayers();
        this.#gesture();
        return;
      }
      if (key === 'mode' && this.mode !== this.#mode) this.#mount();
      else this.#queueSync();
    }

    replay() {
      // Send the requested intro together with any edits in this turn.
      this.#replay = true;
      this.#queueSync();
    }
    #queueSync() {
      if (this.#queued) return;
      this.#queued = true;
      queueMicrotask(() => {
        this.#queued = false;
        if (this.#frame) this.#sync();
      });
    }

    #gesture() {
      this.#frame.contentDocument?.querySelector('canvas')?.dispatchEvent(
        new CustomEvent('mercury-input', {detail:{trigger:this.trigger,box:this.box}})
      );
    }

    #mount() {
      this.#clearLayers();
      this.#ready = false;
      this.#pending = this.#replay;
      this.#mode = this.mode;
      this.#frame.title = this.logo ? 'Mercury logo' : 'Mercury lettering · ' + this.text;
      let html = MercuryCard.documentFor({text:this.text, finish:this.finish, mode:this.mode, logo:this.logo, trigger:this.trigger, ...this.placement, ...this.options});
      if (nonce) {
        const token = attr(nonce);
        html = html.replace(/<(script|style)>/g, (_, tag) => '<' + tag + ' nonce="' + token + '">');
      }
      this.#frame.srcdoc = html;
    }

    #sync() {
      if (!this.#ready) { this.#pending = true; return; }
      this.#pending = false;
      const f = this.#frame;
      f.title = this.logo ? 'Mercury logo' : 'Mercury lettering · ' + this.text;
      // Only message the document we mounted. No external frame or asset fetch.
      if (f.contentDocument?.URL !== 'about:srcdoc') return;
      f.contentWindow.postMessage({
        action: this.#replay ? 'replay-intro' : undefined,
        channel: 'dimensional', text: this.text, logo: image(this.logo),
        finish: Math.max(0, finishes.indexOf(this.finish)), placement:this.placement, options:this.options
      }, location.origin === 'null' || location.protocol === 'file:' ? '*' : location.origin);
      this.#replay = false;
    }
  }
  customElements.define('mercury-card', MercuryCard);
})();
