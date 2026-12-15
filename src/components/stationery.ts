import { scenes } from '../data/gifts';
import * as T from 'three';
import gsap from 'gsap';

export type Fold = {seal:number; flap:number; lift:number; zoom:number};

export function stationery(canvas:HTMLCanvasElement, fold?:Fold, chapter=0) {
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!context)return;
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-1,1,1,-1,.01,20);
  camera.position.z=6;
  scene.add(new T.HemisphereLight(0xfffaf0,0xc3b4ad,1.65));
  const sun=new T.DirectionalLight(0xfff7eb,1.75);
  sun.position.set(-3,5,5);scene.add(sun);
  const group=new T.Group();
  scene.add(group);
  const textures:T.Texture[]=[];
  const art=document.createElement('canvas');
  art.width=1024;art.height=fold?610:1350;
  const ink=art.getContext('2d')!;
  const {gift, ribbon}=scenes[chapter];
  const shade=(factor:number)=>new T.Color(gift).multiplyScalar(factor);
  const accent=shade(.38).getStyle();
  ink.fillStyle=fold?'#fff6de':accent;
  ink.fillRect(0,0,1024,art.height);
  ink.strokeStyle=fold?gift:ribbon;ink.lineWidth=4;
  for(const margin of [25,36])ink.strokeRect(margin,margin,1024-2*margin,art.height-2*margin);
  ink.textAlign='center';
  ink.fillStyle=fold?accent:'#ffebbe';
  ink.font='italic 78px Georgia';
  ink.fillText(fold?'A little something':'Christmas wishes',512,fold?165:625);
  ink.font='46px Georgia';
  ink.fillText(fold?'just for you.':'0'+(chapter+1)+'  /  05',512,fold?245:730);
  const texture=new T.CanvasTexture(art);
  texture.colorSpace=T.SRGBColorSpace; textures.push(texture);
  const stock=new T.MeshStandardMaterial({map:texture,side:T.DoubleSide});
  const draw=()=>renderer.render(scene,camera);
  const resize=()=>{
    const ratio=Math.min(2,devicePixelRatio,1400/Math.max(canvas.clientHeight,1));
    renderer.setSize(Math.max(1,canvas.clientWidth*ratio),Math.max(1,canvas.clientHeight*ratio),false);
    draw();
  };
  const observer=new ResizeObserver(resize);
  const tl=gsap.timeline();
  let update:()=>void;
  if(fold){
    camera.left=-1.25;camera.right=1.25;camera.top=1.68;camera.bottom=-.82;camera.updateProjectionMatrix();
    const panel=(color:T.Color,points:number[],z:number)=>{
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide}));
      mesh.position.z=z;group.add(mesh);return mesh;
    };
    const back=new T.Mesh(new T.BoxGeometry(2,1.24,.03),new T.MeshStandardMaterial({color:shade(.28)}));
    group.add(back);
    const card=new T.Mesh(new T.PlaneGeometry(1.86,1.12),stock);
    group.add(card);
    panel(shade(.82),[-1,-.62,0,0,0,0,-1,.62,0],.06);
    panel(shade(.66),[1,-.62,0,1,.62,0,0,0,0],.06);
    panel(shade(.5),[-1,-.62,0,1,-.62,0,0,.085,.02],.07);
    const flap=panel(shade(1.15),[-1,0,0,0,-.82,0,1,0,0],.105);
    flap.position.y=.62;
    const seal=new T.Group();group.add(seal);seal.position.set(0,-.09,.15);
    const wax=new T.Mesh(new T.CylinderGeometry(.169,.16,.053,48),new T.MeshStandardMaterial({color:shade(.22),roughness:.34}));
    wax.rotation.x=Math.PI/2;seal.add(wax);
    const gold=new T.MeshStandardMaterial({color:ribbon,metalness:.28,roughness:.3});
    const rim=new T.Mesh(new T.TorusGeometry(.134,.008,8,48),gold);
    rim.position.z=.03;seal.add(rim);
    for(let i=0;i<4;i++){
      const ray=new T.Mesh(new T.BoxGeometry(.014,i%2?.136:.2,.012),gold);
      ray.rotation.z=i*Math.PI/4;ray.position.z=.034;seal.add(ray);
    }
    const enter={t:0};
    tl.to(enter,{t:1,duration:.85,ease:'power3.out'});
    update=()=>{
      group.rotation.set((1-enter.t)*.38,-.34*(1-enter.t)+.09*Math.sin(fold.flap*Math.PI),-.04*(1-fold.lift));
      seal.scale.setScalar(Math.max(.001,1-fold.seal));seal.rotation.z=fold.seal*1.5;
      flap.rotation.x=-Math.PI*fold.flap;
      flap.position.z=fold.flap>.5?-.025:.105;
      card.position.set(0,.84*fold.lift,.035+fold.zoom*.2);
      card.scale.setScalar(1+.075*fold.zoom);
      draw();
    };
    gsap.ticker.add(update);
  } else {
    const sheet=new T.PlaneGeometry(2,2,64,12);
    const page=new T.Mesh(sheet,stock);scene.add(page);
    const vertices=sheet.attributes.position;
    const initial=vertices.array.slice();
    const turn={progress:0};
    update=()=>{
      for(let i=0;i<vertices.count;i++){
        const x=initial[i*3]+1,y=initial[i*3+1];
        const angle=turn.progress*Math.PI + Math.sin(turn.progress*Math.PI)*(.38*x-.18*y);
        vertices.setXYZ(i,-1+x*Math.cos(angle),y,x*Math.sin(angle));
      }
      vertices.needsUpdate=true;sheet.computeVertexNormals();draw();
    };
    tl.to(turn,{progress:1,duration:1.05,ease:'power2.inOut',onUpdate:update,onComplete:()=>{canvas.hidden=true;observer.disconnect();release()}});
  }
  let disposed=false;
  function release(){
    if(disposed)return;
    disposed=true;
    gsap.ticker.remove(update);
    observer.disconnect();
    scene.traverse(obj=>{if(obj instanceof T.Mesh){obj.geometry.dispose();obj.material.dispose()}});
    textures.forEach(t=>t.dispose());renderer.dispose();
  }
  const lost=()=>{delete canvas.dataset.ready;tl.kill();release()};
  canvas.addEventListener('webglcontextlost',lost);
  observer.observe(canvas);resize();update();canvas.dataset.ready='true';
  return ()=>{canvas.removeEventListener('webglcontextlost',lost);delete canvas.dataset.ready;tl.kill();release()};
}
