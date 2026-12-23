{
const cv=document.getElementById('scene'),stage=cv.parentElement;
try{
  const T=THREE,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  T.ColorManagement.legacyMode=false;
  const R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setPixelRatio(Math.min(devicePixelRatio,2));
  const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,80),root=new T.Group();S.add(root);
  S.add(new T.HemisphereLight('#ffffff','#c9c9bd',.75));
  const sun=new T.DirectionalLight('#fffdf5',1.05);sun.position.set(-5,9,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
  Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});S.add(sun);

  const M=(c,r=.55)=>new T.MeshStandardMaterial({color:c,roughness:r});
  const ink=M('#1c1c1c'),white=M('#fafaf5'),red=M('#1c1c1c'),lil=M('#3a3a3a'),sunM=M('#b4ff34'),paper=M('#e9e8de',.9),wood=M('#b4ff34',.7);
  const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const grp=(p,x,y,z,ry=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
  // balok bersudut bulat, tebal ke arah y
  const slab=(w,h,d,r=.12)=>{const b=Math.min(.03,h/3),s=new T.Shape(),x=w/2-b,z=d/2-b;
    s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.quadraticCurveTo(x,-z,x,-z+r);s.lineTo(x,z-r);s.quadraticCurveTo(x,z,x-r,z);s.lineTo(-x+r,z);s.quadraticCurveTo(-x,z,-x,z-r);s.lineTo(-x,-z+r);s.quadraticCurveTo(-x,-z,-x+r,-z);
    const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});g.rotateX(-Math.PI/2);g.translate(0,-h/2+b,0);return g};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return new T.MeshBasicMaterial({map:t,toneMapped:false})};
  const box=(c,f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()};

  // meja
  const top=add(root,new T.CylinderGeometry(4.1,4.1,.3,72),wood,0,-.15,0);top.castShadow=false;
  add(root,new T.CylinderGeometry(3.7,3.4,.35,72),ink,0,-.47,0);

  // laptop
  const lap=grp(root,-1,0,-.35,.28);
  add(lap,slab(3.3,.16,2.1,.18),white,0,.1,0);
  const keys=new T.InstancedMesh(slab(.2,.05,.2,.04),lil,48),m4=new T.Matrix4();
  for(let i=0;i<48;i++)keys.setMatrixAt(i,m4.makeTranslation(-1.32+(i%12)*.24,.2,-.68+(i/12|0)*.25));lap.add(keys);
  add(lap,slab(.95,.02,.55,.06),lil,0,.185,.62);
  const lid=grp(lap,0,.17,-1.02);lid.rotation.x=-.28;
  add(lid,slab(3.3,.1,2.15,.18),white,0,1.07,0).rotation.x=Math.PI/2;
  const scr=new T.Mesh(new T.PlaneGeometry(3.06,1.9),tex(1024,636,(c,w,h)=>{
    box(c,'#fff',0,0,w,h);box(c,'#111111',0,0,w,64);['#f5f4ee','#b4ff34','#8d8d84'].forEach((f,i)=>box(c,f,28+i*38,22,22,22,11));box(c,'#3a3a3a',170,16,600,32,16);
    box(c,'#b4ff34',0,64,w,330);box(c,'#111111',60,130,400,40,8);box(c,'#111111',60,186,300,40,8);box(c,'#11111199',60,250,340,14,7);box(c,'#11111199',60,276,280,14,7);box(c,'#111111',60,316,170,48,12);
    box(c,'#8d8d84',600,110,350,240,24);c.fillStyle='#fff';c.beginPath();c.arc(870,170,32,0,7);c.fill();c.fillStyle='#111111';c.beginPath();c.moveTo(600,340);c.lineTo(720,200);c.lineTo(800,290);c.lineTo(850,240);c.lineTo(950,340);c.fill();
    [0,1,2].forEach(i=>{box(c,['#deddd3','#b4ff34','#c9c8bd'][i],60+i*310,430,280,170,18);box(c,'#111111',84+i*310,540,150,16,8);box(c,'#11111177',84+i*310,568,200,12,6)})}));
  scr.position.set(0,1.07,.056);lid.add(scr);

  // ponsel
  const ph=grp(root,1.15,0,1.75,-.22),pb=grp(ph,0,.06,0);pb.rotation.x=-.24;
  const body=add(pb,slab(.98,.12,1.95,.17),ink,0,.98,0);body.rotation.x=Math.PI/2;
  const ps=new T.Mesh(new T.PlaneGeometry(.86,1.8),tex(430,900,(c,w,h)=>{
    box(c,'#fff',0,0,w,h);box(c,'#111111',0,0,w,330);box(c,'#fff',36,80,210,30,10);box(c,'#ffffffbb',36,126,150,18,9);
    c.lineWidth=26;c.strokeStyle='#ffffff55';c.beginPath();c.arc(320,190,66,0,7);c.stroke();c.strokeStyle='#b4ff34';c.beginPath();c.arc(320,190,66,-1.57,2.6);c.stroke();
    [0,1,2,3].forEach(i=>{const y=366+i*104;box(c,'#efeee6',30,y,370,86,20);box(c,['#8d8d84','#b4ff34','#111111','#111111'][i],46,y+16,54,54,16);box(c,'#111111',120,y+22,150,16,8);box(c,'#11111166',120,y+50,220,12,6)});
    box(c,'#111111',30,800,370,70,35);[90,215,340].forEach((x,i)=>{c.fillStyle=i?'#ffffff88':'#b4ff34';c.beginPath();c.arc(x,835,14,0,7);c.fill()})}));
  ps.position.set(0,.98,.064);pb.add(ps);
  add(ph,slab(.7,.14,.5,.08),ink,0,.07,-.02);

  // buku dan toga
  const bk=grp(root,2.25,0,-.55,-.3);
  [[red,2,1.45,.05],[M('#8d8d84'),1.85,1.35,-.12],[white,1.7,1.25,.1]].forEach(([m,w,d,r],i)=>{const g=grp(bk,0,i*.38,0,r);add(g,slab(w,.05,d,.05),m,0,.03,0);add(g,new T.BoxGeometry(w-.1,.27,d-.12),paper,.02,.185,0);add(g,slab(w,.05,d,.05),m,0,.345,0);add(g,new T.BoxGeometry(.05,.34,d-.06),m,-w/2+.03,.187,0)});
  const cap=grp(bk,0,1.14,0,.5);
  add(cap,new T.CylinderGeometry(.5,.56,.36,40),ink,0,.18,0);
  add(cap,slab(1.55,.07,1.55,.04),ink,0,.4,0);add(cap,new T.CylinderGeometry(.07,.07,.06,20),sunM,0,.46,0);
  const cord=add(cap,new T.CylinderGeometry(.018,.018,.78,8),sunM,.38,.45,.0);cord.rotation.z=Math.PI/2;
  const tas=grp(cap,.8,.45,0);add(tas,new T.CylinderGeometry(.018,.018,.4,8),sunM,0,-.2,0);add(tas,new T.CylinderGeometry(.035,.08,.3,14),sunM,0,-.5,0);

  // benda melayang
  const tag=grp(root,-2.6,3.35,-.3,.3),bar=(x,y,r,l,m)=>{const o=add(tag,slab(.17,.17,l,.05),m,x,y,0);o.rotation.set(Math.PI/2,0,0);const h=grp(tag,x,y,0);h.add(o);o.position.set(0,0,0);h.rotation.z=r};
  bar(-.55,.17,-.85,.58,sunM);bar(-.55,-.17,.85,.58,sunM);bar(.55,.17,.85,.58,sunM);bar(.55,-.17,-.85,.58,sunM);bar(0,0,-.3,.95,M('#8d8d84'));
  const pen=grp(root,2.75,2.9,-.3);pen.rotation.z=-.6;
  add(pen,new T.CylinderGeometry(.11,.11,1.15,6),sunM);add(pen,new T.ConeGeometry(.11,.26,6),paper,0,-.705,0).rotation.x=Math.PI;add(pen,new T.ConeGeometry(.04,.1,6),ink,0,-.79,0).rotation.x=Math.PI;add(pen,new T.CylinderGeometry(.115,.115,.14,16),red,0,.63,0);
  const mug=grp(root,-2.75,0,1.35,2.6);add(mug,new T.CylinderGeometry(.36,.32,.72,36),red,0,.36,0);add(mug,new T.CylinderGeometry(.3,.3,.02,36),ink,0,.72,0);add(mug,new T.TorusGeometry(.2,.055,12,28),red,.4,.37,0);

  // balon chat: social media management
  const chat=grp(root,1,3.5,-.5,-.1);
  add(chat,slab(1.5,.26,1.1,.26),sunM).rotation.x=Math.PI/2;
  const ekor=add(chat,new T.ConeGeometry(.2,.42,4),sunM,-.38,-.66,0);ekor.rotation.set(0,Math.PI/4,Math.PI-.25);ekor.scale.z=.7;
  const hs=new T.Shape();hs.moveTo(0,-.3);hs.bezierCurveTo(-.12,-.18,-.36,-.02,-.36,.14);hs.bezierCurveTo(-.36,.36,-.08,.38,0,.17);hs.bezierCurveTo(.08,.38,.36,.36,.36,.14);hs.bezierCurveTo(.36,-.02,.12,-.18,0,-.3);
  add(chat,new T.ExtrudeGeometry(hs,{depth:.06,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16}),ink,0,-.01,.13);

  // bel resepsionis: branding hospitality
  const bel=grp(root,-.75,0,2.45);
  add(bel,new T.CylinderGeometry(.62,.66,.14,48),ink,0,.07,0);
  add(bel,new T.SphereGeometry(.53,48,24,0,Math.PI*2,0,Math.PI/2),M('#fafaf5',.25),0,.17,0);
  add(bel,new T.CylinderGeometry(.54,.54,.05,48),lil,0,.165,0);
  add(bel,new T.CylinderGeometry(.05,.05,.14,16),ink,0,.74,0);add(bel,new T.CylinderGeometry(.14,.14,.07,28),ink,0,.83,0);

  // server: IT consultant
  const srv=grp(root,1,0,-2.35,.05);
  add(srv,slab(1.15,2.1,1.05,.12),M('#8d8d84'),0,1.05,0);
  for(let i=0;i<4;i++){const y=.33+i*.47;add(srv,new T.BoxGeometry(.95,.38,.06),ink,0,y,.52);
    add(srv,new T.BoxGeometry(.42,.05,.03),M('#8d8d84'),-.18,y+.06,.55);add(srv,new T.BoxGeometry(.42,.05,.03),M('#8d8d84'),-.18,y-.06,.55);
    [.2,.34].forEach((x,k)=>add(srv,new T.SphereGeometry(.045,14,10),k&&i%2?white:sunM,x,y,.55))}

  // interaksi
  const items=[lap,ph,bk,chat,bel,srv],alas=items.map(o=>o.position.y),turn=[.1,-.12,-.42,-.05,.12,.32],btn=[0,1,2,3,4,5].map(i=>document.getElementById('p'+i));
  let on=-1,drag=0,want=0,px=null,moved=0,seen=true,raf=0,mx=0;
  const pick=i=>{on=on===i?-1:i;drag=0;btn.forEach((b,k)=>b.setAttribute('aria-pressed',k===on));kick()};
  btn.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
  cv.addEventListener('pointerdown',e=>{px=e.clientX;moved=0;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;if(px!==null){const d=e.clientX-px;px=e.clientX;moved+=Math.abs(d);drag+=d*.008}kick()});
  cv.addEventListener('pointercancel',()=>px=null);
  cv.addEventListener('pointerup',e=>{px=null;if(moved>6)return;const r=cv.getBoundingClientRect(),q=new T.Raycaster();q.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
    const h=q.intersectObjects(items,true)[0];if(h){let o=h.object;while(o&&!items.includes(o))o=o.parent;pick(items.indexOf(o))}});
  const draw=(t,k)=>{
    const s=still?0:t/1000;want=(on<0?-.08+Math.sin(s*.35)*.16:turn[on])+drag+(px===null&&!still?mx*.12:0);
    root.rotation.y+=(want-root.rotation.y)*k;
    items.forEach((o,i)=>{o.position.y+=(alas[i]+(i===on?.35:0)+(o===chat?Math.sin(s*1.2+1)*.12:0)-o.position.y)*k;const z=o.scale.x+((i===on?1.12:1)-o.scale.x)*k;o.scale.setScalar(z)});
    tag.position.y=3.35+Math.sin(s*1.1)*.12;pen.position.y=2.9+Math.sin(s*1.3+2)*.14;pen.rotation.y=s*.5;tas.rotation.z=Math.sin(s*1.6)*.08;
    R.render(S,cam)};
  const loop=t=>{raf=0;draw(t,.08);if(seen&&!still)raf=requestAnimationFrame(loop)};
  const kick=()=>{if(still)draw(0,1);else if(!raf&&seen)raf=requestAnimationFrame(loop)};
  const ro=new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;const d=16.6*Math.max(1,1.12/cam.aspect);cam.position.set(0,d*.36,d*.93);cam.lookAt(0,.62,0);cam.updateProjectionMatrix();draw(performance.now(),still?1:.08)});ro.observe(stage);
  const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()});io.observe(stage);
}catch(err){console.warn(err);stage.classList.add('nogl')}
}
