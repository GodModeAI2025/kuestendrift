import * as T from 'three';
import {PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,guide,finish,stats,$,setText,axes,held,flash,impact,moment,view,sound,ambience,load,store,meter} from './engine.js';
import {photo,group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb,torus,tube,noiseMap} from './art.js';
import {person} from './people.js';
import {grainMap,sandstone} from './rock.js';
import {track,roadMap} from './street.js';
import {sedan} from './cars.js';
import erdeBild from './bilder/erde.webp';
import felsBild from './bilder/fels.webp';
const [earth,rock]=await Promise.all([photo(erdeBild),photo(felsBild)]);

const r=random(841),goal=640,atSea=-128;
function heading(d){
  return .34-.94*smooth(31,130,d)+1.38*smooth(145,223,d)-1.51*smooth(244,315,d)+1.37*smooth(333,397,d)-1.44*smooth(426,507,d)+1.16*smooth(526,614,d);
}
const level=d=>-d*.193+1.07*sin(d*.094)-.61*sin(d*.039);
const slope=d=>Math.atan((level(d+1)-level(d-1))*.5);
const road=track(763,heading,level);
let d,x,v,side,lean,crouch,slide,signNow,turn,points,near,roll,edge,fallAt,falls,slid,previous,fast,ignore;
let sun,water,skid,highest;
const root=group(),board=group(root),feet=group(root),wheels=[],cars=[];
const rider=person(feet,{shirt:0xfffdf1,pants:0x1b2330,helmet:0xf4c149,gloves:0x241d24,shoes:0x342c28,sleeve:false,skin:0xb76b46});
const dust=motes(scene,115,0xeeb670,.083,{opacity:.56});
const debris=Float32Array.from({length:5*185},()=>r());
function longboard(){
  const grain=mat(0xd38f4c),grip=mat(0x393336),urethane=mat(0xff4821),bolts=mat(0x86909b,{metalness:.61});
  for(const [m,y] of [[grain,.112],[grip,.126]]){
    const deck=loft(board,m,[[-.614,0,0,0,.052],[-.56,.079,.014,0,.033],[-.43,.123,.02,0,.009],[-.13,.14,.02],[.348,.129,.02],[.542,.1,.016,0,.026],[.598,0,0,0,.037]],14,0,y,0);
    deck.rotation.x=-PI/2;
  }
  for(const s of [-1,1]){
    rod(board,bolts,vec(-.149,.056,.388*s),vec(.149,.056,.388*s),.013);
    for(const z of [-1,1]){
      const wheel=disc(board,urethane,.055,.064,.125*z,.057,.388*s,12);
      wheel.rotation.z=PI/2;wheels.push(wheel);
    }
    const p=rider.pairs[s===1?1:0];
    const slider=disc(feet,mat(0xefe9d2),.084,.033,0,.043,0,11);
    p.slider=slider;
    const strap=torus(rider.head,mat(0x21242f),.117,.009,0,.064,0,14);strap.rotation.x=1.73+s*.38;
  }
  const badge=paint(160,160,(c,w,h)=>{
    c.fillStyle='#111f31';c.beginPath();c.arc(80,80,74,0,TAU);c.fill();
    c.fillStyle='#ffcb34';c.fillRect(10,65,141,29);c.fillStyle='#fff9e6';c.font='900 81px Helvetica';
    c.textAlign='center';c.fillText('06',80,112);
  },false);
  label(rider.torso,unlit(0xffffff,{map:badge,transparent:true}),.196,.196,0,.321,-.145).rotation.y=PI;
  torus(rider.head,mat(0xff7c28),.126,.013,0,.183,0,21).rotation.x=PI/2;
  shade(root,.89,2.4,0,.028,0,.73);
  feet.rotation.y=PI;
}
function coastalRoad(){
  const map=roadMap({double:true,color:'#514945',stripe:'#ffbc27',wet:false});
  const c=map.image.getContext('2d');
  for(let j=0;j<12;j++){
    const x=r(68,964),y=r(-78,1360),k=r(-189,188);
    for(let i=0;i<2;i++){
      const a=x+i*136;
      c.beginPath();c.moveTo(a,y);c.quadraticCurveTo(a+k,y+334,a+k*.74,y+537);
      c.strokeStyle='rgba(12,9,16,'+r(.21,.56)+')';c.lineWidth=r(6,15);c.stroke();
    }
  }
  const m=mat(0xbbc5d6,{map,bumpMap:map,bumpScale:.061,roughness:.65});
  road.strip(scene,-20,711,-4.32,4.32,m,0,16.3,.75);
  earth.repeat.set(9,148);rock.repeat.set(3,2);
  const mesa=mat(0xffe2b4,{map:earth,bumpMap:earth,bumpScale:1.2,roughness:.97});
  for(const s of [-1,1]){
    const dirt=grid(19,483,(u,v)=>{
      const x=4.26+u*u*45,d=v*738-18,rel=smooth(5.3,17,x);
      const h=s>0?-rel*(x*1.6+7*sin(d*.114)):rel*(.74*x+4+3*sin(d*.093)+r(-1.3,1.3));
      return road.point(d,x*s,-.041+h).toArray();
    },s<0);
    mesh(scene,dirt,mesa,0,0,0,false);
  }
  const steel=mat(0xb6c4d2,{metalness:.53,roughness:.34,side:T.DoubleSide}),dark=mat(0x533b33);
  for(const y of [.557,.726])road.strip(scene,-15,625,4.967,5.08,steel,y,2,1.1);
  const barrier=grid(4,440,(u,v,i)=>{
    const x=[5.062,4.94,5.035,4.94,5.062][i];
    return road.point(-15+640*v,x,.433+u*.36).toArray();
  });
  mesh(scene,barrier,steel);
  const poles=group();
  for(let i=-1;i<178;i++){
    road.place(box(poles,dark,.124,.827,.131),i*3.47,5.11,.397);
    if(i%3===0){
      road.place(box(poles,unlit(0xffe2b2),.111,.196,.112),i*3.47,4.905,.673);
      road.place(box(poles,unlit(0xf7712d),.117,.102,.116),i*3.47,4.901,.69);
    }
    road.place(box(poles,dark,.124,.066,.08),i*3.47,4.94,.566);
  }
  bake(poles);
  const grass=grid(1,3,(u,v)=>[.059*(u-.5)*(1-v)+v*v*.16,v*.812,v*v*.21]);
  instances(scene,grass,mat(0xffd76b,{side:T.DoubleSide}),42700,(o,i)=>{
    const d=r(-8,666),s=i%3===0?1:-1,x=r(4.29,6.69);
    o.position.copy(road.point(d,x*s,-.043));o.rotation.y=r(-3,3);
    o.scale.set(r(.71,1.38),r(.21,1.26),1);
    return new T.Color().setHSL(r(.089,.146),.58,r(.53,.87));
  },false);
  for(let j=0;j<5;j++){
    const geo=new T.IcosahedronGeometry(1,j%2+1);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      const n=1+.14*sin(x*5+j+y*4)+.107*sin(z*9+y*7)+.073*cos(x*11-z*5+j);
      p.setXYZ(i,x*n,y*(n+.12*y)+.19*x,z*n);
    }
    geo.computeVertexNormals();
    instances(scene,geo,mat(new T.Color(1.5,1.25,1.05),{map:rock,bumpMap:rock,bumpScale:2}),159,(o,i)=>{
    const d=r(-10,685),x=r(6.68,16),scale=r(1.04,5.62);
    o.position.copy(road.point(d,-x,-.33+smooth(5.3,17,x)*(.74*x+4+3*sin(d*.093))-.36*scale));o.rotation.set(r(-.3,.2),r(0,6.2),r(-.6,.6));
    o.scale.set(min((x-5.4)*.68,scale*1.2),scale*r(.59,1.12),min((x-5.44)*.84,scale*r(.76,2.1)));
    return new T.Color().setHSL(r(.052,.109),r(.12,.28),r(.6,.81));
  })}
  for(const [initial,x,speed,color] of [[141,-1.92,12.9,0x337481],[308,1.84,14.2,0xf8dcc0],[423,-1.9,13.8,0x773732],[628,1.89,12.4,0x486684],[805,-1.97,13.1,0xf6b222],[963,2.12,12.6,0x943333]]){
    const model=sedan(scene,color);
    cars.push({initial,x,speed,model});
  }
}
function sea(){
  const noise=noiseMap();noise.colorSpace=T.NoColorSpace;
  const m=new T.ShaderMaterial({uniforms:{t:{value:0},waves:{value:noise}},side:T.DoubleSide,
    vertexShader:`
      varying vec3 pos;
      void main(){
       pos=(modelMatrix*vec4(position,1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }
    `,
    fragmentShader:`
      varying vec3 pos;
      uniform sampler2D waves;
      uniform float t;
      void main(){
        vec3 dir=normalize(pos-cameraPosition);
        vec2 st=pos.xz*.012;
        float a=texture2D(waves,st+vec2(.0,.017*t)).r;
        float b=texture2D(waves,st*vec2(2.4,12.)+a*.14+vec2(.028*t,.081*t)).r;
        vec3 col=mix(vec3(.016,.175,.186),vec3(.11,.35,.47),a);
        float glint=pow(max(0.,dot(normalize(dir.xz),normalize(vec2(.64,-1.)))),27.);
        col=mix(col,vec3(.81,.376,.247),.53*glint+.23*b);
        col+=vec3(3.4,1.61,.62)*glint*smoothstep(.45,.83,b);
        col=mix(col,vec3(.57,.489,.518),smoothstep(.0,1.27,1.+dir.y)*.38);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});
  const water=mesh(scene,new T.PlaneGeometry(1820,1820),m,0,atSea,-330,false);water.rotation.x=-PI/2;
  for(let i=0;i<11;i++){
    const island=grid(19,12,(u,v)=>{
      const h=pow(max(0,1-v),.73)*(1+.201*cos(9*u*PI+i)*sin(v*3.1)+.09*sin(u*6*PI))*(.8+.2*sin(i+v*7));
      return [cos(u*TAU)*h,v,sin(u*TAU)*h];
    });
    const o=mesh(scene,island,mat(0x776b75,{side:T.DoubleSide}),r(155,388),atSea-9,r(-860,-201),false);
    o.scale.set(r(19,39),r(25,41),r(24,62));
  }
  for(let i=0;i<9;i++){
    const puff=clouds(scene,i*123-228,r(-12,46),-749,r(141,337),r(37,83),611+i,'#ad7770','#ffe2ad');
    puff.material.opacity=.56;
  }
  return m.uniforms.t;
}
function setup(){
  stats(['points','Punkte'],['speed','km/h'],['left','Zum Meer']);
  sun=world({top:'#594d98',horizon:'#ffc078',sun:[62,31,-96],ground:'#8d756c',ambient:'#cfdbff',light:'#ffdfa7',density:.00285,fog:'#e8ab9f',power:3.84,hemi:1.57,reflect:.48,shadow:30,map:1536,exposure:1.17,far:1590});
  longboard();coastalRoad();water=sea();
}

function reset(){
  d=side=lean=crouch=slide=turn=points=near=roll=falls=slid=ignore=0;
  x=.57;v=9.81;signNow=-1;edge=1;fallAt=0;
  highest=load('rekord');
  for(const a of cars){a.at=a.initial;a.passed=false}
}
function tumble(){
  if(roll||ignore>0)return;
  edge=x<0?-1:1;fallAt=x;roll=.001;falls++;v=8.12;slid=0;
  impact(.45,.034);sound(171,43,.36,.33,'sine');sound(1460,119,.77,.48);
}
function tick(dt,t){
  const input=axes(),bend=road.curve(d);
  const low=abs(input.y)>.25,sliding=held('Space','ShiftLeft');
  ignore=max(0,ignore-dt);
  if(roll>0){
    roll+=dt;d+=v*dt*.29;
    x=mix(fallAt,4.52*edge,smooth(0,.35,roll));
    slide=lean=side=0;
    if(roll>1.47){x=1.38*edge;roll=0;ignore=1.03}
  }else{
    if(slide<.15)signNow=abs(input.x)>.27?Math.sign(input.x):Math.sign(bend||-1);
    slide=damp(slide,sliding?1:0,9,dt);
    crouch=damp(crouch,low?1:0,6,dt);
    const target=mix(16.1+crouch*10.15,12.46,slide);
    v=clamp(v+dt*((target-v)*.68+(-slope(d)-.18)*9),6,27.5);
    side=damp(side,input.x*5.1-bend*v*v*.168,6.12,dt);
    lean=damp(lean,clamp(input.x*.61+bend*v*.91,-1,1),6.1,dt);
    x+=side*dt;d+=v*dt;
    if(abs(x)>4.22)tumble();
    if(sliding){
      slid+=v*dt;
      points+=dt*(27+min(slid*.74,65));
      if(slide<.16){sound(3180,891,.45,.28);impact(.067)}
    }else slid=0;
  }
  for(const a of cars){
    a.at-=a.speed*dt;
    const dist=a.at-d,gap=abs(a.x-x);
    if(roll||ignore>0)continue;
    if(abs(dist)<2.54&&gap<1.38)tumble();
    else if(dist<8.5&&dist>-1&&gap<3.51&&gap>1.38&&slide>.84&&abs(bend)>.006)moment('handschuh',.055);
    if(dist< -2.72&&!a.passed){
      a.passed=true;
      if(gap<3.37&&gap>1.38){
        points+=145;near++;flash('+145  ·  Knapp vorbei',.84);
        sound(483,927,.24,.14,'sine');
      }
    }
    if(dist<12&&dist>10.9&&state.frame%2===0)sound(497,118,.77,.35);
  }
  if(d>=goal){
    const value=floor(points);if(value>highest)store('rekord',value);
    finish(true,'Am Meer',value.toLocaleString('de-DE')+' Punkte   ·   '+near+' enge Begegnungen   ·   '+falls+' Stürze','Zeit   '+t.toFixed(1).replace('.',',')+' Sekunden   /   Rekord   '+max(value,highest));
  }
  ambience(641+v*40+slide*1732,.175+.013*v+slide*.18,71+v*5,.056);
}
function pose(t){
  const a=slide,c=max(crouch*.76,a);
  const u=-signNow;
  const hip=vec( .24*a*u,.99-.41*c,.026);
  const rot=.34+c*.579,tilt=.385*lean-.82*u*a,angle=-.43+u*a*.44;
  const q=new T.Euler(rot,angle,tilt,'YXZ');
  function joint(origin,end,reach,pole){
    const mid=origin.clone().lerp(end,.5),dir=end.clone().sub(origin),length=dir.length();
    dir.normalize();pole.addScaledVector(dir,-pole.dot(dir)).normalize();
    return mid.addScaledVector(pole,sqrt(max(.002,reach*reach-length*length*.25)));
  }
  rider.pose(hip,rot,tilt,angle,s=>{
    const foot=vec(.022*s,.212,.357*s),thigh=vec(.109*s,0,0).applyEuler(q).add(hip);
    const knee=joint(thigh,foot,.485,vec(.46*s-.53,0,.79));
    const shoulder=vec(s*.19,.447,0).applyEuler(q).add(hip);
    const high=vec(.705*s,.96+.16*sin(3*t+s),.02);
    const tucked=vec(.268*s,.745,-.18);
    const target=high.lerp(tucked,crouch);
    const low=s===u?vec(.961*s,.05,-.149):vec(.62*s,1.08,-.123);
    const wrist=target.lerp(low,a);
    const pad=rider.pairs[s===1?1:0].slider;
    pad.position.copy(wrist);pad.position.y-=.034;pad.rotation.x=.24*(1-a);
    const elbow=joint(shoulder,wrist,.357,vec(.74*s,.37,-.92));
    return [knee,foot,elbow,wrist,-.93+s*.22];
  },.48-u*a*.48);
}
function draw(dt,t){
  const fall=roll>0,spin=smooth(.12,1,roll),lowAt=sin(PI*smooth(0,1.47,roll));
  road.place(root,d,x,.005);root.rotateX(Math.atan(Math.tan(slope(d))/(1-road.curve(d)*x)));
  board.rotation.set(.004,.752*signNow*slide,-lean*.04);
  feet.rotation.y=PI+board.rotation.y;
  feet.position.set(0,0,0);
  feet.rotation.x=fall?spin*TAU:0;feet.rotation.z=fall?edge*sin(spin*PI)*.91:0;
  feet.position.y=fall?(.111+.67*lowAt)*smooth(0,.15,roll):0;
  board.visible=!fall;
  pose(t);
  for(const a of cars){
    a.model.visible=a.at>d-14&&a.at<d+155;
    if(a.model.visible){road.place(a.model,a.at,a.x,.032,PI);a.model.rotateX(-slope(a.at))}
  }
  sun.follow(root.position.x,root.position.y,root.position.z);
  const cover=state.phase==='intro'&&camera.aspect>1;
  const cameraX=x+lean*.47+(cover?2.32:.47);
  const at=road.point(d-(cover?3.5:3.74)-(camera.aspect<1?1.77:0),cameraX,1.25+v*.015+roll*.54);
  const aim=road.point(d+(cover?5.25:5.25+v*.139),x+side*.32-(cover?3.42:0),state.phase==='intro'&&!cover?-1.49:1.61);
  view(at,aim,54+v*.56+slide*2.82,dt,11.3,-lean*.051);
  water.value=t;
  const traffic=cars.find(a=>a.at>d&&a.at-d<(v+a.speed)*1.5);
  const bend=heading(d+v*1.46)-heading(d);
  if(fall)guide('Sturz · Aufstehen');
  else if(abs(x)>3.5)guide('Leitplanke',-Math.sign(x)*PI/2,true);
  else if(traffic)guide((traffic.x<0?'Auto links · ':'Auto rechts · ')+Math.ceil(traffic.at-d)+' m',null,abs(traffic.x-x)<1.38);
  else if(abs(bend)>.18)guide(bend>0?'Rechtskurve':'Linkskurve',Math.sign(bend)*.98);
  else guide('');
  dust.obj.visible=fall||slide>.79;
  const hand=rider.pairs[signNow<0?1:0].slider.getWorldPosition(vec());
  const contact=road.point(d,x,0);
  dust.update((p,i)=>{
    const a=5*i,l=wrap(t*2.72+debris[a],1);
    const point=road.point(d-l*3,x+(fall?0:signNow*.57)+l*(debris[a+1]-.5)*.8,.04+l*debris[a+2]*(fall?1.71:.26));
    p.setXYZ(i,point.x+(fall?0:hand.x-contact.x-signNow*.57),point.y,point.z+(fall?0:hand.z-contact.z));
  });
  setText('#points',floor(points).toLocaleString('de-DE'));setText('#left',max(0,Math.ceil(goal-d))+' m');setText('#speed',round(v*3.6));
}
import {race} from './rennen.js';
const duo=race({
  rule:'Das Duell gewinnt, wer auf dem Weg zum Meer die meisten Punkte sammelt.',
  read:()=>[floor(points),d,x,lean],show:v=>v[0]+' P. · '+floor(v[1])+' m',
  source:()=>root,size:1.91,
  locate(o,[p,at,lane,roll]){
    road.place(o,at,lane,.01);o.rotateX(Math.atan(Math.tan(slope(at))/(1-road.curve(at)*lane)));o.rotateZ(roll*.22);return at-d;
  }
});
run({duo,id:'kuestendrift',title:'Küsten\ndrift',over:'Sonnenpass    /    640 m',start:'Abstoßen',
 text:'Tief gehen, in die Kurven lehnen und im Rutschen eine Hand aufsetzen. Am Ende wartet das Meer.',
 aside:'Ein langer Slide bringt Punkte. Für knappe Begegnungen gibt es 145 extra.',
 controls:[['← →','Lehnen'],['Leertaste halten','Rutschen'],['↑ oder ↓','Tief gehen'],['Maus ziehen','Steuern und ducken']],
 phone:'Links lenken, nach unten ziehen zum Ducken. In Kurven „Slide“ halten.',
 actions:[['Space','Slide','␣']],mouseAxis:true,hintDuration:3.56,victory:'Unten angekommen',setup,reset,tick,draw});
