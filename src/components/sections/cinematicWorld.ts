import * as THREE from "three";

export interface WorldHandle{render(progress:number,time:number):void;dispose():void}
const clamp=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=(a:number,b:number,x:number)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const V=(x:number,y:number,z:number)=>new THREE.Vector3(x,y,z);

export function createCinematicWorld(host:HTMLDivElement):WorldHandle{
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
 renderer.setClearColor(0x131b20);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1.08;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();
 scene.background=new THREE.Color(0x131b20);
 scene.fog=new THREE.FogExp2(0x1b2529,.017);
 const camera=new THREE.PerspectiveCamera(49,1,.05,220);
 const ambient=new THREE.HemisphereLight(0xb4cbd0,0x524337,1.35);scene.add(ambient);
 const moon=new THREE.DirectionalLight(0xc0d4e4,1.75);moon.position.set(-12,23,-12);
 moon.castShadow=true;const shadowSize=window.innerWidth<900?1024:2048;moon.shadow.mapSize.set(shadowSize,shadowSize);moon.shadow.camera.left=-16;moon.shadow.camera.right=16;moon.shadow.camera.top=20;moon.shadow.camera.bottom=-20;moon.shadow.bias=-.0006;scene.add(moon,moon.target);
 const fill=new THREE.DirectionalLight(0xf3be85,.8);fill.position.set(13,10,5);scene.add(fill);
 const mats=new Map<string,THREE.MeshStandardMaterial>(), geometries=new Map<string,THREE.BufferGeometry>();
 const otherMaterials:THREE.Material[]=[];
 const textures:THREE.Texture[]=[];
 function material(c:number,rough=.65,metal=.12,em=0,ei=0){
  const key=[c,rough,metal,em,ei].join("-");
  if(!mats.has(key))mats.set(key,new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,emissive:em,emissiveIntensity:ei}));
  return mats.get(key)!;
 }
 const body=material(0xe9e6db,.32,.28),dark=material(0x101822,.48,.45),rubber=material(0x101217,.93,.01),chrome=material(0x9ca7b4,.23,.85),glass=material(0x26373e,.16,.48),stripe=material(0xd3b94e,.48,.15),teal=material(0x287a7c,.45,.2),whiteLight=material(0xcfe8ff,.25,.1,0xcdeaff,2.7),redLight=material(0xa11922,.3,.2,0xff1523,3),amber=material(0xe5aa41,.4,.1,0xffa52f,1.4),interior=material(0xa0b2b9,.65,.1);
 function geo(key:string,fn:()=>THREE.BufferGeometry){let g=geometries.get(key);if(!g){g=fn();geometries.set(key,g);}return g;}
 function mesh(parent:THREE.Object3D,g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,shadow=false){
  const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o;
 }
 function box(parent:THREE.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material,shadow=false){
  return mesh(parent,geo(`b:${w},${h},${d}`,()=>new THREE.BoxGeometry(w,h,d)),m,x,y,z,shadow);
 }
 function cylinder(parent:THREE.Object3D,r:number,h:number,x:number,y:number,z:number,m:THREE.Material,segments=16){
  return mesh(parent,geo(`c:${r},${h},${segments}`,()=>new THREE.CylinderGeometry(r,r,h,segments)),m,x,y,z);
 }
 function plane(parent:THREE.Object3D,w:number,h:number,x:number,y:number,z:number,m:THREE.Material){
  return mesh(parent,geo(`p:${w},${h}`,()=>new THREE.PlaneGeometry(w,h)),m,x,y,z);
 }
 let seed=3187;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 // Original seeded surface textures, created locally; no external assets.
 function surfaceTexture(base:[number,number,number],amount:number,repeatX:number,repeatY:number,kind:"asphalt"|"stone"|"rubber"){
  const canvas=document.createElement("canvas");canvas.width=256;canvas.height=256;
  const c=canvas.getContext("2d");if(!c)throw new Error("Canvas unavailable");
  const im=c.createImageData(256,256);
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   const j=(y*256+x)*4;const grain=(rand()-.5)*amount;const mottling=(Math.sin(x*.17)*Math.cos(y*.11)+Math.cos(x*.043+y*.073))*amount*.16;
   for(let k=0;k<3;k++)im.data[j+k]=base[k]+grain+mottling;
   im.data[j+3]=255;
  }
  c.putImageData(im,0,0);
  if(kind==="asphalt"){for(let n=0;n<1700;n++){const x=rand()*256,y=rand()*256;const v=65+Math.round(rand()*65);c.fillStyle=`rgba(${v},${v},${v},.20)`;c.fillRect(x,y,1+rand()*2,1+rand()*2);}}
  if(kind==="stone"){c.strokeStyle="rgba(25,27,24,.25)";c.lineWidth=1;for(let y=0;y<256;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(256,y);c.stroke();for(let x=(y/32%2)*32;x<256;x+=64){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+32);c.stroke();}}}
  if(kind==="rubber"){c.strokeStyle="rgba(0,0,0,.4)";for(let x=0;x<256;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x+8,128);c.lineTo(x,256);c.stroke();}}
  const tx=new THREE.CanvasTexture(canvas);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(repeatX,repeatY);tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());textures.push(tx);return tx;
 }
 // Environmental reflections: broad sky, warm practical lights and a dark ground.
 const envCanvas=document.createElement("canvas");envCanvas.width=1024;envCanvas.height=512;
 const ec=envCanvas.getContext("2d")!;
 const eg=ec.createLinearGradient(0,0,0,512);eg.addColorStop(0,"#253d54");eg.addColorStop(.38,"#596f7d");eg.addColorStop(.5,"#9c8b70");eg.addColorStop(.56,"#383d38");eg.addColorStop(1,"#171a1b");ec.fillStyle=eg;ec.fillRect(0,0,1024,512);
 for(const [x,y,w,h,col] of [[85,172,46,13,"#e2c29c"],[281,205,64,16,"#f2dfb6"],[610,157,83,22,"#adc6e1"],[842,207,55,14,"#d4a47b"]] as const){ec.fillStyle=col;ec.fillRect(x,y,w,h);}
 const env=new THREE.CanvasTexture(envCanvas);env.colorSpace=THREE.SRGBColorSpace;env.mapping=THREE.EquirectangularReflectionMapping;textures.push(env);scene.environment=env;
 // Shallow bevels catch light and remove the toy-block appearance of the bodywork.
 function roundedBox(parent:THREE.Object3D,w:number,h:number,d:number,r:number,x:number,y:number,z:number,m:THREE.Material,shadow=false){
  const b=Math.min(r,w*.23,h*.23,d*.23);
  const geom=geo(`round:${w},${h},${d},${b}`,()=>{
   const X=w/2-b,Y=h/2-b;const shape=new THREE.Shape();
   shape.moveTo(-X,-Y);shape.lineTo(X,-Y);shape.lineTo(X,Y);shape.lineTo(-X,Y);shape.closePath();
   const g=new THREE.ExtrudeGeometry(shape,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3,steps:1,curveSegments:2});g.translate(0,0,-d/2+b);g.computeVertexNormals();return g;
  });
  return mesh(parent,geom,m,x,y,z,shadow);
 }
 function sign(text:string,sub="",bg="#0c2538",fg="#f1f5ef"){
  const canvas=document.createElement("canvas");canvas.width=768;canvas.height=160;
  const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas unavailable");
  ctx.fillStyle=bg;ctx.fillRect(0,0,768,160);
  ctx.strokeStyle=fg;ctx.globalAlpha=.6;ctx.strokeRect(8,8,752,144);ctx.globalAlpha=1;
  ctx.fillStyle=fg;ctx.textAlign="center";ctx.textBaseline="middle";ctx.font=`bold ${sub?67:82}px Arial`;ctx.fillText(text,384,sub?61:80,720);
  if(sub){ctx.font="bold 24px monospace";ctx.fillText(sub,384,123,720);}
  const tx=new THREE.CanvasTexture(canvas);tx.colorSpace=THREE.SRGBColorSpace;textures.push(tx);
  const m=new THREE.MeshBasicMaterial({map:tx});otherMaterials.push(m);return m;
 }
 const asphalt=material(0xc9cbc5,.57,.10),pavement=material(0xd0cdc4,.91,0),lane=material(0x9d9c8d,.78,.02);
 asphalt.map=surfaceTexture([55,61,62],42,28,40,"asphalt");
 pavement.map=surfaceTexture([101,99,88],24,1,42,"stone");
 rubber.map=surfaceTexture([110,110,110],24,2,1,"rubber");
 asphalt.envMapIntensity=.55;body.envMapIntensity=.85;glass.envMapIntensity=1.15;chrome.envMapIntensity=1.1;

 box(scene,150,.22,200,0,-.12,0,asphalt);
 for(const side of [-1,1]){
  box(scene,3,.18,190,side*7.7,.06,0,pavement);
  box(scene,.16,.22,190,side*6.2,.05,0,material(0x8c9192,.78,.05));
  box(scene,.12,.02,180,side*5.7,.011,0,lane);
 }
 for(let z=-90;z<90;z+=6)box(scene,.13,.025,2.8,0,.013,z,lane);
 for(let i=0;i<8;i++)box(scene,.48,.025,3.8,-4.5+i*1.25,.019,19,lane);
 // Procedural architecture; the city is fictional, not a reconstruction of game assets.
 const facade=[0x8c8173,0xa0927d,0x777d78,0x9d8b70,0x6d777c].map(c=>material(c,.91,.03));
 const plaster=surfaceTexture([178,172,157],26,3,3,"stone");facade.forEach(m=>{m.map=plaster;m.envMapIntensity=.25;});
 const lit=[material(0xe6be83,.75,.05,0xffb367,.8),material(0x8ba9c0,.6,.12,0x7caadd,.45),material(0x343e50,.7,.15)];
 const windows:{x:number;y:number;z:number;side:number;mat:number}[]=[];
 for(const side of [-1,1]){
  for(let i=0;i<15;i++){
   const z=-81+i*11.7,depth=8+rand()*2.5,height=6+Math.floor(rand()*5)*2.8,width=7+rand()*4;
   const x=side*(9.25+width/2);
   box(scene,width,height,depth,x,height/2,z,facade[Math.floor(rand()*facade.length)],true);
   box(scene,width+.38,.23,depth+.38,x,height+.06,z,material(0x262e3b,.8,.12));
   for(let floor=0;floor<Math.floor(height/2.6);floor++){
    for(let n=0;n<3;n++)windows.push({x:side*(9.25-.016),y:1.55+floor*2.6,z:z+(n-1)*depth*.29,side,mat:Math.floor(rand()*lit.length)});
    box(scene,.1,.11,depth,side*9.18,2.5+floor*2.6,z,material(0x90918a,.85,.05));
   }
   if(i%3===0){
    box(scene,.9,.21,depth*.7,side*8.95,2.6,z,material(0x403c32,.75,.18));
    box(scene,.06,1.6,depth*.58,side*9.15,1.13,z,glass);
    for(let n=-2;n<=2;n++)box(scene,.10,1.7,.05,side*9.08,1.13,z+n*depth*.14,dark);
   } else {box(scene,.07,2.1,.95,side*9.14,1.13,z,material(0x3e3a32,.85,.1));}
   // Fine facade trim and roof parapet, with varying heights and material.
   box(scene,.12,.18,depth,side*9.11,Math.min(height-.4,3.15),z,material(0x918777,.82,.05));
   box(scene,.18,.40,depth,side*9.2,height+.27,z,facade[(i+2)%facade.length]);
  }
 }
 for(let k=0;k<lit.length;k++){
  const list=windows.filter(w=>w.mat===k);
  const im=new THREE.InstancedMesh(geo("window",()=>new THREE.BoxGeometry(.045,1.12,1.38)),lit[k],list.length);
  const d=new THREE.Object3D();list.forEach((w,i)=>{d.position.set(w.x,w.y,w.z);d.updateMatrix();im.setMatrixAt(i,d.matrix);});
  scene.add(im);
 }
 const streetMat=material(0x242f3b,.58,.5);
 for(let i=-5;i<=5;i++)for(const side of [-1,1]){
  const z=i*15+4;
  cylinder(scene,.075,6,side*7,3,z,streetMat);
  box(scene,1.2,.09,.16,side*6.5,5.92,z,streetMat);
  box(scene,.42,.09,.28,side*5.94,5.84,z,amber);
  if(Math.abs(i)<=2&&side===1){const l=new THREE.PointLight(0xffcb85,19,15,2);l.position.set(side*5.94,5.63,z);scene.add(l);}
 }
 for(let i=0;i<13;i++){
  const side=i%2?1:-1,z=-65+i*10.4,x=side*7.8;
  cylinder(scene,.14,1.65,x,.85,z,material(0x574a39,.93,0));
  const crown=mesh(scene,geo("tree",()=>new THREE.IcosahedronGeometry(1.05,1)),material(0x263e39,.95,0),x,2.1,z);crown.scale.set(.8,1.5,.9);
 }
 const placard=sign("GRANADA PD","ROLEPLAY / CIUDAD FICTICIA","#13283c","#f2da72");
 const board=plane(scene,4.6,.96,8.95,4.5,14,placard);board.rotation.y=-Math.PI/2;
 // Vehicle, fully modeled rather than a flat sprite.
 const vehicle=new THREE.Group();scene.add(vehicle);
 const wheels:THREE.Group[]=[];
 for(const x of [-.99,.99])for(const z of [-1.56,1.51]){
  const w=new THREE.Group();w.position.set(x,.43,z);vehicle.add(w);wheels.push(w);
  const tyre=cylinder(w,.43,.29,0,0,0,rubber,28);tyre.rotation.z=Math.PI/2;
  const rim=cylinder(w,.245,.31,0,0,0,chrome,20);rim.rotation.z=Math.PI/2;
  for(let n=0;n<5;n++){const a=n*Math.PI*2/5;const stud=cylinder(w,.035,.33,0,Math.cos(a)*.13,Math.sin(a)*.13,dark,8);stud.rotation.z=Math.PI/2;}
 }
 box(vehicle,1.95,.28,4.83,0,.62,0,dark,true);
 roundedBox(vehicle,2.08,.22,4.7,.055,0,.81,.04,body,true);
 // Cab and bonnet
 roundedBox(vehicle,2.0,.62,1.21,.13,0,1.04,1.83,body,true);
 roundedBox(vehicle,1.92,.17,.97,.055,0,1.41,1.96,body);
 roundedBox(vehicle,1.92,.76,1.36,.1,0,1.79,1.11,body,true);
 roundedBox(vehicle,1.73,.59,.075,.016,0,1.89,1.82,glass);
 roundedBox(vehicle,1.83,.12,1.48,.04,0,2.23,1.18,body,true);
 for(const side of [-1,1]){
  box(vehicle,.055,.55,.92,side*.974,1.86,1.19,glass);
  box(vehicle,.08,.08,.16,side*1.02,1.45,1.15,dark);
  box(vehicle,.29,.16,.16,side*1.14,1.8,1.68,dark);
  box(vehicle,.14,.22,.21,side*1.29,1.8,1.68,chrome);
  box(vehicle,.055,.18,1.1,side*1.015,1.13,1.42,stripe);
  // Door shut lines, rubber seals and rocker trim.
  box(vehicle,.012,.67,.018,side*.98,1.41,.84,dark);
  box(vehicle,.018,.036,.80,side*.98,1.58,1.15,dark);
  roundedBox(vehicle,.035,.07,.19,.012,side*1.012,1.56,1.02,chrome);
  box(vehicle,.045,.095,1.3,side*1.02,.92,1.29,dark);
 }
 box(vehicle,1.98,.23,.12,0,.75,2.44,dark);
 box(vehicle,1.11,.25,.04,0,1.03,2.45,dark);
 for(let i=0;i<5;i++)box(vehicle,1.01,.018,.05,0,.92+i*.047,2.48,chrome);
 for(const side of [-1,1]){
  roundedBox(vehicle,.38,.21,.08,.019,side*.77,1.2,2.45,whiteLight);
  box(vehicle,.13,.105,.08,side*.93,.99,2.45,amber);
 }
 // Medical compartment, with actual hollow interior.
 const rear=-2.38;
 box(vehicle,2.07,.15,3.08,0,.91,-.82,interior,true);
 roundedBox(vehicle,2.11,.16,3.13,.052,0,2.61,-.82,body,true);
 box(vehicle,2.07,1.63,.15,0,1.76,.71,body,true);
 for(const side of [-1,1]){
  roundedBox(vehicle,.12,1.63,3.1,.023,side*1.0,1.76,-.82,body,true);
  box(vehicle,.035,.27,3.04,side*1.071,1.19,-.82,stripe);
  box(vehicle,.035,.10,3.04,side*1.071,1.41,-.82,teal);
  box(vehicle,.04,.47,.88,side*1.075,2.06,-.2,glass);
  box(vehicle,.018,.035,3.01,side*1.075,2.48,-.82,chrome);
  box(vehicle,.035,.06,2.95,side*1.077,.99,-.82,dark);
  box(vehicle,.013,.73,.021,side*1.079,1.92,-1.78,dark);
  for(let n=0;n<7;n++)box(vehicle,.016,.095,.15,side*1.085,1.19,-1.89+n*.19,n%2?teal:stripe);
  roundedBox(vehicle,.03,.068,.19,.008,side*1.086,1.62,-1.66,chrome);
  const title=plane(vehicle,1.8,.375,side*1.08,1.79,-.87,sign("AMBULANCIA","GRANADA PD / ROLEPLAY","#f3f0e5","#175261"));title.rotation.y=side*Math.PI/2;
  box(vehicle,.15,.06,1.08,side*.98,2.67,-.82,chrome);
  box(vehicle,.10,.15,.15,side*1.03,1.09,rear-.025,redLight);
  box(vehicle,.10,.15,.15,side*1.03,1.35,rear-.025,amber);
  box(vehicle,.10,.13,.15,side*1.03,2.42,rear-.025,redLight);
 }
 box(vehicle,2.1,.19,.19,0,.69,rear-.055,dark);
 box(vehicle,1.45,.07,.29,0,.57,rear-.24,chrome);
 const doors:THREE.Group[]=[];
 for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*1.025,0,rear);vehicle.add(pivot);doors.push(pivot);
  roundedBox(pivot,1.005,1.58,.11,.025,-side*.5025,1.76,0,body,true);
  box(pivot,.75,.50,.037,-side*.5025,2.1,-.068,glass);
  box(pivot,.75,.50,.025,-side*.5025,2.1,.067,glass);
  box(pivot,.99,.22,.024,-side*.5025,1.21,-.067,stripe);
  box(pivot,.12,.055,.07,-side*.85,1.59,-.085,dark);
  box(pivot,.10,.095,.15,-side*.04,1.25,0,chrome);
  box(pivot,.10,.095,.15,-side*.04,2.28,0,chrome);
 }
 // Interior furnishings
 box(vehicle,.66,.84,2.12,-.59,1.4,-.54,interior);
 box(vehicle,.67,.085,2.16,-.59,1.86,-.54,chrome);
 for(let i=0;i<3;i++){
  box(vehicle,.035,.31,.52,-.247,1.3,-1.23+i*.65,teal);
  box(vehicle,.045,.045,.23,-.224,1.37,-1.23+i*.65,chrome);
 }
 box(vehicle,.42,.16,1.1,.73,1.38,-.75,teal);
 box(vehicle,.12,.46,1.1,.91,1.63,-.75,teal);
 const stretcher=new THREE.Group();vehicle.add(stretcher);
 for(const z of [-1.66,-.34])for(const x of [-.17,.29]){
  cylinder(stretcher,.035,.44,x,1.16,z,chrome);
  const wheel=cylinder(stretcher,.085,.045,x,.99,z,dark);wheel.rotation.z=Math.PI/2;
 }
 box(stretcher,.56,.11,1.81,.06,1.42,-.99,chrome);
 roundedBox(stretcher,.5,.12,1.70,.033,.06,1.535,-.99,teal);
 box(stretcher,.46,.10,.35,.06,1.61,-.35,interior);
 for(const z of [-1.53,-.94])box(stretcher,.53,.018,.08,.06,1.606,z,dark);
 box(vehicle,1.1,.055,.16,0,2.5,-1.35,whiteLight);
 box(vehicle,1.1,.055,.16,0,2.5,-.05,whiteLight);
 const medLight=new THREE.PointLight(0xcdeeff,4,5,2);medLight.position.set(0,2.32,-1);vehicle.add(medLight);
 const compartment=plane(vehicle,.72,.15,-.52,2.2,-1.63,sign("GRANADA PD","","#123d4c","#f6f9fa"));compartment.rotation.y=Math.PI/2;
 // Emergency lighting, soft alternating pulses instead of fast flashes.
 const blueMat=new THREE.MeshStandardMaterial({color:0x1558bb,emissive:0x176cff,emissiveIntensity:2,roughness:.25});
 const redMat=new THREE.MeshStandardMaterial({color:0xb51b28,emissive:0xff1436,emissiveIntensity:2,roughness:.25});otherMaterials.push(blueMat,redMat);
 const blue=new THREE.PointLight(0x2479ff,24,17,2),red=new THREE.PointLight(0xff2944,24,17,2);
 blue.position.set(-.76,2.84,.77);red.position.set(.76,2.84,.77);vehicle.add(blue,red);
 box(vehicle,1.73,.10,.35,0,2.72,.77,dark);
 box(vehicle,.78,.11,.34,-.42,2.83,.77,blueMat);box(vehicle,.78,.11,.34,.42,2.83,.77,redMat);
 box(vehicle,.36,.10,.15,-.78,2.69,-2.14,blueMat);box(vehicle,.36,.10,.15,.78,2.69,-2.14,redMat);
 const lightTextureCanvas=document.createElement("canvas");lightTextureCanvas.width=128;lightTextureCanvas.height=128;
 const lc=lightTextureCanvas.getContext("2d")!;const g=lc.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.15,"rgba(255,255,255,.65)");g.addColorStop(.45,"rgba(255,255,255,.15)");g.addColorStop(1,"rgba(255,255,255,0)");lc.fillStyle=g;lc.fillRect(0,0,128,128);
 const glowTex=new THREE.CanvasTexture(lightTextureCanvas);textures.push(glowTex);
 const glows:[THREE.Sprite,THREE.SpriteMaterial][]=[];
 for(const [x,z,c] of [[-.42,.77,0x217cff],[.42,.77,0xff2944],[-.78,-2.14,0x217cff],[.78,-2.14,0xff2944]]){
  const m=new THREE.SpriteMaterial({map:glowTex,color:c,opacity:.6,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});otherMaterials.push(m);
  const s=new THREE.Sprite(m);s.position.set(x,2.82,z);s.scale.set(1.65,1.65,1);vehicle.add(s);glows.push([s,m]);
 }
 const roadGlowMats=[0x1166ff,0xff163a].map(c=>{const m=new THREE.MeshBasicMaterial({color:c,map:glowTex,transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending});otherMaterials.push(m);return m;});
 const roadGlows=roadGlowMats.map((m,i)=>{const p=plane(scene,7,9,0,.03,0,m);p.rotation.x=-Math.PI/2;p.position.x=i===0?-1.35:1.35;return p;});
 for(const x of [-.75,.75]){
  const l=new THREE.SpotLight(0xbadfff,32,28,.32,.6,2);l.position.set(x,1.19,2.5);l.target.position.set(x,.15,16);vehicle.add(l,l.target);
 }
 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 const shots=[
 {p:0,eye:V(4.6,10.5,15),target:V(0,1,-1),fov:48},
 {p:.18,eye:V(-7,3.8,9),target:V(0,1.2,0),fov:42},
 {p:.40,eye:V(-6.5,2.1,4.6),target:V(0,1.42,.15),fov:46},
 {p:.60,eye:V(4.4,2.55,-6.8),target:V(0,1.65,-1),fov:43},
 {p:.74,eye:V(.05,1.94,-5.7),target:V(0,1.7,-.85),fov:48},
 {p:.89,eye:V(.05,1.99,-1.79),target:V(.03,1.62,.45),fov:70},
 {p:.95,eye:V(.05,2.25,-6.2),target:V(0,1.65,-.55),fov:52},
 {p:1,eye:V(-7,4.2,-8.6),target:V(0,1.5,-.5),fov:46}
 ];
 const eye=new THREE.Vector3(),target=new THREE.Vector3();
 let dead=false;
 function render(p:number,time:number){
  if(dead)return;p=clamp(p);
  const drive=smooth(.04,.59,p),z=mix(-26,12,drive);
  vehicle.position.set(1.8,Math.sin(time*4)*.009*(1-smooth(.5,.63,p)),z);
  wheels.forEach(w=>{w.rotation.x=-(z+26)/.43});
  const opening=smooth(.60,.78,p);doors[0].rotation.y=opening*1.94;doors[1].rotation.y=opening*-1.94;
  // Left door rotates to the left when viewed from behind.
  const wave=(Math.sin(time*2.5)+1)/2;
  const b=.18+.82*wave,r=.18+.82*(1-wave);
  blue.intensity=10+23*b;red.intensity=9+22*r;blueMat.emissiveIntensity=.8+3*b;redMat.emissiveIntensity=.8+3*r;
  glows.forEach(([s,m],i)=>{const a=i%2?r:b;m.opacity=.12+.48*a;s.scale.setScalar(1.15+.8*a);});
  roadGlowMats[0].opacity=.08+.21*b;roadGlowMats[1].opacity=.08+.21*r;
  roadGlows.forEach((o,i)=>{o.position.x=vehicle.position.x+(i===0?-1.3:1.3);o.position.z=z;});
  let i=0;while(i<shots.length-2&&p>shots[i+1].p)i++;
  const a=shots[i],q=shots[i+1],f=smooth(a.p,q.p,p);
  eye.copy(a.eye).lerp(q.eye,f);target.copy(a.target).lerp(q.target,f);
  const mobile=camera.aspect<.8;
  if(mobile&&p<.72){eye.multiplyScalar(1.15);target.y+=.15;}
  camera.position.copy(eye).add(vehicle.position);
  camera.lookAt(target.add(vehicle.position));
  camera.fov=mix(a.fov,q.fov,f)+(mobile?9:0);camera.updateProjectionMatrix();
  moon.target.position.copy(vehicle.position);moon.position.set(vehicle.position.x-12,23,z-12);
  renderer.render(scene,camera);
 }
 return {render,dispose(){
  if(dead)return;dead=true;ro.disconnect();
  geometries.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());otherMaterials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
  renderer.dispose();renderer.domElement.remove();
 }};
}
