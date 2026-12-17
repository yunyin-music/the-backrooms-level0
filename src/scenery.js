// 程序化混凝土、泳池砖和铆接钢板。地图重建时复用同一套表面。
import * as THREE from 'three';
import { CELL, GRID } from './config.js';
import { mulberry32 } from './rng.js';

function surface(id, kind, variant = 0) {
  const wall = kind === 'wall';
  const floor = kind === 'floor';
  const rng = mulberry32(917 * id + variant + (floor ? 18 : wall ? 9 : 0));
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  function rect(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);
  }
  if (id === 2) {
    rect(0,0,512,512,'#607d81');
    const s = floor ? 16 : 32;
    for (let j = 0; j < 512; j += s) {
      for (let i = 0; i < 512; i += s) {
        const stripe = wall && (j === 320 || j === 384 || j === 32);
        const l = (stripe ? 33 : floor ? 52 : 81) + rng()*9;
        rect(i+1,j+1,s-1,s-1,'hsl(' + (185 + rng()*14) + ',' + (stripe || floor ? 48 : 17) + '%,' + l + '%)');
        rect(i+1,j+1,s-1,1,'#ffffff59');
        rect(i+1,j+s-1,s-1,1,'#18313c40');
      }
    }
    if (floor) {
      rect(239,0,34,512,'#17425dc0');
      for (let j = 0; j < 512; j += 16) rect(239,j,34,1,'#80a4b04f');
    }
  } else {
    const garage = id === 1;
    rect(0,0,512,512,garage ? (wall ? '#aaa9a2' : '#686c6b') : (wall ? '#5f534b' : '#434244'));
    // 多尺度污渍、渗水和板缝
    for (let k=0; k<450; k++) {
      const x=rng()*512, y=rng()*512, r=5+rng()*92;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0, rng()<0.5?'#140f0d16':'#b9baab13');
      g.addColorStop(1,'#20180900');
      rect(0,0,512,512,g);
    }
    const size = garage ? 256 : 128;
    for (let u=0; u<512; u+=size) {
      rect(u,0,3,512,'#13131480');
      rect(u+3,0,1,512,'#dad7d549');
      rect(0,u,512,3,'#13131474');
      rect(0,u+3,512,1,'#dad7d549');
      for(let v=0;v<512;v+=size){
        for (const a of [12,size-12]) for (const b of [12,size-12]) {
          ctx.fillStyle = '#221e1b9c';
          ctx.beginPath(); ctx.arc(u+a,v+b,3,0,Math.PI*2); ctx.fill();
          rect(u+a-2,v+b+3,4,1,'#ffffff55');
        }
      }
    }
    if (wall) {
      if (garage) {
        rect(0,306,512,206,'#272f33c4');
        rect(0,235,512,67,'#d99225f2');
        rect(0,218,512,7,'#e9ac42');
        if (variant === 1) {
          rect(144,90,224,219,'#24343d');
          ctx.font='bold 110px Arial'; ctx.fillStyle='#eee7ca'; ctx.fillText('B3',185,211);
          rect(185,243,145,6,'#e8b645');
          rect(185,262,73,6,'#e8b645');
        }
      } else {
        rect(0,290,512,13,'#af4216');
        rect(0,311,512,4,'#edc395');
        if (variant === 1) {
          rect(124,178,264,80,'#261c16');
          ctx.font='bold 46px monospace';ctx.fillStyle='#ecae56';ctx.fillText('HP / 03',156,234);
        }
      }
      for(let i=0;i<290;i++) rect(rng()*512,0,1+rng()*7,10+Math.pow(rng(),3)*428,'#2a1b0c11');
    } else if (floor) {
      if (garage) {
        for (const i of [31,469]) rect(i,0,12,512,'#f0d19bbf');
        rect(31,22,450,10,'#f0d19bbf');
        for (let i=0;i<54;i++) rect(74+rng()*35,0,1,512,'#201a1511');
      } else {
        for(let i=0;i<512;i+=16) for(let j=0;j<512;j+=16){
          ctx.save();ctx.translate(i+8,j+8);ctx.rotate(((i+j)%32?1:-1)*0.65);
          rect(-1,-6,4,13,'#131516ac');rect(3,-6,1,12,'#b7b5aa55');ctx.restore();
        }
      }
    }
  }
  const pixels=ctx.getImageData(0,0,512,512);
  for (let i=0;i<pixels.data.length;i+=4) {
    const v=(rng()-0.5)*(id===2?10:46);
    for (let a=0;a<3;a++) pixels.data[i+a]+=v;
  }
  ctx.putImageData(pixels,0,0);
  const map=new THREE.CanvasTexture(c);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  if (!wall) map.repeat.set(GRID,GRID);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  return new THREE.MeshStandardMaterial({map, bumpMap:map, bumpScale:id===2?0.15:0.32,
    roughness:id===2?0.3:0.82, metalness:id===3?0.32:0.04});
}

