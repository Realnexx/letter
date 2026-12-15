import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';

export type Pose = { open:number; turn:number; bounce:number };

export function renderParcel(canvas:HTMLCanvasElement, pose:Pose, reduced:boolean) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl) return;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-1,1,1.15,-1.15,.1,20);
  camera.position.z=6;
  const parcel=new T.Group(), lid=new T.Group();
  scene.add(parcel);
  parcel.add(lid);
  const paper=new T.MeshStandardMaterial({roughness:.38,metalness:.12});
  const silk=new T.MeshStandardMaterial({roughness:.26,metalness:.48,side:T.DoubleSide});
  const lining=new T.MeshStandardMaterial({color:0x65162a});
  const box=(parent:T.Group,w:number,h:number,d:number,x:number,y:number,z:number,mat=paper,r=.012)=>{
    const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),mat);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  };
  // Hollow box, folded ribbon bands, and a separate fitted lid.
  for(const sign of [-1,1]){
    box(parcel,1,.76,.038,0,0,sign*.36);
    box(parcel,.038,.76,.69,sign*.48,0,0);
    box(parcel,.16,.765,.012,0,0,sign*.388,silk);
    box(parcel,1.006,.14,.009,0,0,sign*.38,silk);
    box(parcel,.012,.766,.15,sign*.508,0,0,silk);
    box(parcel,.01,.14,.76,sign*.5,0,0,silk);
  }
  box(parcel,.95,.05,.7,0,-.35,0,lining);
  box(lid,1.065,.15,.83,0,0,0,paper,.021);
  box(lid,.17,.158,.838,0,0,0,silk);
  box(lid,1.074,.159,.16,0,0,0,silk);
  // Sweep a satin strip along each curved loop of the bow.
  for(const sign of [-1,1]){
    const path=new T.CatmullRomCurve3([[0,.13,0],[.23,.34,-.04],[.39,.29,0],[.34,.16,.02],[0,.12,.04]].map(([x,y,z])=>new T.Vector3(sign*x,y,z)));
    const vertices:number[]=[],indices:number[]=[];
    path.getPoints(40).forEach((p,i)=>{
      vertices.push(p.x,p.y-.012,p.z-.065,p.x,p.y+.012,p.z+.065);
      const n=i*2;
      if(i)indices.push(n-2,n-1,n,n,n-1,n+1);
    });
    const strip=new T.BufferGeometry();
    strip.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    strip.setIndex(indices);
    strip.computeVertexNormals();
    lid.add(new T.Mesh(strip,silk));
  }
  box(lid,.145,.13,.19,0,.14,.02,silk,.045);
  // A paper tag hangs just ahead of the ribbon, with its own pivot.
  const label=document.createElement('canvas');
  label.width=384;label.height=240;
  const ink=label.getContext('2d')!;
  ink.fillStyle='#fff5df';ink.fillRect(0,0,384,240);
  ink.fillStyle='#174d3b';ink.textAlign='center';
  ink.font='italic 96px Georgia';ink.fillText('for you',192,127);
  ink.font='bold 28px sans-serif';ink.fillText('WITH CHEER',192,192);
  ink.fillStyle='#b68d48';ink.beginPath();ink.arc(29,27,11,0,Math.PI*2);ink.fill();
  const texture=new T.CanvasTexture(label);
  texture.colorSpace=T.SRGBColorSpace;
  const card=new T.MeshBasicMaterial({map:texture});
  const tag=new T.Mesh(new T.PlaneGeometry(.32,.2),card);
  tag.position.set(.27,-.115,.408);
  parcel.add(tag);
  const ornaments=Array.from({length:3},(_,i)=>{
    const ball=new T.Mesh(new T.SphereGeometry(.067,24,16),i===1?paper:silk);
    parcel.add(ball);
    return ball;
  });
  const stars=new T.Group();
  parcel.add(stars);
  const shape=new T.Shape();
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4,r=i%2?.012:.046;
    const x=Math.cos(angle)*r,y=Math.sin(angle)*r;
    if(i)shape.lineTo(x,y);else shape.moveTo(x,y);
  }
  shape.closePath();
  const sparkle=new T.ExtrudeGeometry(shape,{depth:.01,bevelSize:.002,bevelThickness:.002,bevelSegments:1});
  const light=new T.MeshBasicMaterial({color:0xffedaf});
  for(let i=0;i<14;i++)stars.add(new T.Mesh(sparkle,light));
  scene.add(new T.HemisphereLight(0xfff7ec,0xffc4ba,1.05));
  for(const [x,y,z,power] of [[-4,5,3,2.8],[2,4,-5,2.8],[1,1,4,.42]]){
    const lamp=new T.DirectionalLight(0xfffaf0,power);
    lamp.position.set(x,y,z);scene.add(lamp);
  }
  const glint=new T.PointLight(0xffe7a8,1.6,4);
  scene.add(glint);
  const glow=new T.PointLight(0xffcf72,0,1.3);
  glow.position.y=.55;parcel.add(glow);
  let last=0,dirty=true;
  const resize=new ResizeObserver(()=>{dirty=true;if(reduced)draw(0)});
  resize.observe(canvas);
  function draw(time:number){
    if(document.hidden||gl!.isContextLost()||(!dirty && time-last<1/45))return;
    last=time;
    if(dirty){
      const ratio=Math.min(devicePixelRatio,1.75,900/Math.max(canvas.clientHeight,1));
      renderer.setSize(Math.round(canvas.clientWidth*ratio),Math.round(canvas.clientHeight*ratio),false);
      dirty=false;
    }
    const t=reduced?0:time;
    const {open,bounce,turn}=pose;
    parcel.position.y=-.34+.014*Math.sin(t*2)+bounce*.08;
    parcel.rotation.set(.28+.025*Math.sin(t),-.47+.12*Math.sin(t*.82)+turn,.015+bounce*.12);
    tag.rotation.z=-.21+.055*Math.sin(t*2)+bounce*.35;
    lid.position.set(-.06*open,.4+open*(.36+.024*Math.sin(t*2.3))+.17*bounce,0);
    lid.rotation.set(.05*open,.09*open,-.18*open-.12*bounce);
    glint.position.set(-.8+.85*Math.sin(t*.94),.75,1.35);
    glow.intensity=.32*open;
    ornaments.forEach((ball,i)=>{
      const a=i*2.1+t*.55;
      ball.position.set(Math.cos(a)*.69*open,.25+open*(.22*Math.sin(a*2)+.13)+bounce*.15,Math.sin(a)*.34);
      ball.scale.setScalar(open);
    });
    stars.children.forEach((s,i)=>{
      const f=(i/14+t*.23)%1,a=i*2.4;
      s.position.set(Math.cos(a)*(.26+f*.57),.33+f*.74,Math.sin(a)*.51);
      s.rotation.z=t+i;s.scale.setScalar(Math.sin(f*Math.PI)*open*(.65+bounce));
    });
    renderer.render(scene,camera);
    if(!canvas.dataset.ready)canvas.dataset.ready='true';
  }
  const lost=(e:Event)=>{e.preventDefault();delete canvas.dataset.ready};
  canvas.addEventListener('webglcontextlost',lost);
  const restored=()=>{dirty=true;draw(0)};
  canvas.addEventListener('webglcontextrestored',restored);
  const paint=()=>{
    paper.color.set(canvas.dataset.color!);
    silk.color.set(canvas.dataset.silk!);
    lining.color.copy(paper.color).multiplyScalar(.25);
    dirty=true;draw(0);
  };

  const theme=new MutationObserver(paint);
  theme.observe(canvas,{attributes:true,attributeFilter:['data-color','data-silk']});
  paint();
  const entrance=reduced?null:gsap.fromTo(parcel.scale,{x:.86,y:.86,z:.86},{x:1,y:1,z:1,duration:.75,ease:'back.out(1.7)'});
  if(!reduced)gsap.ticker.add(draw);
  return ()=>{
    entrance?.kill();gsap.ticker.remove(draw);resize.disconnect();theme.disconnect();
    canvas.removeEventListener('webglcontextlost',lost);
    canvas.removeEventListener('webglcontextrestored',restored);
    delete canvas.dataset.ready;
    scene.traverse(obj=>{if(obj instanceof T.Mesh)obj.geometry.dispose()});
    for(const mat of [paper,silk,lining,light])mat.dispose();
    card.dispose();texture.dispose();renderer.dispose();
  };
}
