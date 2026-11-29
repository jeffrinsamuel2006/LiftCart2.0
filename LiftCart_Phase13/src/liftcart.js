import * as THREE from 'three';
import { createPeople } from './people.js';

const mat=(color,metalness=.2,roughness=.55)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
function box(parent,name,x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function cyl(parent,name,x,y,z,r,h,m,rot=0){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),m);o.name=name;o.position.set(x,y,z);o.rotation.z=rot;o.castShadow=true;parent.add(o);return o;}
function rail(parent,a,b,r,m,name){const d=new THREE.Vector3().subVectors(b,a),o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),10),m);o.name=name;o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(o);return o;}
function makeMiniCarrier(parent){
 const g=new THREE.Group();g.name='Balcony mini goods carrier';parent.add(g);
 const frame=mat('#536c78',.65,.35), dark=mat('#25343c',.25,.5), amber=mat('#e2b65d',.4,.4);
 box(g,'Mini carrier deck',0,.13,0,.9,.12,.82,frame);
 for(const x of [-.39,.39]){box(g,'Carrier side lip',x,.29,0,.055,.25,.78,frame);cyl(g,'Carrier guide wheel',x,.12,-.29,.105,.09,dark,Math.PI/2);cyl(g,'Carrier guide wheel',x,.12,.29,.105,.09,dark,Math.PI/2);}
 for(const z of [-.36,.36])box(g,'Load stop',0,.27,z,.78,.18,.055,amber);
 const cylinder=new THREE.Group();cylinder.name='Dummy cylinder load';g.add(cylinder);
 cyl(cylinder,'Dummy cylinder body',0,.68,0,.22,.9,mat('#c4cec8',.2,.45));
 cyl(cylinder,'Cylinder shoulder',0,1.16,0,.15,.16,mat('#c4cec8'));
 cyl(cylinder,'Cylinder valve',0,1.28,0,.055,.09,dark);
 const groceries=new THREE.Group();groceries.name='Grocery basket load';g.add(groceries);
 box(groceries,'Basket base',0,.47,0,.7,.12,.62,mat('#b78348'));
 for(const x of [-.35,.35])box(groceries,'Basket wall',x,.69,0,.06,.38,.62,mat('#c79759'));
 for(const z of [-.28,.28])box(groceries,'Basket wall',0,.69,z,.7,.38,.06,mat('#c79759'));
 box(groceries,'Grocery parcel',-.13,.79,-.08,.28,.22,.25,mat('#d6c39d'));
 const produce=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),mat('#7da36d'));produce.position.set(.16,.79,.1);groceries.add(produce);
 groceries.visible=false;
 return {group:g,cylinder,groceries};
}
export function createLiftCart(building){
 const assembly=new THREE.Group();assembly.name='Balcony-mounted mini goods conveyor';
 const mastX=building.shaftLocal.x,mastZ=building.shaftLocal.z,height=12.45,floorH=3.15;
 assembly.position.set(mastX,0,mastZ);building.group.add(assembly);
 const steel=mat('#526b78',.72,.32),bright=mat('#a8b8bd',.7,.28),dark=mat('#263840',.4,.5),belt=mat('#263b43',.2,.75),amber=mat('#e3b75d',.35,.4);
 // Narrow vertical guide fixed just outside the balcony edge (not a passenger shaft).
 for(const x of [-.22,.22]){
  box(assembly,'Slim vertical guide rail',x,height/2,0,.075,height,.12,steel);
  box(assembly,'Guide belt',x,height/2,.075,.035,height-.25,.045,belt);
  for(let y=.25;y<height;y+=.42)box(assembly,'Guide cleat',x,y,.11,.08,.075,.045,amber);
 }
 // Each floor has a short horizontal transfer rail that visibly reaches its balcony.
 for(let f=1;f<=3;f++){
  const y=f*floorH;
  for(const z of [-.2,.2])box(assembly,`Balcony transfer rail F${f}`,0,y+.05,z,1.95,.07,.07,bright).position.x=.92;
  box(assembly,`Balcony docking plate F${f}`,1.82,y+.02,0,.5,.09,.72,steel);
  box(assembly,`Balcony safety stop F${f}`,2.03,y+.23,0,.07,.42,.72,amber);
  // Brackets tie the slim guide to the building structure at each balcony level.
  box(assembly,`Wall mounting bracket F${f}`,-.38,y-.05,0,.35,.12,.35,dark);
 }
 // Ground-level loading/return dock.
 box(assembly,'Ground loading dock',0,.06,0,1.2,.12,.9,steel);
 box(assembly,'Loading dock stop',0,.25,.43,1.05,.32,.07,amber);
 box(assembly,'Compact drive motor',-.48,.42,-.2,.38,.42,.38,dark);
 // Lift carriage is only a small goods tray; no person-sized platform or cabin.
 const platform=new THREE.Group();platform.name='Mini carrier lift carriage';assembly.add(platform);
 box(platform,'Carrier platform',0,.12,0,1.05,.1,.92,bright);
 for(const x of [-.48,.48])box(platform,'Carrier guide shoe',x,.18,0,.08,.2,.72,amber);
 for(const z of [-.42,.42])box(platform,'Carrier end lip',0,.23,z,.95,.18,.06,steel);
 const load=makeMiniCarrier(platform);load.group.position.set(0,.25,0);
 const labels=[];
 function label(txt,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#102638';ctx.fillRect(0,0,512,96);ctx.fillStyle='#8cf0c8';ctx.font='bold 34px Arial';ctx.fillText(txt,16,62);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));s.position.set(x,y,z);s.scale.set(2.6,.5,1);assembly.add(s);s.visible=false;labels.push(s);}
 label('BALCONY GOODS GUIDE',-.9,6.4,.25);label('MINI LOAD CARRIER',1.15,2.2,.25);label('BALCONY TRANSFER RAIL',1.7,9.8,.25);
 const people=createPeople(building);let current=0,target=0,moving=false,start=0,from=0,duration=3.8;
 function setFloor(f){target=Math.max(0,Math.min(3,Number(f)||0));from=current;start=performance.now();moving=Math.abs(target-current)>.001;if(!moving)platform.position.y=target*floorH;}
 function update(now){if(moving){const t=Math.min(1,(now-start)/(duration*1000));const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;current=from+(target-from)*e;platform.position.y=current*floorH;if(t>=1){current=target;moving=false;}}return {floor:Math.round(current),floorExact:current,moving,targetFloor:target};}
 return {group:assembly,platform,trolley:load.group,cylinderHolder:load.cylinder,grocery:load.groceries,people,labels,
  setLoad(type){load.cylinder.visible=type==='cylinder';load.groceries.visible=type==='groceries';},
  showDeliveredCylinder(floor){(building.deliveredCylinder||[]).forEach((p,i)=>{if(i===Number(floor))p.visible=true;});},
  getDeliveredCylinder(floor){return (building.deliveredCylinder||[])[Number(floor)]||null;},setEngineering(show){labels.forEach(o=>o.visible=show);},
  detachTrolley(){building.group.attach(load.group);},dockTrolley(){platform.attach(load.group);load.group.position.set(0,.25,0);},
  buildingGroup:building.group,shaftLocal:{x:mastX,z:mastZ},setFloor,update,getFloor:()=>Math.round(current),getExactFloor:()=>current,isMoving:()=>moving};
}