export function buildSurfaces(id) {
  const wall=surface(id,'wall');
  return {
    walls: [wall, id===2 ? wall : surface(id,'wall',1), wall],
    floor:surface(id,'floor'), ceiling:surface(id,'ceiling'),
    baseboard: new THREE.MeshStandardMaterial({color: id===2 ? 0x155275 : 0x242627}),
  };
}

// 半透明水面，波纹随视角拉伸。反射位置取自最近的实际灯管，停电时同步变暗。
function water(world) {
  const lamps = world.poolLights.map(() => new THREE.Vector4());
  const mat = new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{t:{value:0}, lamps:{value:lamps}},
    vertexShader:`
      varying vec3 wp;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      varying vec3 wp;
      uniform float t;
      uniform vec4 lamps[${lamps.length}];
      void main(){
        vec2 p=wp.xz;
        vec3 v=normalize(cameraPosition-wp);
        float a=sin(p.y*9.+p.x*3.+t*1.9+sin(p.x*6.-t));
        float b=sin(p.x*8.-p.y*5.-t*1.2+cos(p.y*3.+t));
        vec2 ripple=vec2(a+b,cos(p.x*5.+t+p.y*7.)+sin(p.y*18.-t*.8+a));
        vec3 n=normalize(vec3(ripple.x*.044,1.,ripple.y*.039));
        vec3 ray=reflect(-v,n);
        float light=0.;
        for(int i=0;i<${lamps.length};i++){
          vec3 l=lamps[i].xyz-wp;
          light+=lamps[i].w*pow(max(0.,dot(ray,normalize(l))),84.)/(1.+dot(l,l)*.035);
        }
        float glint=pow(1.-abs(sin(a+b)),6.);
        float edge=pow(1.-max(0.,v.y),3.);
        vec3 color=mix(vec3(.015,.23,.32),vec3(.06,.31,.37),edge)+glint*.08+vec3(.58,.94,1.)*light*1.7;
        float fog=exp(-.0026*dot(cameraPosition-wp,cameraPosition-wp));
        gl_FragColor=vec4(color,(.31+edge*.34+min(.4,light*.4))*fog);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(GRID*CELL,GRID*CELL),mat);
  plane.rotation.x=-Math.PI/2;
  plane.position.set(GRID*CELL/2,0.074,GRID*CELL/2);
  world.root.add(plane);
  world.extraMaterials.push(mat);
  return (time, effect) => {
    mat.uniforms.t.value=time;
    plane.position.y=0.074+effect*0.205+Math.sin(time*1.7)*0.008;
    world.poolLights.forEach((l,i)=>lamps[i].set(l.position.x,l.position.y,l.position.z,l.intensity/27));
  };
}

// 同一形状的构件共用一次绘制，无需为每一节管线创建一个网格。
export function buildScenery(world) {
  const {maze, root, level} = world;
  const boxes=[], pipes=[];
  const obj=new THREE.Object3D();
  function piece(list,x,y,z,w,h,d,color,rx=0,ry=0,rz=0) {
    obj.position.set(x,y,z);
    obj.rotation.set(rx,ry,rz);
    obj.scale.set(w,h,d);
    obj.updateMatrix();
    list.push([obj.matrix.clone(), color]);
  }
  const box=(...args)=>piece(boxes,...args);
  const pipe=(x,y,z,r,h,color,rx=0,rz=0)=>piece(pipes,x,y,z,r,h,r,color,rx,0,rz);
  const half=Math.PI/2;
  const steel=0x8a9393, dark=0x242a2d, yellow=0xf1aa25;
  if (level.id===1) {
    for (const p of maze.pillars) {
      box(p.x,1.12,p.z,.49,.52,.49,yellow);
      for(let k=0;k<3;k++) box(p.x,.55+k*.165,p.z,.50,.065,.50,dark);
    }
    for (let z of [5,13,21]) for(let i=1;i<24;i+=2) {
      const c=maze.cellCenter(i,z);
      box(c.x,.006,c.z+1.6,2.7,.01,.12,0xede4bb);
      box(c.x,2.83,c.z+1.6,.35,.34,6.4,0x686960);
    }
    // 弃置车辆只占用大厅中央的空车位，避开所有交互点。
    const free=new Set(maze.decorCells.map(([i,j])=>i+','+j));
    for(const room of maze.rooms) {
      for (const side of [-1,1]){
        const i=room.ci+side;
        if(!free.has(i+','+room.cj)) continue;
        const {x,z}=maze.cellCenter(i,room.cj);
        const paint=side>0?0x566464:0x733e34;
        box(x,.61,z,1.76,.55,3.89,paint);
        box(x,1.07,z-.12,1.49,.54,2.15,0x152129);
        box(x,1.37,z-.12,1.54,.1,2.22,paint);
        for(const sx of [-1,1]){
          for(const sz of [-1,1]){
            pipe(x+.815*sx,.339,z+sz*1.26,.33,.23,0x19191a,0,half);
            pipe(x+.938*sx,.339,z+sz*1.26,.19,.02,steel,0,half);
            box(x+.74*sx,1.1,z+sz*1.05-.12,.065,.52,.085,paint);
            box(x+.59*sx,.70,z+sz*1.953,.39,.135,.04,sz<0?0xc7402a:0xd2c9af);
          }
          box(x+.75*sx,1.09,z,.05,.52,.095,paint);
          box(x,.42,z+sx*1.97,1.76,.12,.1,dark);
          box(x,.63,z+sx*1.965,.48,.13,.035,0xcdc7ab);
        }
        world.boxColliders.push({minX:x-.95,maxX:x+.95,minZ:z-2.02,maxZ:z+2.02});
      }
    }
  } else if (level.id===2) {
    // 拱形池廊与柱间浮标
    for(const room of maze.rooms){
      const {x,z}=maze.cellCenter(room.ci,room.cj);
      for(const side of [-1,1]){
        const pz=z+side*CELL;
        for (let k=0;k<20;k++){
          const a=(k+.5)*Math.PI/20;
          const rx=3.15*Math.cos(a), ry=1.48*Math.sin(a);
          const roll=Math.atan2(1.48*Math.cos(a),-3.15*Math.sin(a));
          box(x+rx,1.37+ry,pz,Math.hypot(3.15*Math.sin(a),1.48*Math.cos(a))*.17,.19,.46,k%2?0xbdd9d5:0xe7eee4,0,0,roll);
        }
        for(let i=0;i<38;i++) pipe(x-3.05+i*.165,.149,pz,.069,.16,i%8<4?0xc84228:0xeeece0,0,half);
        for(const sx of [-1,1]) box(x+sx*CELL,1.38,pz,.54,.22,.54,0x247590);
      }
    }
  } else {
    for(let j=1;j<GRID-1;j++) for(let i=1;i<GRID-1;i++) {
      if(!maze.isOpen(i,j)) continue;
      const {x,z}=maze.cellCenter(i,j);
      const horizontal=maze.isOpen(i-1,j)||maze.isOpen(i+1,j);
      const vertical=maze.isOpen(i,j-1)||maze.isOpen(i,j+1);
      // 两组管子错层交叉，避开灯槽。支架在玩家头顶以上。
      for(const s of [-1,1]){
        if(vertical){
          pipe(x+s*.96,2.76,z,.145,CELL,s>0?0x8d3d22:steel,half);
          pipe(x+s*.96,2.76,z+1.12,.187,.1,dark,half);
        }
        if(horizontal){
          pipe(x,2.44,z+s*1.04,.123,CELL,s>0?0x916438:0x436579,0,half);
          pipe(x-.95,2.44,z+s*1.04,.163,.14,steel,0,half);
        }
      }
      if(vertical && j%2===1) box(x,2.56,z+1.12,2.44,.055,.08,dark);
    }
    for(const p of maze.pillars) {
      pipe(p.x,1.46,p.z,.36,2.92,0x603e2c);
      for(const y of [.18,1.9,2.1,2.72]) pipe(p.x,y,p.z,.42,.095,steel);
    }
  }
  function batch(list,geometry){
    const mat=new THREE.MeshStandardMaterial({roughness:.59,metalness:.21});
    world.extraMaterials.push(mat);
    const mesh=new THREE.InstancedMesh(geometry,mat,list.length);
    const col=new THREE.Color();
    list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,col.setHex(c))});
    mesh.receiveShadow=true;
    root.add(mesh);
  }
  batch(boxes,new THREE.BoxGeometry());
  batch(pipes,new THREE.CylinderGeometry(1,1,1,12));
  return level.id===2 ? water(world) : null;
}
