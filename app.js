/* GEOTEA LAB — MAP STUDIO · 시험지용 지도 제작기 */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const $ = id => document.getElementById(id);
  const GEO_URLS = [
    'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_50m_admin_0_countries.geojson',
    'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson'
  ];
  const REGION = {
    asia: {label:'아시아',rect:[24,-12,180,82]},
    europe:{label:'유럽',rect:[-13,32,48,73]},
    africa:{label:'아프리카',rect:[-22,-37,54,38]},
    northAmerica:{label:'북아메리카',rect:[-169,6,-50,84]},
    southAmerica:{label:'남아메리카',rect:[-83,-57,-33,14]},
    oceania:{label:'오세아니아',rect:[94,-50,180,11]},
    world:{label:'세계',rect:[-180,-90,180,90]}
  };
  const CENTERS={asia:[101,38],europe:[17,49],africa:[18,1],northAmerica:[-103,43],southAmerica:[-61,-17],oceania:[153,-21]};
  // Standard parallels keep regional maps comfortably proportioned and free of bent graticules.
  const STANDARD_PARALLELS={asia:35,europe:48,africa:0,northAmerica:37,southAmerica:-15,oceania:-22};
  const RAD=Math.PI/180, PROJECTION_SCALE=710;
  const palette = ['#d98e97','#89add9','#dfc16f','#9bc57f','#bca0cf','#dfa276','#86bfb8','#d4a3b5','#a8b5df','#d8c170'];
  // Reference-style Western Sahara depiction: territorial outline instead of de-facto control split.
  const WESTERN_SAHARA_REFERENCE={"MAR":{"type":"Polygon","coordinates":[[[-1.793,34.5279],[-1.7335,33.9197],[-1.388,32.864],[-1.1246,32.6515],[-1.3079,32.2629],[-2.6166,32.0943],[-3.069,31.7245],[-3.6475,31.6373],[-3.6904,30.897],[-4.8596,30.5012],[-5.2421,30.0004],[-6.0606,29.7317],[-7.0592,29.5792],[-8.6741,28.8413],[-8.665640172166427,27.662],[-13.111258630564958,27.662],[-13.1216,27.6541],[-12.6188,28.0382],[-11.6889,28.1486],[-10.901,28.8321],[-10.3996,29.0986],[-9.5648,29.9336],[-9.8147,31.1777],[-9.4348,32.0381],[-9.3007,32.5647],[-8.6575,33.2402],[-7.6542,33.6971],[-6.9125,34.1105],[-6.2443,35.1459],[-5.93,35.76],[-5.1939,35.7552],[-4.591,35.3307],[-3.6401,35.3999],[-2.6043,35.1791],[-2.1699,35.1684],[-1.793,34.5279]]]},"ESH":{"type":"Polygon","coordinates":[[[-8.6844,27.3957],[-8.6873,25.8811],[-11.9694,25.9334],[-11.9372,23.3746],[-12.8742,23.2848],[-13.1188,22.7712],[-12.9291,21.3271],[-16.8452,21.3333],[-17.0634,20.9998],[-17.0204,21.4223],[-16.9732,21.8857],[-16.5891,22.1582],[-16.2619,22.6793],[-16.3264,23.0178],[-15.9826,23.7234],[-15.426,24.3591],[-15.0893,24.5203],[-14.8246,25.1035],[-14.8009,25.6363],[-14.4399,26.2544],[-13.7738,26.6189],[-13.1399,27.6401],[-13.1216,27.6541],[-13.111258630564958,27.662],[-8.665640172166427,27.662],[-8.6656,27.6564],[-8.6651,27.5895],[-8.6844,27.3957]]]},"marSolid":[[[-13.11126,27.662],[-13.1216,27.6541],[-12.6188,28.0382],[-11.6889,28.1486],[-10.901,28.8321],[-10.3996,29.0986],[-9.5648,29.9336],[-9.8147,31.1777],[-9.4348,32.0381],[-9.3007,32.5647],[-8.6575,33.2402],[-7.6542,33.6971],[-6.9125,34.1105],[-6.2443,35.1459],[-5.93,35.76],[-5.1939,35.7552],[-4.591,35.3307],[-3.6401,35.3999],[-2.6043,35.1791],[-2.1699,35.1684],[-1.793,34.5279],[-1.793,34.5279],[-1.7335,33.9197],[-1.388,32.864],[-1.1246,32.6515],[-1.3079,32.2629],[-2.6166,32.0943],[-3.069,31.7245],[-3.6475,31.6373],[-3.6904,30.897],[-4.8596,30.5012],[-5.2421,30.0004],[-6.0606,29.7317],[-7.0592,29.5792],[-8.6741,28.8413],[-8.66564,27.662]]],"westCoast":[[[-17.0634,20.9998],[-17.0204,21.4223],[-16.9732,21.8857],[-16.5891,22.1582],[-16.2619,22.6793],[-16.3264,23.0178],[-15.9826,23.7234],[-15.426,24.3591],[-15.0893,24.5203],[-14.8246,25.1035],[-14.8009,25.6363],[-14.4399,26.2544],[-13.7738,26.6189],[-13.1399,27.6401],[-13.1216,27.6541],[-13.111258630564958,27.662]]],"westDisputed":[[[-13.111258630564958,27.662],[-8.665640172166427,27.662],[-8.6656,27.6564],[-8.6651,27.5895],[-8.6844,27.3957],[-8.6844,27.3957],[-8.6873,25.8811],[-11.9694,25.9334],[-11.9372,23.3746],[-12.8742,23.2848],[-13.1188,22.7712],[-12.9291,21.3271],[-16.8452,21.3333],[-17.0634,20.9998]]]};
  const koMarks = ['가','나','다','라','마','바','사','아','자','차'];
  const specialNames = {ARE:'아랍에미리트',KOR:'대한민국',PRK:'북한',TWN:'대만',RUS:'러시아',USA:'미국',GBR:'영국',CZE:'체코',TUR:'튀르키예',VNM:'베트남',COD:'콩고민주공화국',COG:'콩고 공화국',CIV:'코트디부아르',XKX:'코소보',CYN:'북키프로스',SOL:'소말릴란드',FRA:'프랑스',NOR:'노르웨이',PSE:'팔레스타인',ESH:'서사하라',GUF:'프랑스령 기아나',SSD:'남수단'};
  const state = {features:[],selected:[],mode:'continent',continents:['asia'],labels:'ko',palette:'pastel',background:true,borders:true,onlySelected:false,printMode:true,showScale:false,showSaharaDispute:true,labelSize:135,ratio:'16:10',view:{x:0,y:0,w:3600,h:2250},offsets:{},featureById:new Map(),nodes:new Map(),source:'fallback',projectionCenter:[101,38],projectionType:'eqc',russia:{asia:false,europe:false}};
  const displayRegion = (() => {try{return new Intl.DisplayNames(['ko'],{type:'region'});}catch(e){return null;}})();
  const formatMark = i => state.labels==='none'?'':state.labels==='ko'?`(${koMarks[i]})`:String.fromCharCode(65+i);
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const countryName = f => specialNames[f.id] || (f.code && /^[A-Z]{2}$/.test(f.code) && displayRegion ? displayRegion.of(f.code) : null) || f.name || f.id;
  const flag = code => /^[A-Z]{2}$/.test(code||'') && code!=='XK' ? String.fromCodePoint(...[...code].map(c=>127397+c.charCodeAt(0))) : '◈';
  const labelById = id => {const f=state.featureById.get(id);return f?countryName(f):id;};
  function notice(text){const el=$('toast');el.textContent=text;el.classList.add('show');clearTimeout(notice.timer);notice.timer=setTimeout(()=>el.classList.remove('show'),2700);}

  /* v1.2: world maps use the familiar straight-line Miller cylindrical projection.
     Regional maps use an equirectangular projection with a regional standard parallel.
     Unlike azimuthal projections, neither curves coastlines as a function of longitude. */
  const normalLon = lon => ((lon+180)%360+360)%360-180;
  function project(coord){
    const lon=Number(coord[0]),lat=Math.max(-90,Math.min(90,Number(coord[1])));
    if(state.projectionType==='miller'){
      const phi=lat*RAD;
      const y=1.25*Math.log(Math.tan(Math.PI/4+0.4*phi));
      return [PROJECTION_SCALE*lon*RAD,-PROJECTION_SCALE*y];
    }
    const [centralLon,centralLat]=state.projectionCenter;
    const phi0=(state.mode==='continent'?(activeContinents().reduce((s,k)=>s+(STANDARD_PARALLELS[k]??STANDARD_PARALLELS.asia),0)/activeContinents().length):Math.max(-60,Math.min(60,centralLat)))*RAD;
    return [PROJECTION_SCALE*normalLon(lon-centralLon)*RAD*Math.cos(phi0),
      -PROJECTION_SCALE*(lat-centralLat)*RAD];
  }
  const point = project;
  function unwrapRing(ring){
    if(!ring.length)return [];
    const unwrapped=[[Number(ring[0][0]),Number(ring[0][1])]];
    for(let i=1;i<ring.length;i++){
      let lon=Number(ring[i][0]);const prev=unwrapped[unwrapped.length-1][0];
      lon+=360*Math.round((prev-lon)/360);
      unwrapped.push([lon,Number(ring[i][1])]);
    }
    // Ensure explicit closure, because some data files omit the repeated final vertex.
    if(Math.abs(unwrapped[0][0]-unwrapped.at(-1)[0])>1e-7||Math.abs(unwrapped[0][1]-unwrapped.at(-1)[1])>1e-7)
      unwrapped.push([...unwrapped[0]]);
    return unwrapped;
  }
  function clipVertical(poly,edge,keepGreater){
    const out=[];if(!poly.length)return out;
    let prev=poly.at(-1),prevInside=keepGreater?prev[0]>=edge:prev[0]<=edge;
    for(const cur of poly){
      const inside=keepGreater?cur[0]>=edge:cur[0]<=edge;
      if(inside!==prevInside){
        const t=(edge-prev[0])/(cur[0]-prev[0]);out.push([edge,prev[1]+t*(cur[1]-prev[1])]);
      }
      if(inside)out.push(cur);
      prev=cur;prevInside=inside;
    }
    return out;
  }
  function splitAtDateLine(ring){
    const unwrapped=unwrapRing(ring);
    if(unwrapped.length<4)return [];
    const min=Math.min(...unwrapped.map(c=>c[0])),max=Math.max(...unwrapped.map(c=>c[0]));
    if(min>=-180&&max<=180)return [unwrapped];
    const rings=[];
    const lo=Math.max(-2,Math.ceil((-180-max)/360));
    const hi=Math.min(2,Math.floor((180-min)/360));
    for(let shift=lo;shift<=hi;shift++){
      const coords=unwrapped.map(c=>[c[0]+shift*360,c[1]]);
      const clipped=clipVertical(clipVertical(coords,-180,true),180,false);
      if(clipped.length>=3)rings.push(clipped);
    }
    return rings;
  }
  function ringPath(ring){
    let d='',last=null;
    // Resample long geographic edges to retain projected curvature (especially higher latitudes).
    for(let i=0;i<ring.length;i++){
      const c=ring[i],prev=ring[(i+ring.length-1)%ring.length];
      const steps=i===0?1:Math.max(1,Math.min(24,Math.ceil(Math.max(Math.abs(c[0]-prev[0]),Math.abs(c[1]-prev[1]))/2.5)));
      for(let j=i===0?1:1;j<=steps;j++){
        const p=i===0?c:[prev[0]+(c[0]-prev[0])*j/steps,prev[1]+(c[1]-prev[1])*j/steps];
        const xy=project(p);
        if(!xy.every(Number.isFinite))continue;
        const xystr=`${xy[0].toFixed(2)} ${xy[1].toFixed(2)}`;
        if(!last)d+='M'+xystr;else d+='L'+xystr;
        last=xy;
      }
    }
    return d?d+'Z':'';
  }
  function pathGeometry(geometry){
    if(!geometry)return '';
    const polys=geometry.type==='MultiPolygon'?geometry.coordinates:geometry.type==='Polygon'?[geometry.coordinates]:[];
    let d='';for(const rings of polys)for(const ring of rings)
      if(ring && ring.length>=3)for(const part of splitAtDateLine(ring))d+=ringPath(part);
    return d;
  }
  function flattenCoords(geom){
    const polys=geom.type==='MultiPolygon'?geom.coordinates:geom.type==='Polygon'?[geom.coordinates]:[];
    return polys;
  }
  function boundsOfFeature(f){
    const polys=flattenCoords(f.geometry);
    let lo=Infinity,la=Infinity,hi=-Infinity,ha=-Infinity;
    for(const rings of polys)for(const ring of rings)for(const [x,y] of ring){
      if(x<lo)lo=x;if(x>hi)hi=x;if(y<la)la=y;if(y>ha)ha=y;
    }
    return Number.isFinite(lo)?[lo,la,hi,ha]:null;
  }
  function anchor(f){
    if(Array.isArray(f.label)&&f.label.length===2&&f.label.every(Number.isFinite))return point(f.label);
    const b=boundsOfFeature(f);return b?point([(b[0]+b[2])/2,(b[1]+b[3])/2]):[1800,900];
  }
  function normalizeRemote(geo){
    if(!geo || !Array.isArray(geo.features))throw new Error('GeoJSON 구조 오류');
    const results=[];
    const seen=new Map();
    for(const feat of geo.features){
      const p=feat.properties||{};
      let id=p.ADM0_A3 || p.ISO_A3_EH || p.SOV_A3 || p.ISO_A3 || '';
      if(!id || id==='-99')id=p.ISO_A3_EH || p.BRK_A3 || '';
      if(id==='-99'||!id)continue;
      if(seen.has(id)){
        const previous=seen.get(id);
        const toPolys=g=>g.type==='MultiPolygon'?g.coordinates:g.type==='Polygon'?[g.coordinates]:[];
        previous.geometry={type:'MultiPolygon',coordinates:[...toPolys(previous.geometry),...toPolys(feat.geometry)]};
        continue;
      }
      let code=p.ISO_A2_EH || p.ISO_A2 || '';
      if(code==='-99')code='';
      let label=Number.isFinite(+p.LABEL_X)&&Number.isFinite(+p.LABEL_Y)&&p.LABEL_X!==null&&p.LABEL_Y!==null?[+p.LABEL_X,+p.LABEL_Y]:null;
      const old=state.featureById.get(id);
      // Inherited 110m anchor avoids unexpected jumps while data fidelity upgrades.
      if(old && old.label)label=old.label;
      const geometry=feat.geometry;
      if(!geometry)continue;
      const item={id,code:code||old?.code||'',name:p.ADMIN||p.NAME||id,continent:p.CONTINENT||old?.continent||'',label,geometry};
      results.push(item);seen.set(id,item);
    }
    if(results.length<180)throw new Error('국가 수 부족');
    // Preserve compatibility with the initial offline dataset, especially territories.
    const newIds = new Set(results.map(f=>f.id));
    for(const f of state.features){if(!newIds.has(f.id))results.push(f);}
    return results;
  }
  function setFeatures(features,source){
    // Replace the MAR/ESH de-facto control partition with textbook-style territorial polygons.
    // Applied consistently to both offline (110m) and downloaded (50m) country sets.
    state.features=features.filter(f=>f?.geometry && f.id).map(f=>
      WESTERN_SAHARA_REFERENCE[f.id]?{...f,geometry:WESTERN_SAHARA_REFERENCE[f.id]}:f);
    state.source=source;
    state.featureById=new Map(state.features.map(f=>[f.id,f]));
    disputedSharedCache.clear();
    updateProjection();
    drawCountries();drawSelection();
    $('mapDataStatus').textContent=source==='50m'?'정밀 국경 데이터 · 1:50m':'간략 지도 · 1:110m (정밀 데이터 확인 중)';
  }
  function activeContinents(){return Array.isArray(state.continents)&&state.continents.length?state.continents:['asia'];}
  function continentRect(key){
    if(key==='asia')return state.russia.asia?[24,-12,180,82]:[24,-12,156,62];
    if(key==='europe')return state.russia.europe?[-13,32,67,73]:[-13,32,48,73];
    return REGION[key]?.rect||REGION.asia.rect;
  }
  function unionRects(keys){
    const rects=(keys||[]).map(continentRect).filter(Boolean);
    if(!rects.length)return REGION.asia.rect;
    return [Math.min(...rects.map(r=>r[0])),Math.min(...rects.map(r=>r[1])),Math.max(...rects.map(r=>r[2])),Math.max(...rects.map(r=>r[3]))];
  }
  function continentCenter(){
    const keys=activeContinents();
    if(!keys.length)return [...CENTERS.asia];
    let x=0,y=0;
    for(const k of keys){const c=CENTERS[k]||CENTERS.asia;x+=c[0];y+=c[1];}
    return [x/keys.length,y/keys.length];
  }
  function isInActiveContinents(f){return activeContinents().some(key=>inContinent(f,key));}
  function inContinent(f,key){
    const continent=f.continent;
    const id=f.id;
    switch(key){
      case 'asia':return (id==='RUS'?state.russia.asia:continent==='Asia')||['TUR','CYN'].includes(id);
      case 'europe':return (id==='RUS'?state.russia.europe:continent==='Europe')||['TUR','CYN'].includes(id);
      case 'africa':return continent==='Africa';
      case 'northAmerica':return continent==='North America'||['GRL','BMU'].includes(id);
      case 'southAmerica':return continent==='South America'||['GUF'].includes(id);
      case 'oceania':return continent==='Oceania'||id==='IDN';
      default:return true;
    }
  }
  function visibleFeatures(){
    let base=state.mode==='continent'?state.features.filter(f=>isInActiveContinents(f)):state.features;
    if(state.mode==='focus'){
      // Avoid projecting nearly-antipodal regions behind the currently edited area.
      const [a,b]=state.projectionCenter.map(v=>v*RAD);
      base=base.filter(f=>{
        if(state.selected.includes(f.id))return true;
        const c=f.label||[(boundsOfFeature(f)?.[0]+boundsOfFeature(f)?.[2])/2,(boundsOfFeature(f)?.[1]+boundsOfFeature(f)?.[3])/2];
        const x=Math.sin(b)*Math.sin(c[1]*RAD)+Math.cos(b)*Math.cos(c[1]*RAD)*Math.cos(normalLon(c[0]-state.projectionCenter[0])*RAD);
        return x>-0.2;
      });
    }
    return state.onlySelected?base.filter(f=>state.selected.includes(f.id)):base;
  }
  function updateProjection(){
    state.projectionType=state.mode==='world'?'miller':'eqc';
    state.projectionCenter=state.mode==='continent'?continentCenter():state.mode==='focus'?focusCenter():[0,0];
    for(const f of state.features){f._path=pathGeometry(f.geometry);f._anchor=project(f.label||midPoint(f));f._leaderOrigin=null;}
  }
  function midPoint(f){const b=boundsOfFeature(f);return b?[(b[0]+b[2])/2,(b[1]+b[3])/2]:[0,0];}
  function focusCenter(){
    const selected=state.selected.map(id=>state.featureById.get(id)).filter(Boolean);
    if(!selected.length)return continentCenter();
    let x=0,y=0,z=0;
    for(const f of selected){const [lon,lat]=f.label||midPoint(f);const la=lat*RAD,lo=lon*RAD;
      x+=Math.cos(la)*Math.cos(lo);y+=Math.cos(la)*Math.sin(lo);z+=Math.sin(la);}
    return [Math.atan2(y,x)/RAD,Math.atan2(z,Math.hypot(x,y))/RAD];
  }

  function strokeScale(){const px=$('mapframe').getBoundingClientRect().width||900;return state.view.w/px;}
  function isVisibleAtCenter(f){const [x,y]=f._anchor||project(f.label||midPoint(f));const v=state.view;return x>=v.x&&x<=v.x+v.w&&y>=v.y&&y<=v.y+v.h;}
  function openLinePath(points){
    // Geographic line with resampling; do not close (unlike country ring paths).
    let out='',previous=null;
    for(const c of points){
      if(previous){
        const steps=Math.max(1,Math.ceil(Math.max(Math.abs(c[0]-previous[0]),Math.abs(c[1]-previous[1]))/2.5));
        for(let s=1;s<=steps;s++){
          const p=[previous[0]+(c[0]-previous[0])*s/steps,previous[1]+(c[1]-previous[1])*s/steps];
          const xy=project(p);
          out+=`L${xy[0].toFixed(2)} ${xy[1].toFixed(2)}`;
        }
      }else{const xy=project(c);out=`M${xy[0].toFixed(2)} ${xy[1].toFixed(2)}`;}
      previous=c;
    }
    return out;
  }
  // GEOTEA LAB v1.3.7 — disputed / armistice lines for educational maps.
  // Treat these as representations of claims / lines of control, NOT recognized borders.
  // West Bank and Kashmir shared borders are traced from currently loaded map geometry.
  const DISPUTED_REFERENCE = {
    // 1902 Anglo-Egyptian administrative line (simplified at a textbook-map scale).
    // Bir Tawil lies below 22°N; the Hala'ib salient extends north of that parallel.
    birTawil: [[[33.18,22.0],[33.49,21.75],[34.16,21.75],[34.41,22.0]]],
    halaib: [[[34.41,22.0],[34.67,22.20],[34.90,22.32],[35.04,22.81],
              [35.48,23.12],[35.80,23.02],[35.96,23.03],[36.34,22.67],
              [36.69,22.21],[36.8662,22.0]]],
    // Gaza armistice-area land boundary. Coastline is kept solid; this is a
    // simplified inset because 110m country polygons do not isolate Gaza.
    gaza: [[[34.516,31.594],[34.534,31.574],[34.560,31.555],
            [34.559,31.517],[34.555,31.463],[34.506,31.424],
            [34.460,31.374],[34.402,31.303],[34.345,31.235]]]
  };
  function useReferenceBorders(){
    return state.showSaharaDispute && state.borders && !state.onlySelected
      && state.nodes.has('MAR') && state.nodes.has('ESH');
  }
  // Matches adjacent country polygon edges. Unlike a rectangle or hand-drawn
  // straight line, this follows actual Natural Earth country geometry (50m
  // when online and fallback 110m offline).
  let disputedSharedCache = new Map();
  function borderEdges(feature,bbox){
    if(!feature)return [];
    const [minLon,minLat,maxLon,maxLat]=bbox;
    const found=[];
    for(const polygon of flattenCoords(feature.geometry))for(const ring of polygon){
      for(let i=1;i<ring.length;i++){
        const a=ring[i-1],b=ring[i],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
        if(m[0]>=minLon&&m[0]<=maxLon&&m[1]>=minLat&&m[1]<=maxLat)
          found.push({a,b,ring,i});
      }
    }
    return found;
  }
  function closestToGeoSegment(p,a,b){
    const cos=Math.cos(p[1]*RAD),ax=a[0]*cos,ay=a[1],bx=b[0]*cos,by=b[1];
    const vx=bx-ax,vy=by-ay;
    const t=Math.max(0,Math.min(1,((p[0]*cos-ax)*vx+(p[1]-ay)*vy)/(vx*vx+vy*vy||1)));
    return Math.hypot(p[0]*cos-ax-vx*t,p[1]-ay-vy*t);
  }
  function geoSharedBorders(id1,id2,bbox){
    const key=id1+'/'+id2+'/'+bbox.join(':');
    if(disputedSharedCache.has(key))return disputedSharedCache.get(key);
    const a=state.featureById.get(id1),b=state.featureById.get(id2);
    if(!a||!b)return [];
    const edgesB=borderEdges(b,[bbox[0]-.25,bbox[1]-.25,bbox[2]+.25,bbox[3]+.25]);
    const seen=new Set(),out=[];
    for(const edge of borderEdges(a,bbox)){
      // Prevent duplicate overlapping edges when source has split polygons.
      const mid=[(edge.a[0]+edge.b[0])/2,(edge.a[1]+edge.b[1])/2];
      const tolerance=0.025; // max ~2.5 km at low-resolution fallback
      const match=edgesB.some(other=>{
        return closestToGeoSegment(mid,other.a,other.b)<tolerance &&
          Math.min(closestToGeoSegment(edge.a,other.a,other.b),closestToGeoSegment(edge.b,other.a,other.b))<.065;
      });
      if(match){
        const k=edge.a.join(',')+'|'+edge.b.join(',');
        if(!seen.has(k)){seen.add(k);out.push([edge.a,edge.b]);}
      }
    }
    disputedSharedCache.set(key,out);
    return out;
  }
  function renderDisputedBorder(){
    const layer=$('specialBoundaryLayer');layer.replaceChildren();
    if(!state.showSaharaDispute||!state.borders||state.onlySelected)return;
    const u=state.view.w/1200,ink=state.printMode?'#000000':'#7b716c';
    const solidWidth=state.printMode?1.65:0.95;
    const add=(coords,color,width,dash=null)=>{
      if(!coords||coords.length<2)return;
      const node=document.createElementNS(NS,'path');
      node.setAttribute('d',openLinePath(coords));node.setAttribute('fill','none');
      node.setAttribute('stroke',color);node.setAttribute('stroke-width',(width*u).toFixed(3));
      node.setAttribute('stroke-linejoin','round');node.setAttribute('stroke-linecap','round');
      node.setAttribute('pointer-events','none');
      if(dash)node.setAttribute('stroke-dasharray',dash.map(a=>(a*u).toFixed(3)).join(' '));
      layer.appendChild(node);
    };
    const dotted=(segment,cover=true)=>{
      if(cover)add(segment,state.background?'#ffffff':baseFill(),state.printMode?4.25:3.15);
      add(segment,ink,state.printMode?1.7:1.15,[.95,3.0]);
    };
    if(useReferenceBorders()){
      for(const segment of WESTERN_SAHARA_REFERENCE.marSolid)add(segment,ink,solidWidth);
      for(const segment of WESTERN_SAHARA_REFERENCE.westCoast)add(segment,ink,solidWidth);
      // Only Morocco–Western Sahara is dotted; Mauritania/Algeria borders are solid.
      for(const segment of WESTERN_SAHARA_REFERENCE.westDisputed)dotted(segment.slice(0,5));
    }
    // Egypt–Sudan: disputed 1899/1902 lines (schematic alternative delineations).
    if(state.nodes.has('EGY')||state.nodes.has('SDN')){
      dotted([[33.18,22],[36.8662,22]],true);
      for(const segment of DISPUTED_REFERENCE.birTawil)dotted(segment,false);
      for(const segment of DISPUTED_REFERENCE.halaib)dotted(segment,false);
    }
    // India/Pakistan/China: show only Kashmir-region control-line segments,
    // not the undisputed international border further south.
    const kashmirPairs=[
      ['IND','PAK',[73.4,32.4,79.3,37.9]],
      ['IND','CHN',[76.0,32.5,82.5,37.8]],
      ['PAK','CHN',[73.0,34.0,80.3,38.2]]
    ];
    for(const [a,b,box] of kashmirPairs){
      if(!state.nodes.has(a)||!state.nodes.has(b))continue;
      for(const segment of geoSharedBorders(a,b,box))dotted(segment,true);
    }
    // Israel–Palestine: Green Line portions beside West Bank; and Gaza land edge.
    if(state.nodes.has('ISR')&&state.nodes.has('PSE')){
      for(const segment of geoSharedBorders('PSE','ISR',[34.7,31.25,35.65,32.75]))dotted(segment,true);
    }
    if(state.nodes.has('ISR'))for(const segment of DISPUTED_REFERENCE.gaza)dotted(segment,false);
  }
  function niceScaleDistance(estimate){
    if(estimate<=0||!Number.isFinite(estimate))return 100;
    const power=Math.pow(10,Math.floor(Math.log10(estimate)));
    return [1,2,5,10].map(n=>n*power).reduce((a,b)=>
      Math.abs(Math.log(b/estimate))<Math.abs(Math.log(a/estimate))?b:a);
  }
  function renderScale(){
    const layer=$('scaleLayer');layer.replaceChildren();
    if(!state.showScale)return;
    const v=state.view,u=v.w/1200;
    const latRef=state.mode==='world'?0:state.projectionCenter[1];
    const cosLat=Math.max(0.18,Math.cos(latRef*RAD));
    const standardParallel=state.mode==='continent'
      ?activeContinents().reduce((s,k)=>s+(STANDARD_PARALLELS[k]??35),0)/activeContinents().length
      :Math.max(-60,Math.min(60,state.projectionCenter[1]));
    // x-distance on the chosen cylindrical/standard-parallel projection;
    // kilometres are calibrated to the map's central latitude, not all latitudes.
    const xPerKm=PROJECTION_SCALE/6371.0088
      *(state.projectionType==='miller'?1:Math.cos(standardParallel*RAD))/cosLat;
    const guess=(130*u)/xPerKm;
    const km=niceScaleDistance(guess);
    const len=km*xPerKm;
    const x=v.x+36*u,y=v.y+v.h-35*u;
    const add=(tag,attrs,textContent)=>{
      const n=document.createElementNS(NS,tag);
      for(const [k,val] of Object.entries(attrs))n.setAttribute(k,String(val));
      if(textContent!=null)n.textContent=textContent;
      layer.appendChild(n);return n;
    };
    // White label backing is suitable for newspaper-grade examination paper.
    add('rect',{x:x-13*u,y:y-38*u,width:len+75*u,height:63*u,rx:4*u,fill:'#ffffff',opacity:'0.96'});
    add('line',{x1:x,y1:y,x2:x+len,y2:y,stroke:'#111111','stroke-width':2.25*u});
    for(const tick of [x,x+len]) add('line',{x1:tick,y1:y-7*u,x2:tick,y2:y+3*u,stroke:'#111111','stroke-width':2.1*u});
    const common={fill:'#111111','font-size':18*u,'font-family':'Arial, sans-serif','font-weight':'700'};
    add('text',{...common,x:x,y:y-11*u,'text-anchor':'middle'},'0');
    add('text',{...common,x:x+len,y:y-11*u,'text-anchor':'middle'},`${km.toLocaleString('ko-KR')} km`);
  }
  function drawCountries(){
    const root=$('countryLayer');root.replaceChildren();state.nodes.clear();
    const frag=document.createDocumentFragment();
    const items=visibleFeatures();
    // Stable z-order: draw ordinary countries first and selected countries on top.
    const order=[...items].sort((a,b)=>Number(state.selected.includes(a.id))-Number(state.selected.includes(b.id)));
    for(const f of order){
      const el=document.createElementNS(NS,'path');
      el.setAttribute('d',f._path);
      el.setAttribute('class','country');el.setAttribute('data-id',f.id);
      el.setAttribute('fill-rule','evenodd');el.setAttribute('stroke-linejoin','round');
      const title=document.createElementNS(NS,'title');title.textContent=countryName(f);el.appendChild(title);
      frag.appendChild(el);state.nodes.set(f.id,el);
    }
    root.appendChild(frag);refreshStyles();renderDisputedBorder();renderLabels();
  }
  function baseFill(){return state.printMode ? '#ffffff' : (state.palette==='plain' ? '#ffffff' : '#f8f2e4');}
  function selectedFill(i){return state.palette==='pastel'?palette[i%palette.length]:state.palette==='single'?(state.printMode?'#d88f86':'#e89b93'):baseFill();}
  function refreshStyles(){
    // All borders are solid black in print mode.  Stroke widths are relative to
    // the exported SVG width (1200 px), not to raw longitude/latitude map units.
    // This keeps both on-screen previews and downloaded PNG/SVG legible.
    const unitsPerExportPixel=state.view.w/1200;
    for(const [id,node] of state.nodes){
      const index=state.selected.indexOf(id);
      const chosen=index>=0;
      const highlight=chosen && state.palette==='outline';
      const ink = state.printMode ? '#000000' : (highlight?'#213e63':chosen&&state.palette!=='plain'?'#826f65':'#d0c8bd');
      const noBorder=!state.borders && !chosen;
      node.setAttribute('fill',chosen?selectedFill(index):baseFill());
      node.setAttribute('stroke',useReferenceBorders() && (id==='MAR'||id==='ESH')?'none':noBorder?'none':ink);
      // 1.7 px for ordinary borders and 2.2 px around selected countries at
      // the 1200-px SVG baseline; scaled proportionally for 2400–4800-px PNG.
      const width=state.printMode?(highlight?2.45:chosen?2.15:1.65):(highlight?1.75:chosen?1.35:0.95);
      node.setAttribute('stroke-width',(width*unitsPerExportPixel).toFixed(3));
      node.setAttribute('stroke-linejoin','round');
      node.setAttribute('stroke-linecap','round');
    }
  }
  function aspect(){const r=state.ratio.split(':').map(Number);return r[0]/r[1];}
  function fitBounds(bounds,pad=1.08){
    if(!bounds)return;
    let [minX,minY,maxX,maxY]=bounds;
    const dx=Math.max(80,(maxX-minX)*pad),dy=Math.max(65,(maxY-minY)*pad),a=aspect();
    const w=Math.max(dx,dy*a),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
    state.view={x:cx-w/2,y:cy-w/a/2,w,h:w/a};applyView();
  }
  function sampleBounds(rect){
    const [west,south,east,north]=rect;
    let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
    const consider=(lon,lat)=>{const [x,y]=project([lon,lat]);if(Number.isFinite(x)&&Number.isFinite(y)){
      minX=Math.min(x,minX);maxX=Math.max(x,maxX);minY=Math.min(y,minY);maxY=Math.max(y,maxY);
    }};
    for(let i=0;i<=48;i++)for(let j=0;j<=20;j++)consider(west+(east-west)*i/48,south+(north-south)*j/20);
    return [minX,minY,maxX,maxY];
  }
  function selectedBounds(){
    const features=state.selected.map(id=>state.featureById.get(id)).filter(Boolean);
    if(!features.length)return sampleBounds(unionRects(activeContinents()));
    let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
    for(const f of features){
      for(const rings of flattenCoords(f.geometry))for(const ring of rings)for(const c of ring){
        const [x,y]=project(c);if(!Number.isFinite(x)||!Number.isFinite(y))continue;
        minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
      }
    }
    return [minX,minY,maxX,maxY];
  }
  function resetView(){
    if(state.mode==='focus'){fitBounds(selectedBounds(),1.24);return;}
    if(state.mode==='world'){fitBounds(sampleBounds(REGION.world.rect),1.13);return;}
    const rect=unionRects(activeContinents());
    fitBounds(sampleBounds(rect),1.055);
  }
  function applyView(){
    const v=state.view;
    $('mapSvg').setAttribute('viewBox',[v.x,v.y,v.w,v.h].map(x=>x.toFixed(3)).join(' '));
    refreshStyles();renderDisputedBorder();renderLabels();renderScale();
  }
  /* Label callouts: only activate once the user drags a label outside the
     ACTUAL country's rendered polygon, never a rectangular bounding box. */
  function isInsideCountry(path,x,y){
    try{return Boolean(path?.isPointInFill(new DOMPoint(x,y)));}
    catch(e){return false;}
  }
  function leaderOrigin(feature,path){
    const a=feature._anchor||project(feature.label||midPoint(feature));
    if(isInsideCountry(path,a[0],a[1]))return a;
    // Some administrative label coordinates fall outside irregular polygons.
    // Find a point on the country's land for those cases (once per projection).
    if(feature._leaderOrigin)return feature._leaderOrigin;
    const bounds=path.getBBox();
    let nearest=null,nearestD=Infinity;
    for(let row=1;row<=15;row++)for(let col=1;col<=15;col++){
      const x=bounds.x+bounds.width*col/16,y=bounds.y+bounds.height*row/16;
      if(isInsideCountry(path,x,y)){
        const d=(x-a[0])**2+(y-a[1])**2;
        if(d<nearestD){nearestD=d;nearest=[x,y];}
      }
    }
    // If the geometry is a small or very thin island, test points just inside
    // the polygon edges. This keeps the fallback usable for most microstates.
    if(!nearest){
      const geoms=feature.geometry.type==='MultiPolygon'?feature.geometry.coordinates:[feature.geometry.coordinates];
      for(const polygon of geoms||[]){
        const ring=polygon[0]||[];
        for(let i=1;i<ring.length;i+=Math.max(1,Math.floor(ring.length/80))){
          const p=project(ring[i]),q=project(ring[(i+1)%ring.length]);
          for(const t of [.25,.5,.75]){
            const x=p[0]*(1-t)+q[0]*t,y=p[1]*(1-t)+q[1]*t;
            if(isInsideCountry(path,x,y)){
              const d=(x-a[0])**2+(y-a[1])**2;
              if(d<nearestD){nearestD=d;nearest=[x,y];}
            }
          }
        }
      }
    }
    feature._leaderOrigin=nearest||a;
    return feature._leaderOrigin;
  }
  function drawLeader(path,feature,x,y,unit){
    const a=leaderOrigin(feature,path),dx=x-a[0],dy=y-a[1],distance=Math.hypot(dx,dy);
    if(distance<.001)return;
    // Locate the coast/border where the ray exits the country rather than
    // drawing through the national territory from its middle.
    let lo=0,hi=1,found=false;
    for(let i=1;i<=64;i++){
      const t=i/64;
      if(!isInsideCountry(path,a[0]+dx*t,a[1]+dy*t)){
        lo=(i-1)/64;hi=t;found=true;break;
      }
    }
    if(found)for(let i=0;i<12;i++){
      const mid=(lo+hi)/2;
      if(isInsideCountry(path,a[0]+dx*mid,a[1]+dy*mid))lo=mid;
      else hi=mid;
    }
    const start=Math.max(0,found?(lo+hi)/2:0);
    // Keep the solid line clear of the text and its white glyph outline.
    const labelClearance=(state.labels==='ko'?23:15)*unit;
    const end=1-labelClearance/distance;
    if(end<=start)return;
    const x1=a[0]+dx*start,y1=a[1]+dy*start;
    const x2=a[0]+dx*end,y2=a[1]+dy*end;
    const leaderLayer=$('leaderLayer');
    for(const [color,width] of [['#ffffff',4.2],['#111111',1.6]]){
      const line=document.createElementNS(NS,'line');
      line.setAttribute('x1',x1);line.setAttribute('y1',y1);
      line.setAttribute('x2',x2);line.setAttribute('y2',y2);
      line.setAttribute('stroke',color);
      line.setAttribute('stroke-width',(width*unit).toFixed(3));
      line.setAttribute('stroke-linecap','round');
      line.setAttribute('pointer-events','none');
      line.setAttribute('class','leaderline');
      leaderLayer.appendChild(line);
    }
  }
  function renderLabels(){
    const layer=$('labelLayer');layer.replaceChildren();
    $('leaderLayer').replaceChildren();
    if(state.labels==='none')return;
    const unit=strokeScale();
    const size=26*unit*(state.labelSize/100);
    const halo=3.2*unit*Math.max(1, state.labelSize/135);
    for(let i=0;i<state.selected.length;i++){
      const id=state.selected[i],f=state.featureById.get(id),path=state.nodes.get(id);
      if(!f||!path)continue;
      const a=f._anchor||project(f.label||midPoint(f)),offset=state.offsets[id]||[0,0];
      const g=document.createElementNS(NS,'g');g.setAttribute('class','labelnode');g.dataset.marker=id;
      const x=a[0]+offset[0],y=a[1]+offset[1];
      // No leader by default or while the label center remains on national land.
      const wasDragged=Math.hypot(offset[0],offset[1])>2*unit;
      if(wasDragged&&!isInsideCountry(path,x,y))drawLeader(path,f,x,y,unit);
      const transparentHit=document.createElementNS(NS,'circle');
      transparentHit.setAttribute('cx',x);transparentHit.setAttribute('cy',y);transparentHit.setAttribute('r',18*unit);
      transparentHit.setAttribute('fill','transparent');
      const text=document.createElementNS(NS,'text');text.setAttribute('x',x);text.setAttribute('y',y);
      text.setAttribute('font-size',size);text.setAttribute('font-family','Malgun Gothic, Apple SD Gothic Neo, sans-serif');text.setAttribute('font-weight','800');text.setAttribute('text-anchor','middle');text.setAttribute('dominant-baseline','central');text.setAttribute('paint-order','stroke fill');text.setAttribute('fill','#1c293a');
      text.setAttribute('stroke','#ffffff');text.setAttribute('stroke-width',halo);
      text.textContent=formatMark(i);
      g.append(transparentHit,text);layer.appendChild(g);
    }
  }
  function renderControls(){
    for(const btn of document.querySelectorAll('#modeButtons .seg'))btn.classList.toggle('active',btn.dataset.mode===state.mode);
    for(const btn of document.querySelectorAll('#labelButtons .seg'))btn.classList.toggle('active',btn.dataset.labels===state.labels);
    $('labelSizeSelect').value=String(state.labelSize);
    $('continentControls').hidden=state.mode!=='continent';
    $('printModeCheck').checked=state.printMode;
    $('scaleCheck').checked=state.showScale;
    $('saharaBorderCheck').checked=state.showSaharaDispute;
    $('russiaAsiaCheck').checked=Boolean(state.russia.asia);
    $('russiaEuropeCheck').checked=Boolean(state.russia.europe);
    $('russiaControl').hidden=state.mode!=='continent';
    const active = activeContinents();
    for(const chip of document.querySelectorAll('#quickRegions .chip')){
      chip.classList.toggle('on',state.mode==='world'?chip.dataset.region==='world':state.mode==='continent'&&active.includes(chip.dataset.region));
    }
    $('viewExplanation').textContent=state.mode==='continent'?'상단 대륙 버튼을 여러 개 눌러 조합할 수 있습니다. 선택한 대륙들을 한 화면에 자동으로 맞춰 보여줍니다.':state.mode==='world'?'세계 전도에는 일반적인 원통형 지도와 비슷한 밀러 도법을 적용합니다.':'선택한 국가들이 잘 보이도록 자동으로 범위를 맞춥니다.';
    $('mapframe').style.aspectRatio=state.ratio.replace(':',' / ');
    $('paper').setAttribute('fill',state.background?'white':'transparent');
  }
  function drawSelection(){
    $('selectedCount').textContent=`${state.selected.length} / 10`;
    const list=$('selectedList');list.replaceChildren();
    if(!state.selected.length){const item=document.createElement('li');item.className='emptylist';item.textContent='아직 선택한 국가가 없어요.';list.appendChild(item);}
    state.selected.forEach((id,i)=>{
      const f=state.featureById.get(id);if(!f)return;
      const li=document.createElement('li');
      const marker=formatMark(i)||'·';
      li.innerHTML=`<span class="order">${esc(marker)}</span><span class="swatch" style="background:${state.palette==='pastel'?palette[i]:state.palette==='single'?'#e89b93':'#fff'}"></span><span class="country-name" title="${esc(countryName(f))}">${flag(f.code)} ${esc(countryName(f))}</span><button class="little" data-action="up" data-id="${esc(id)}" title="한 단계 위로" ${i===0?'disabled':''}>↑</button><button class="little" data-action="down" data-id="${esc(id)}" title="한 단계 아래로" ${i===state.selected.length-1?'disabled':''}>↓</button><button class="little" data-action="del" data-id="${esc(id)}" title="선택 해제">×</button>`;
      list.appendChild(li);
    });
    $('selectedSummary').textContent=state.selected.length?`${state.selected.length}개 국가 선택 · ${state.labels==='none'?'기호 없이 색상만 표시':state.labels==='ko'?'한글 기호':'알파벳 기호'} · 목록에서 순서 변경 가능`:`국가를 클릭해 시작하세요. 최대 10개를 선택할 수 있습니다. ${state.mode==='continent'?'대륙은 여러 개를 함께 켤 수 있어요.':''}`;
    refreshStyles();renderDisputedBorder();renderLabels();
  }
  function toggleCountry(id,fromSearch=false){
    if(!state.featureById.has(id))return;
    if(id==='RUS' && state.mode==='continent' && !state.selected.includes(id)){
      if(activeContinents().includes('asia'))state.russia.asia=true;
      if(activeContinents().includes('europe'))state.russia.europe=true;
      renderControls();drawCountries();resetView();
    }
    const idx=state.selected.indexOf(id);
    if(idx>=0){state.selected.splice(idx,1);delete state.offsets[id];}
    else{
      if(state.selected.length>=10){notice('최대 10개 국가까지만 선택할 수 있어요.');return;}
      state.selected.push(id);
    }
    if(fromSearch && idx<0 && (state.mode==='continent'&&!isInActiveContinents(state.featureById.get(id))||!isVisibleAtCenter(state.featureById.get(id)))){
      state.mode='focus';state.offsets={};updateProjection();renderControls();drawCountries();resetView();
    }else if(state.mode==='focus'){updateProjection();drawCountries();resetView();}
    if(state.onlySelected)drawCountries();
    drawSelection();
  }
  function setMode(mode){state.mode=mode;state.offsets={};updateProjection();renderControls();drawCountries();resetView();}
  function toggleContinent(key){
    if(key==='world'){setMode('world');return;}
    if(state.mode!=='continent')state.mode='continent';
    const current=new Set(activeContinents());
    if(current.has(key) && current.size>1)current.delete(key);
    else current.add(key);
    state.continents=[...current];
    state.offsets={};
    updateProjection();renderControls();drawCountries();resetView();
  }
  function setRatio(value){state.ratio=value;renderControls();resetView();}
  function zoomAt(factor,clientX=null,clientY=null){
    const v=state.view;
    const rect=$('mapSvg').getBoundingClientRect();
    const u=clientX==null?.5:Math.max(0,Math.min(1,(clientX-rect.left)/rect.width));
    const t=clientY==null?.5:Math.max(0,Math.min(1,(clientY-rect.top)/rect.height));
    const w=Math.max(70,Math.min(20000,v.w*factor)),h=w/aspect();
    state.view={x:v.x+(v.w-w)*u,y:v.y+(v.h-h)*t,w,h};applyView();
  }
  function searchMatches(q){
    const key=q.trim().toLocaleLowerCase().replace(/\s/g,'');if(!key)return [];
    return state.features.filter(f=>{
      const names=[countryName(f),f.name||'',f.id||'',f.code||''];
      if(f.id==='ARE')names.push('UAE','아랍 에미리트','아랍에미레이트');
      if(f.id==='THA')names.push('타이','타이 왕국');
      return names.some(name=>String(name).toLocaleLowerCase().replace(/\s/g,'').includes(key));
    }).sort((a,b)=>{
      const s=x=>{const n=countryName(x).toLowerCase();return n===key?0:n.startsWith(key)?1:2;};return s(a)-s(b)||countryName(a).localeCompare(countryName(b),'ko');
    }).slice(0,9);
  }
  function drawSuggestions(){const input=$('searchCountry');const matches=searchMatches(input.value);const box=$('suggestions');box.replaceChildren();box.hidden=!matches.length;
    matches.forEach(f=>{const row=document.createElement('button');row.type='button';row.className='suggestion';row.innerHTML=`<span>${flag(f.code)} ${esc(countryName(f))}</span><small>${esc(f.name)}</small>`;row.addEventListener('pointerdown',e=>e.preventDefault());row.addEventListener('click',()=>{toggleCountry(f.id,true);input.value='';box.hidden=true;});box.appendChild(row);});
  }
  let activeDrag=null;
  const svg=$('mapSvg');
  function pointerDown(e){if(e.button!==0)return;
    const marker=e.target.closest?.('[data-marker]');
    activeDrag={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,id:marker?.dataset.marker||null,target:e.target,moved:false};
    svg.setPointerCapture(e.pointerId);
  }
  function pointerMove(e){
    const rect=svg.getBoundingClientRect();
    if(activeDrag){
      const d=activeDrag;const dx=e.clientX-d.lastX,dy=e.clientY-d.lastY;
      if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>3)d.moved=true;
      if(d.moved){
        const mx=dx/rect.width*state.view.w,my=dy/rect.height*state.view.h;
        if(d.id){const prev=state.offsets[d.id]||[0,0];state.offsets[d.id]=[prev[0]+mx,prev[1]+my];renderLabels();}
        else{state.view.x-=mx;state.view.y-=my;applyView();svg.classList.add('is-dragging');}
      }
      d.lastX=e.clientX;d.lastY=e.clientY;
      $('tooltip').hidden=true;
    }else{
      const path=e.target.closest?.('.country');const id=path?.dataset.id;
      if(id){$('tooltip').hidden=false;$('tooltip').textContent=labelById(id);$('tooltip').style.left=`${e.clientX-rect.left}px`;$('tooltip').style.top=`${e.clientY-rect.top}px`;}else $('tooltip').hidden=true;
    }
  }
  function pointerUp(e){
    if(!activeDrag)return;
    const d=activeDrag;activeDrag=null;svg.classList.remove('is-dragging');
    if(!d.moved&&!d.id){const target=d.target.closest?.('.country');if(target)toggleCountry(target.dataset.id);}
    try{if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);}catch(_e){}
  }
  function viewCheck(){return state.selected.some(id=>state.nodes.has(id)&&isVisibleAtCenter(state.featureById.get(id)));}
  const iso = new XMLSerializer();
  function serializeSvg(){
    const clone=svg.cloneNode(true);
    clone.removeAttribute('class');clone.setAttribute('xmlns',NS);
    clone.setAttribute('width','1200');clone.setAttribute('height',String(Math.round(1200/aspect())));
    clone.setAttribute('preserveAspectRatio','xMidYMid meet');
    // Titles and interaction attributes are only needed while editing.
    clone.querySelectorAll('title').forEach(el=>el.remove());
    clone.querySelectorAll('[data-id],[data-marker]').forEach(el=>{el.removeAttribute('data-id');el.removeAttribute('data-marker');el.removeAttribute('class');});
    return '<?xml version="1.0" encoding="UTF-8"?>\n'+iso.serializeToString(clone);
  }
  function saveBlob(blob,filename){
    const a=document.createElement('a');const u=URL.createObjectURL(blob);
    a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),15000);
  }
  function filename(ext){const kind=state.mode==='world'?'world':state.mode==='continent'?activeContinents().join('-'):'selection';const suffix=state.selected.length?'-'+state.selected.map(id=>id.toLowerCase()).join('-'):'';return `geotea-map-${kind}${suffix}.${ext}`;}
  function exportSvg(){const xml=serializeSvg();saveBlob(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}),filename('svg'));notice('SVG 벡터 지도를 저장했어요.');}
  async function exportPng(){
    const btn=$('downloadPng');btn.disabled=true;btn.textContent='PNG 생성 중…';
    let url='';
    try{
      const src=serializeSvg(),blob=new Blob([src],{type:'image/svg+xml;charset=utf-8'});
      url=URL.createObjectURL(blob);
      const image=new Image();
      await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error('SVG 이미지 렌더링 실패'));image.src=url;});
      const multiplier=Number($('resolutionSelect').value);const width=1200*multiplier,height=Math.round(width/aspect());
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d');if(!ctx)throw new Error('캔버스를 준비할 수 없습니다.');
      ctx.drawImage(image,0,0,width,height);
      const png=await new Promise((resolve,reject)=>canvas.toBlob(data=>data?resolve(data):reject(new Error('PNG 변환 실패')),'image/png'));
      saveBlob(png,filename('png'));notice(`${width} × ${height}px PNG를 저장했어요.`);
    }catch(e){console.error(e);notice('PNG 저장에 실패했어요. SVG 저장을 이용해 주세요.');}
    finally{if(url)URL.revokeObjectURL(url);btn.disabled=false;btn.textContent='↧ PNG 저장';}
  }
  function attachEvents(){
    $('modeButtons').addEventListener('click',e=>{const btn=e.target.closest('[data-mode]');if(btn)setMode(btn.dataset.mode);});
    $('labelButtons').addEventListener('click',e=>{const btn=e.target.closest('[data-labels]');if(!btn)return;state.labels=btn.dataset.labels;renderControls();drawSelection();});
    $('labelSizeSelect').addEventListener('change',e=>{state.labelSize=Number(e.target.value)||135;renderControls();renderLabels();notice('기호 글자 크기를 조절했어요.');});
    $('russiaAsiaCheck').addEventListener('change',e=>{state.russia.asia=e.target.checked; if(state.mode==='continent'){updateProjection();drawCountries();resetView();} else {drawCountries();}});
    $('russiaEuropeCheck').addEventListener('change',e=>{state.russia.europe=e.target.checked; if(state.mode==='continent'){updateProjection();drawCountries();resetView();} else {drawCountries();}});
    $('quickRegions').addEventListener('click',e=>{const btn=e.target.closest('[data-region]');if(btn)toggleContinent(btn.dataset.region);});
    $('paletteSelect').addEventListener('change',e=>{state.palette=e.target.value;drawSelection();});
    $('printModeCheck').addEventListener('change',e=>{state.printMode=e.target.checked;drawSelection();});
    $('bordersCheck').addEventListener('change',e=>{state.borders=e.target.checked;refreshStyles();renderDisputedBorder();});
    $('saharaBorderCheck').addEventListener('change',e=>{state.showSaharaDispute=e.target.checked;refreshStyles();renderDisputedBorder();});
    $('scaleCheck').addEventListener('change',e=>{state.showScale=e.target.checked;renderScale();});
    $('backgroundCheck').addEventListener('change',e=>{state.background=e.target.checked;renderControls();});
    $('onlySelectedCheck').addEventListener('change',e=>{state.onlySelected=e.target.checked;drawCountries();});
    $('ratioSelect').addEventListener('change',e=>setRatio(e.target.value));
    $('selectedList').addEventListener('click',e=>{const btn=e.target.closest('[data-action]');if(!btn)return;const id=btn.dataset.id,action=btn.dataset.action;const i=state.selected.indexOf(id);if(i<0)return;
      if(action==='del'){toggleCountry(id);return;}
      const j=action==='up'?i-1:i+1;if(j<0||j>=state.selected.length)return;
      [state.selected[i],state.selected[j]]=[state.selected[j],state.selected[i]];drawSelection();});
    $('clearSelection').addEventListener('click',()=>{state.selected=[];state.offsets={};if(state.mode==='focus'){updateProjection();drawCountries();resetView();}else if(state.onlySelected)drawCountries();drawSelection();notice('국가 선택을 초기화했어요.');});
    $('resetLabels').addEventListener('click',()=>{state.offsets={};renderLabels();notice('모든 기호를 원래 위치로 돌렸어요.');});
    $('searchCountry').addEventListener('input',drawSuggestions);
    $('searchCountry').addEventListener('focus',drawSuggestions);
    $('searchCountry').addEventListener('keydown',e=>{if(e.key==='Escape')$('suggestions').hidden=true;if(e.key==='Enter'){const found=searchMatches($('searchCountry').value);if(found.length){e.preventDefault();toggleCountry(found[0].id,true);$('searchCountry').value='';$('suggestions').hidden=true;}}});
    document.addEventListener('pointerdown',e=>{if(!e.target.closest('.searchwrap'))$('suggestions').hidden=true;});
    $('zoomIn').addEventListener('click',()=>zoomAt(.79));$('zoomOut').addEventListener('click',()=>zoomAt(1.27));$('resetView').addEventListener('click',resetView);
    svg.addEventListener('pointerdown',pointerDown);svg.addEventListener('pointermove',pointerMove);svg.addEventListener('pointerup',pointerUp);svg.addEventListener('pointercancel',pointerUp);
    svg.addEventListener('pointerleave',()=>{$('tooltip').hidden=true;});
    svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY>0?1.16:0.86,e.clientX,e.clientY);},{passive:false});
    $('downloadSvg').addEventListener('click',exportSvg);$('downloadPng').addEventListener('click',exportPng);
    window.addEventListener('resize',()=>{applyView();});
  }
  async function loadHighRes(){
    for(const link of GEO_URLS){
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),13000);
      try{
        const r=await fetch(link,{signal:controller.signal,mode:'cors'});
        if(!r.ok)throw new Error('HTTP '+r.status);
        const features=normalizeRemote(await r.json());
        setFeatures(features,'50m');return;
      }catch(e){console.info('Natural Earth 50m 서버 응답 없음:',e.message);}
      finally{clearTimeout(timer);}
    }
    $('mapDataStatus').textContent='오프라인 간략 지도 · 1:110m';
    notice('정밀 데이터 서버 접속 실패: 간략 지도로 표시합니다.');
  }
  function init(){
    if(!Array.isArray(window.MAP_FALLBACK)){$('mapDataStatus').textContent='지도 파일 로드 실패';notice('fallback-data.js 파일이 필요합니다.');return;}
    attachEvents();state.ratio=$('ratioSelect').value;
    setFeatures(window.MAP_FALLBACK,'fallback');renderControls();resetView();
    loadHighRes();
  }
  init();
})();
