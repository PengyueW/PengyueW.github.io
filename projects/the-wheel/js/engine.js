/* ============================================================
   历史疆域时间地图 —— 界面引擎
   (无依赖, 纯 SVG/DOM; 数据见 data/*.js, 分区设置见 regions/*.js, 疆界算法见 borders.js, 文字见 i18n.js)
   ============================================================ */
(function(){
'use strict';

/* ---------- 时间工具 ---------- */
var R=window.REGION, B=Borders(R,BASEMAP,window.ISLANDS||{});
var T=I18N.t, D=I18N.d, N=I18N.name, fmtY=I18N.year;     // 界面文字、数据文字、政权名、年份
var T0=R.time[0], T1=R.time[1];          // 时间轴范围
var W=B.W, H=B.H, PX=B.PX, PY=B.PY, pathOf=B.pathOf;
function activeList(t){ return B.activeAt(POLITIES,t); }
var MDAYS=[31,28,31,30,31,30,31,31,30,31,30,31];
var MCUM=[0]; for(var i=0;i<11;i++) MCUM.push(MCUM[i]+MDAYS[i]);

function yearOf(t){ return Math.floor(t); }
function ymd(t){
  var y=Math.floor(t), f=t-y;
  var doy=Math.min(364, Math.max(0, Math.round(f*365)));
  var m=0; while(m<11 && doy>=MCUM[m+1]) m++;
  return {y:y, m:m+1, d:doy-MCUM[m]+1};
}
// 公元前1年之后就是公元1年: 数轴上的 [0,1) 不存在。跨越它的时长要减一年,
// 时间轴走进这一段时按行进方向跳到另一侧。
function elapsed(a,b){ return b-a-(a<0&&b>=1?1:0); }
function skipYear0(t,from){ return t>=0&&t<1 ? (t<from?-0.0001:1) : t; }
function fmtDate(t, span){
  var o=ymd(t);
  if(span===undefined) span=1e9;
  if(span>2.2) return fmtY(o.y);
  return I18N.date(o.y,o.m,span>0.45?0:o.d);
}
// 起讫止于时间轴末端者今日仍存, 写"至今", 不当作在该年终结
function extant(p){ return p.t>=T1; }
function fmtRange(a,b){
  function day(t){ var o=ymd(t); return b<T1&&b-a<1.5?I18N.date(o.y,o.m,o.d,'tight'):fmtY(o.y); }
  return T('range',{a:day(a), b:b>=T1?T('present'):day(b)});
}
function durText(a,b){
  var n=elapsed(a,b);
  if(n<0.02) return T('days',{n:Math.max(1,Math.round(n*365))});
  if(n<1) return T('months',{n:Math.round(n*12)});
  return T('years',{n:Math.round(n)});
}

/* ---------- 状态 ---------- */
var state={ t:R.start, lo:T0, hi:T1, zoomStack:[], playing:false, speed:1, sel:null, vb:[0,0,W,H] };
var SVGNS='http://www.w3.org/2000/svg';
function el(n,attrs,parent){
  var e=document.createElementNS(SVGNS,n);
  for(var k in attrs) e.setAttribute(k,attrs[k]);
  if(parent) parent.appendChild(e);
  return e;
}
function div(cls,parent,html){
  var e=document.createElement('div'); if(cls)e.className=cls;
  if(html!==undefined)e.innerHTML=html; if(parent)parent.appendChild(e); return e;
}
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

/* ---------- SVG 地图基础 ---------- */
var svg, defs, gBase, gPolity, gStripe, gBorder, gDispute, gLabel, tooltip;
// 图层分两半: 大陆部分受岸线剪裁; 岛屿按自身岸线绘出, 不剪裁
function layer(attrs){
  var g=el('g',attrs,svg);
  return {land:el('g',{'clip-path':'url(#landclip)'},g), isle:el('g',{},g)};
}
function buildMap(){
  var wrap=document.getElementById('map');
  svg=el('svg',{viewBox:'0 0 '+W+' '+H, id:'mapsvg'}); wrap.appendChild(svg);
  defs=el('defs',{},svg);
  // 海洋
  el('rect',{x:-2000,y:-2000,width:5000,height:5000,'class':'sea'},svg);
  // 陆地剪裁路径
  var clip=el('clipPath',{id:'landclip'},defs);
  var landD='';
  BASEMAP.land.forEach(function(r){ landD+=pathOf([r]); });
  el('path',{d:landD},clip);
  gBase=el('g',{},svg);
  el('path',{d:landD,'class':'land'},gBase);
  el('path',{d:BASEMAP.islands.map(function(s){ return pathOf(s.r); }).join(''),'class':'land isle'},gBase);
  // 湖泊与河流
  BASEMAP.lakes.forEach(function(r){ el('path',{d:pathOf([r]),'class':'lake'},gBase); });
  BASEMAP.rivers.forEach(function(rv){
    var d=''; rv.p.forEach(function(p,i){ d+=(i?'L':'M')+PX(p[0]).toFixed(1)+' '+PY(p[1]).toFixed(1); });
    el('path',{d:d,'class':'river'},gBase);
  });
  gPolity=layer({id:'gpolity'});
  gStripe=layer({});
  gBorder=layer({id:'gborder','class':'noptr'});
  gDispute=layer({'class':'noptr'});
  // 图幅边框: 框外盖住, 陆地在图边的直切口便是图框的边
  var edge='M0 0H'+W+'V'+H+'H0Z';
  el('path',{d:'M-9999-9999H9999V9999H-9999Z'+edge,'class':'margin'},svg);
  ['shade','rim','neat'].forEach(function(c){ el('path',{d:edge,'class':'noptr '+c},svg); });
  gLabel=el('g',{'class':'noptr'},svg);
  tooltip=div('tooltip',document.body); tooltip.style.display='none';
  initPanZoom(wrap);
}

/* ---------- 地图平移缩放 ---------- */
var fit=1, touched=false;                        // fit: 整图恰好放进空处时, 屏幕上一像素合多少地图单位; touched: 看图者已自行平移缩放
// 顶栏与时间轴之间的空处
function gap(){
  var a=document.getElementById('topbar').getBoundingClientRect().bottom, b=document.getElementById('timeline').getBoundingClientRect().top;
  return {h:Math.max(80,b-a-16), mid:(a+b)/2};
}
function applyVB(){
  // 空处的中心总落在图上: 任何一角都能拖出遮挡, 图又不会拖丢
  var v=state.vb, u=perPx(), dy=v[3]/2+(gap().mid-svg.getBoundingClientRect().height/2)*u;
  v[0]=Math.min(W,Math.max(0,v[0]+v[2]/2))-v[2]/2;
  v[1]=Math.min(H,Math.max(0,v[1]+dy))-dy;
  svg.setAttribute('viewBox',v.join(' ')); layoutLabels();
}
// 初始画面: 整图放进空处, 左侧浮窗旁有余地则让开它。竖屏放大到至多两倍, 免得整图缩成一条
function fitView(){
  var r=svg.getBoundingClientRect(), g=gap(), wide=W/(r.width-16), tall=H/g.h;
  fit=Math.max(wide,tall);
  var u=r.width<r.height?Math.max(wide/2,tall):fit;
  var side=r.width>900?document.getElementById('panel').offsetWidth+14:0;
  var shift=Math.max(0,r.width/2-14-Math.max(r.width-side-28,W/u)/2)*(document.documentElement.dir==='rtl'?-1:1);
  state.vb=[W/2-(r.width/2+shift)*u, H/2-g.mid*u, r.width*u, r.height*u];
  applyVB();
}
// 屏幕上一像素合多少地图单位 (窗口改变大小后宽高取较紧的一边)
function perPx(){
  var r=svg.getBoundingClientRect();
  return Math.max(state.vb[2]/r.width,state.vb[3]/r.height);
}
// 以屏幕上某点为不动点缩放, f>1 为缩小
function zoomAt(x,y,f){
  var r=svg.getBoundingClientRect(), v=state.vb, u=perPx();
  var mx=v[0]+v[2]/2+(x-r.left-r.width/2)*u, my=v[1]+v[3]/2+(y-r.top-r.height/2)*u;
  var g=Math.min(Math.max(u*f,fit/10),fit*1.3)/u;
  state.vb=[mx-(mx-v[0])*g, my-(my-v[1])*g, v[2]*g, v[3]*g];
  touched=true; applyVB();
}
function initPanZoom(wrap){
  var down={}, moved=false, far=0;                 // 按住的各指 (鼠标算一指): 一指平移, 两指缩放
  function centre(){
    var p=Object.keys(down).map(function(k){ return down[k]; }), q=p[1]||p[0];
    return {x:(p[0].x+q.x)/2, y:(p[0].y+q.y)/2, d:Math.hypot(p[0].x-q.x,p[0].y-q.y)};
  }
  wrap.addEventListener('pointerdown',function(e){
    if(!Object.keys(down).length){ moved=false; far=0; }
    down[e.pointerId]={x:e.clientX,y:e.clientY};
  });
  window.addEventListener('pointermove',function(e){
    if(!down[e.pointerId]) return;
    var a=centre(); down[e.pointerId]={x:e.clientX,y:e.clientY};
    var b=centre(), u=perPx();
    far+=Math.abs(b.x-a.x)+Math.abs(b.y-a.y)+Math.abs(b.d-a.d);
    if(far>4) moved=true;
    if(!moved) return;
    state.vb[0]-=(b.x-a.x)*u; state.vb[1]-=(b.y-a.y)*u; touched=true;
    if(a.d&&b.d) zoomAt(b.x,b.y,a.d/b.d); else applyVB();
  });
  function up(e){ delete down[e.pointerId]; setTimeout(function(){ if(!Object.keys(down).length) moved=false; },0); }
  window.addEventListener('pointerup',up);
  window.addEventListener('pointercancel',up);
  wrap.addEventListener('wheel',function(e){
    e.preventDefault();
    zoomAt(e.clientX,e.clientY,e.deltaY>0?1.18:1/1.18);
  },{passive:false});
  wrap._movedRef=function(){return moved;};
}

/* ---------- 政权 活跃/边框 ---------- */
/* ---------- 渲染地图图层 ---------- */
var lastKey='';
function renderMap(){
  var act=activeList(state.t);
  var key=act.map(function(a){return a.p.id+'@'+a.fr.f+a.isl.map(function(o){return o.id+o.h.f;});}).join('|');
  if(key===lastKey){ return act; }
  lastKey=key;
  [gPolity,gStripe,gBorder,gDispute].forEach(function(l){ l.land.innerHTML=l.isle.innerHTML=''; });
  gLabel.innerHTML='';
  // 清理旧 pattern/clip
  Array.prototype.slice.call(defs.querySelectorAll('.dyn')).forEach(function(n){n.remove();});

  var items=act;
  var stripes=B.refineItems(items);
  if(R.id!=='china') items.forEach(function(it,ix){          // 争议地小到描不出格线者 (如加沙), 条纹用数据原形
    var c=it.cells[0];
    if(it.fr.dis!==1||!it.fr.ov||c===undefined||stripes.some(function(s){ return (s.all||[]).indexOf(ix)>=0; })) return;
    var all=items.map(function(o,k){ return k; }).filter(function(k){ return items[k].mask[c]; });
    if(all.length>1) stripes.push({all:all, rings:it.raw, area:it.cells.length*Math.pow(R.grid.cell*W/(R.view.lon[1]-R.view.lon[0]),2)});
  });
  items.forEach(function(it){ it.d=pathOf(it.rings); });
  // 填充 + 交互。色块与描边都不透明, 半透明交给整个图层 (CSS #gpolity{opacity})
  // —— 逐块半透明时相邻色块的同色描边会两两叠加, 每条国界都压出一道深色重影,
  // 三国交界处更结成斑点; 整层合成一次则无论怎么叠都只上一次色。
  items.forEach(function(it){
    var g=it.fr.g?' g'+it.fr.g:'';
    var shapes=[];
    if(it.dot) shapes.push(el('circle',{cx:it.lab[0],cy:it.lab[1],fill:it.p.c,stroke:'#0a0804','class':'polity'},gLabel));
    else if(it.d){
      shapes.push(el('path',{d:it.d,fill:it.p.c,stroke:it.p.c,'stroke-width':1.1,'stroke-linejoin':'round','class':'polity'+g},gPolity.land));
      el('path',{d:it.d,'class':'polity-border'+g},gBorder.land);
    }
    if(it.isles.length) shapes.push(el('path',{d:it.isles.map(function(s){return s.d;}).join(''),fill:it.p.c,'class':'polity'},gPolity.isle));
    shapes.forEach(function(path){
      path.p=it.p;
      path.addEventListener('pointerenter',function(e){ showTip(path,e.clientX,e.clientY); });
      path.addEventListener('pointermove',function(e){ moveTip(e.clientX,e.clientY); });
      path.addEventListener('pointerleave',function(){ if(tip&&tip.node===path) hideTip(); });
      path.addEventListener('click',function(e){
        if(document.getElementById('map')._movedRef()) return;
        e.stopPropagation(); hideTip(); openCard(it.p);
      });
    });
  });
  disputed={};
  // 拉锯/占领重叠区条纹 (仅数据 ov:1 标记的政权参与)
  stripes.forEach(function(s){
    var who=(s.all||[s.a,s.b]).map(function(ix){ return items[ix].p; });
    var w=Math.max(0.5,Math.min(7,Math.sqrt(s.isle?s.isle.area:s.area)/2/who.length));      // 条宽: 小岛、小片上也要看得见各方颜色
    w=+w.toFixed(1);
    var pid='pat_'+who.map(function(p){ return p.id; }).join('_')+'_'+w*10;
    if(!document.getElementById(pid)){
      var pat=el('pattern',{id:pid,'class':'dyn',width:w*who.length,height:w*who.length,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs);
      who.forEach(function(p,k){ el('rect',{x:w*k,y:0,width:w,height:w*who.length,fill:p.c},pat); });
    }
    el('path',{d:s.isle?s.isle.d:pathOf(s.rings),fill:'url(#'+pid+')','fill-opacity':0.96,'class':'noptr'},s.isle?gStripe.isle:gStripe.land);
    if(R.id!=='china'&&isDispute(s,items)) outline(s,who);
  });
  // 争议地之内的停火线、控制线 (疆界帧上的 line): 同色细虚线
  if(R.id!=='china') items.forEach(function(it){ (it.fr.line||[]).forEach(function(l){
    el('path',{d:'M'+l.map(function(q){ return PX(q[0]).toFixed(2)+' '+PY(q[1]).toFixed(2); }).join('L'),'class':'dispute','stroke-dasharray':'1.2 0.9'},gDispute.land);
  }); });
  // 标签: 落在疆域"最深处"(见 refineItems 第12步), 大者在前; 字号与避让见 layoutLabels
  items.forEach(function(it){ stay(it,items); });
  labels=items.filter(function(it){ return it.lab; }).sort(function(a,b){ return (b.labA||0)-(a.labA||0); }).map(function(it){
    var L={it:it, t:el('text',{x:it.lab[0],'class':'plabel'},gLabel), sub:el('text',{x:it.lab[0],'class':'plabel sub'},gLabel)};
    var was=spot[it.p.id]||(spot[it.p.id]={}), name=N(it.p,1); L.sub.textContent=N(it.p); L.was=was;
    L.full=L.sub.textContent!==name;
    L.lines=[[name]].concat(twoLines(name)); L.room=1e9;
    L.x=it.lab[0];
    if(!CJK.test(name)){                                       // 字母文字居于境内一段的正中; 前一幅图的位置两边仍宽敞者不动
      var s=chord(it), old=2*Math.min(was.x-s[0],s[1]-was.x);
      L.room=s[1]-s[0]; L.x=(s[0]+s[1])/2;
      if(old>0.7*L.room){ L.room=old; L.x=was.x; }
      L.t.setAttribute('x',L.x); L.sub.setAttribute('x',L.x);
    }
    was.x=L.x; was.lab=it.lab;
    return L;
  });
  layoutLabels();
  if(tip){                                                   // 色块已换新: 指针下面的那块接着亮, 提示随之更新, 免得播放时闪动
    var under=document.elementFromPoint(tip.x,tip.y);
    if(under&&under.p) showTip(under,tip.x,tip.y); else hideTip();
  }
  return act;
}
// 边界稍动, "最深处"便可能换到别省, 国号随之来回跳动。故前一幅图的位置仍在境内, 且四周仍容得下国号时, 国号留在原处
var spot={};                                                 // 政权id → 前一幅图中的位置, 国号与全称是否可见, 行数
function stay(it,items){
  var was=spot[it.p.id], q=was&&was.lab;
  if(!q||!it.lab||!it.labD) return;
  var here=edges(it,q[0],q[1]), near=here.near;
  if(!here.odd) return;
  // 条纹处归叠在上面的一方标注 (见 refineItems 第11步末)
  for(var i=0;i<items.length;i++) if(items[i]!==it&&items[i].fr.ov&&!edges(items[i],it.lab[0],it.lab[1]).odd){
    var e=edges(items[i],q[0],q[1]);
    if(e.odd) return;
    near=Math.min(near,e.near);
  }
  if(near>=Math.min(0.55*it.labR,30*perPx())){ it.lab=q; it.labR=Math.min(near,it.labR); }
}
// 一点离该国边界多远, 以及是否在境内 (odd)
function edges(it,x,y){
  var near=1e9, odd=false;
  it.rings.forEach(function(g){
    for(var i=0,j=g.length-1;i<g.length;j=i++){
      var ax=PX(g[j][0]), ay=PY(g[j][1]), bx=PX(g[i][0])-ax, by=PY(g[i][1])-ay;
      if((ay>y)!==(ay+by>y)&&x<ax+(y-ay)/by*bx) odd=!odd;
      var u=Math.min(1,Math.max(0,((x-ax)*bx+(y-ay)*by)/(bx*bx+by*by||1)));
      near=Math.min(near,Math.hypot(ax+u*bx-x,ay+u*by-y));
    }
  });
  return {near:near, odd:odd};
}
// 今日的主权争议: 条纹之外再描一圈浅色长虚线 (中国图照旧只用条纹)。由数据 dis 标记, 写在疆界帧或岛屿的归属记录上:
// dis:1 该帧的条纹全是争议地; dis:['政权id',…] 只有与所列政权重叠的条纹是
var disputed={};                                             // 此刻图上的争议各方, 详情卡据此加一句说明
function isDispute(s,items){
  var all=s.all||[s.a,s.b];
  return all.some(function(ix){
    var it=items[ix], d=it.fr.dis;
    if(s.isle) d=it.isl.filter(function(o){ return o.id===s.isle.id&&o.h.dis; }).length;
    return d&&(!d.some||d.some(function(id){ return all.some(function(j){ return items[j].p.id===id; }); }));
  });
}
function outline(s,who){
  who.forEach(function(p){ disputed[p.id]=1; });
  var L=+Math.min(7,Math.max(2.5,Math.sqrt(s.isle?s.isle.area:s.area)/3)).toFixed(1), look={'class':'dispute','stroke-dasharray':L+' '+(L*0.55).toFixed(1)};
  function line(d,parent,clip){ look.d=d; if(clip) look['clip-path']=clip; el('path',look,parent); }
  if(s.isle) return line(s.isle.d,gDispute.isle);
  var d=pathOf(s.rings);
  line(d,gDispute.land);
  // 条纹在海上的边被岸线剪去, 故另描该片之内的海岸
  var id='dis_'+defs.childNodes.length, box=[1e9,1e9,-1e9,-1e9], shore='';
  s.rings.forEach(function(g){ g.forEach(function(q){ box=[Math.min(box[0],q[0]),Math.min(box[1],q[1]),Math.max(box[2],q[0]),Math.max(box[3],q[1])]; }); });
  function near(q){ return q[0]>=box[0]&&q[0]<=box[2]&&q[1]>=box[1]&&q[1]<=box[3]; }
  BASEMAP.land.forEach(function(g){
    for(var i=1,pen=false;i<g.length;i++){
      var on=near(g[i-1])||near(g[i]);
      if(on) shore+=(pen?'':'M'+PX(g[i-1][0]).toFixed(2)+' '+PY(g[i-1][1]).toFixed(2))+'L'+PX(g[i][0]).toFixed(2)+' '+PY(g[i][1]).toFixed(2);
      pen=on;
    }
  });
  if(shore){ el('path',{d:d},el('clipPath',{id:id,'class':'dyn'},defs)); line(shore,gDispute.isle,'url(#'+id+')'); }
}
// 文字宽度 (以字号为单位)。汉字按整字计, 其余文字实测
var CJK=/[\u3400-\u9fff]/, ruler=document.createElement('canvas').getContext('2d'), widths={};
function em(s){
  if(CJK.test(s)) return s.length;
  if(!widths[s]){
    ruler.font='700 100px '+getComputedStyle(document.body).fontFamily;
    widths[s]=ruler.measureText(s).width/100;
  }
  return widths[s];
}
// 长名在最居中的空格处分为两行
function twoLines(s){
  var cut=-1;
  if(s.length>8&&!CJK.test(s)) for(var i=1;i<s.length-1;i++) if(s[i]===' '&&(cut<0||Math.abs(i-s.length/2)<Math.abs(cut-s.length/2))) cut=i;
  return cut<0?[]:[[s.slice(0,cut),s.slice(cut+1)]];
}
// 过标签落点的水平线在该国境内的左右两端
function chord(it){
  var x=it.lab[0], y=it.lab[1], l=x-it.labR, r=x+it.labR, xs=[];
  it.rings.forEach(function(g){
    for(var i=0,j=g.length-1;i<g.length;j=i++){
      var ay=PY(g[j][1]), by=PY(g[i][1]);
      if((ay>y)!==(by>y)) xs.push(PX(g[j][0])+(y-ay)/(by-ay)*(PX(g[i][0])-PX(g[j][0])));
    }
  });
  xs.sort(function(a,b){ return a-b; });
  for(var i=0;i+1<xs.length;i+=2) if(xs[i]<=x&&xs[i+1]>=x) return [xs[i],xs[i+1]];
  return [l,r];
}
function inside(it,x,y){                                    // 投影点是否在该国境内
  return it.rings.reduce(function(c,g){
    for(var i=0,j=g.length-1;i<g.length;j=i++){
      var ay=PY(g[j][1]), by=PY(g[i][1]);
      if((ay>y)!==(by>y)&&x<PX(g[j][0])+(y-ay)/(by-ay)*(PX(g[i][0])-PX(g[j][0]))) c=!c;
    }
    return c;
  },false);
}
// 新五图: 落点被占的字在本国境内另找位置, 依次试上下左右 (以字高计); 华夏图只上下挪小字
var SHIFT=[[0,-1],[0,1],[0,-2],[0,2],[-1.5,0],[1.5,0],[0,-3],[0,3],[-3,0],[3,0],[-1.5,-2],[1.5,-2],[-1.5,2],[1.5,2]];
// 字号受面积、内切半径与名称宽度约束, 在屏幕上不小于10、不大于46 (字母文字30); 与更大的标签相碰者隐去, 国号先于全称, 放大地图后再现
var labels=[];
function layoutLabels(){
  var k=perPx()*Math.max(1,1/fit), placed=[];            // 大屏上字随图放大
  // on: 前一幅图中可见。隐去的字要多出一成余地才再现, 免得忽隐忽现
  function put(node,lines,x,y,fs,gap,on,x0){                 // x0: 节点自带的横坐标
    var w=Math.max.apply(0,lines.map(function(s){ return em(s)*fs+(CJK.test(s)?s.length*gap*k:0); }))/2, h=fs*0.55*lines.length;
    if(x0===undefined) x0=x;
    var dx=Math.min(W-w-3*k,Math.max(w+3*k,x))-x0, dy=Math.min(H-h,Math.max(h,y))-y;      // 图边的字挪进图框
    x=x0+dx; y+=dy; node.setAttribute('transform','translate('+dx+' '+dy+')');
    var u=on===false?1.1:1, hit=placed.some(function(b){ return Math.abs(b.x-x)<(b.w+w)*u&&Math.abs(b.y-y)<(b.h+h)*u; });
    node.setAttribute('visibility',hit?'hidden':'visible'); node.setAttribute('y',y-dy); node.setAttribute('font-size',fs);
    if(!hit) placed.push({x:x,y:y,w:w,h:h});
    return !hit;
  }
  gLabel.style.setProperty('--k',k);
  function rank(L){ return (L.it.labA||0)*(L.was.on?2:1); }                    // 大者先排, 大小相近时已在图上者先排
  labels.sort(function(a,b){ return rank(b)-rank(a); });
  labels.forEach(function(L){
    var it=L.it, best=0, lines;
    L.lines.forEach(function(ls){                                              // 一行或两行, 取字大者
      var wide=Math.max.apply(0,ls.map(em));
      var fs=Math.min((CJK.test(ls[0])?46:30)*k,Math.sqrt(it.labA||0)/3.2,(it.labR||0)*1.7/(ls.length>1?1.3:1),wide>1?L.room*0.85/wide:1e9);
      if(!lines||fs>best*(L.was.n===ls.length?0.95:L.was.n?1.15:1.05)){ best=fs; lines=ls; }
    });
    best=Math.max(10*k,best);
    if(L.now!==lines){
      L.now=lines; L.t.textContent='';
      lines.forEach(function(s,i){ el('tspan',lines.length>1?{x:L.x,dy:i?'1.1em':'-.55em'}:{},L.t).textContent=s; });
    }
    L.was.n=lines.length;
    var y=it.lab[1]-(it.dot?9*k:0), old=L.was.d||[0,0], at=[[0,0]];
    if(R.id!=='china') at=[old,[0,0]].concat(SHIFT).filter(function(d){ return !d[0]&&!d[1]||inside(it,L.x+d[0]*best,y+d[1]*best); });
    else if(L.was.on&&best<=12*k) at=[old,[0,0],[0,-1],[0,1]];                 // 已在图上的小字被挤时, 先上下挪一个字的距离, 挪不开才隐去
    L.fs=at.some(function(d){ L.was.d=d; return put(L.t,lines,L.x+d[0]*best,y+d[1]*best,best,1,L.was.on,L.x); })?best:0;
    L.was.on=!!L.fs;
  });
  labels.forEach(function(L){                                                  // 全称后排, 不挤掉别国的国号
    var it=L.it, fs=L.fs, s=L.sub.textContent, size=Math.max(9*k,fs*0.3);
    var fits=fs>(L.was.sub?15:17)*k&&L.full&&em(s)*size<=L.room;
    if(!fits) L.sub.setAttribute('visibility','hidden');
    L.was.sub=fits&&put(L.sub,[s],L.x+L.was.d[0]*fs,it.lab[1]+fs*(L.was.d[1]+0.23+0.55*L.now.length),size,2,L.was.sub,L.x);
  });
}

/* ---------- 提示框 ---------- */
function lifeText(p){ return fmtRange(p.f,p.t)+(extant(p)?'':' · '+T('lasted',{d:durText(p.f,p.t)})); }
var tip=null;                                                // 指针所指的色块及其位置
function showTip(node,x,y){
  hideTip();
  var p=node.p; tip={node:node}; node.classList.add('lit');
  tooltip.innerHTML='<b>'+esc(N(p))+'</b><span>'+lifeText(p)+'</span><i>'+T('tip.click')+'</i>';
  tooltip.style.display='block'; moveTip(x,y);
}
function moveTip(x,y){ if(!tip) return; tip.x=x; tip.y=y; tooltip.style.left=(x+14)+'px'; tooltip.style.top=(y+14)+'px'; }
function hideTip(){ tooltip.style.display='none'; if(tip) tip.node.classList.remove('lit'); tip=null; }

/* ---------- 政权详情卡 ---------- */
// 色标: 汉字简称写在格内, 其他语言的简称放不下, 只留颜色 (名称就在旁边)
function chip(p){ var s=N(p,1); return '<span class="chip" style="background:'+p.c+'">'+(CJK.test(s)&&s.length<3?esc(s):'')+'</span>'; }
var cardFrame=null;                                          // 详情卡所写的疆界帧
function openCard(p){
  state.sel=p.id;
  var fr=cardFrame=B.frameAt(p,state.t);
  var c=document.getElementById('card');
  var pop=(p.pop||[]).map(function(x){
    return '<tr><td>'+fmtY(x[0])+'</td><td>'+esc(D(x[1]))+'</td></tr>';
  }).join('');
  var isl=B.islesOf(p.id,state.t);
  var ids=isl.reduce(function(a,o){ return a.concat(o.h.srcs); },(p.srcs||[]).concat(fr&&fr.srcs||[]));
  var srcs=ids.filter(function(id,i){ return ids.indexOf(id)===i; }).map(function(id){
    var s=SOURCES.find(function(s){return s.id===id;});
    return s?'<li>'+esc(D(s.zh))+'</li>':'';
  }).join('');
  function h3(k){ return '<h3>'+T('card.'+k)+'</h3>'; }
  c.innerHTML=
    '<div class="card-head" style="border-color:'+p.c+'">'+
      chip(p)+'<div><h2>'+esc(N(p))+'</h2><p>'+lifeText(p)+'</p></div>'+
      '<button class="x" id="cardx">✕</button></div>'+
    '<div class="card-body">'+
      '<dl>'+['cap','fdr','lr'].map(function(k){ return '<dt>'+T('card.'+k)+'</dt><dd>'+esc(D(p[k])||'—')+'</dd>'; }).join('')+'</dl>'+
      (pop?h3('pop')+'<table class="pop">'+pop+'</table>':'')+
      (p.note?h3('note')+'<p class="note">'+esc(D(p.note))+'</p>':'')+
      (fr&&fr.g?h3('basis')+'<p class="note">'+T('grade',{g:fr.g})+' · '+T('grade.'+fr.g)+(fr.note?T('stop')+esc(D(fr.note)):'')+'</p>':'')+
      (disputed[p.id]?'<p class="note"><span class="dispute-demo"></span> '+T('card.dispute')+'</p>':'')+
      (isl.length?h3('isles')+'<ul class="srcs">'+isl.map(function(o){
        return '<li><b>'+esc(D(o.n))+'</b> '+fmtRange(o.h.f,o.h.t)+' · '+T('grade',{g:o.h.g})+(o.h.ov?' · '+T('contested'):'')+(o.h.note?'<br>'+esc(D(o.h.note)):'')+'</li>';
      }).join('')+'</ul>':'')+
      (srcs?h3('srcs')+'<ul class="srcs">'+srcs+'</ul>':'')+
      '<button class="linkbtn" onclick="document.getElementById(\'srcbtn\').click()">'+T('card.all')+'</button>'+
    '</div>';
  c.style.display='flex';
  document.getElementById('cardx').onclick=closeCard;
}
function closeCard(){ document.getElementById('card').style.display='none'; state.sel=null; }

/* ---------- 浮动面板 (帝王 / 政权) ---------- */
var panelTab='emp';
function buildPanel(){
  var p=document.getElementById('panel');
  p.innerHTML='<div class="phead" id="phead"><span class="grip">⣿</span>'+
    '<div class="tabs"><button id="tab-emp" class="on">'+T('tab.emp')+'</button><button id="tab-dyn">'+T('tab.dyn')+'</button></div>'+
    '<button class="mini" id="pfold" title="'+T('fold')+'">—</button></div>'+
    '<div class="pbody" id="pbody"></div>';
  document.getElementById('tab-emp').onclick=function(){setTab('emp');};
  document.getElementById('tab-dyn').onclick=function(){setTab('dyn');};
  var fold=document.getElementById('pfold');
  fold.onclick=function(){
    var shut=p.classList.toggle('folded');
    fold.textContent=shut?'+':'—';
  };
  if(window.innerWidth<=600) fold.onclick();      // 手机上先收起, 让出地图
  // 拖动
  var head=document.getElementById('phead'), sx=0,sy=0,ox=0,oy=0,drag=false;
  head.addEventListener('pointerdown',function(e){
    if(e.target.tagName==='BUTTON')return;
    drag=true; sx=e.clientX; sy=e.clientY;
    var r=p.getBoundingClientRect(); ox=r.left; oy=r.top;
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener('pointermove',function(e){
    if(!drag)return;
    var x=Math.min(window.innerWidth-120,Math.max(4,ox+e.clientX-sx));
    var y=Math.min(window.innerHeight-80,Math.max(4,oy+e.clientY-sy));
    p.style.left=x+'px'; p.style.top=y+'px'; p.style.right='auto';
  });
  head.addEventListener('pointerup',function(){drag=false;});
}
function setTab(t){
  panelTab=t;
  document.getElementById('tab-emp').className=t==='emp'?'on':'';
  document.getElementById('tab-dyn').className=t==='dyn'?'on':'';
  renderPanel(true);
}
function eraAt(emp,t){
  if(!emp.e||!emp.e.length)return null;
  var cur=null;
  emp.e.forEach(function(x){ if(t>=x[1])cur=x; });
  return cur;
}
function avatarSVG(emp,color){
  var ch=D(emp.n||emp.t,lineOf(emp)).replace(/[·(].*$/,''); ch=ch.charAt(CJK.test(ch)?ch.length-1:0);      // 汉字取末字, 其他取首字母
  return '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="'+color+'"/>'+
    '<circle cx="22" cy="22" r="20" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6"/>'+
    '<text x="22" y="29" text-anchor="middle" font-size="20" fill="#fff" font-weight="700">'+esc(ch)+'</text></svg>';
}
// 君主世系: 同一政权内可有数系 (天皇、将军), 以 ln 区分
function lineOf(e){ return e.ln||[].concat(e.y)[0]; }
var lastPanelKey='';
function renderPanel(force){
  var act=activeList(state.t);
  var body=document.getElementById('pbody');
  if(panelTab==='emp'){
    var ids={}; act.forEach(function(a){ids[a.p.id]=a.p;});
    var rows=[];
    EMPERORS.forEach(function(emp,idx){
      if(!(state.t>=emp.rf && state.t<emp.rt)) return;
      var home=[].concat(emp.y).filter(function(y){ return ids[y]; })[0];     // 天皇历经数个政权, y 为数组
      if(home) rows.push({e:emp,i:idx,p:ids[home]});
    });
    var key='e'+rows.map(function(r){return r.i;}).join(',')+'~'+Math.round(state.t*12);
    if(!force && key===lastPanelKey)return; lastPanelKey=key;
    if(!rows.length){ body.innerHTML='<p class="empty">'+T('noRulers')+'</p>'; return; }
    body.innerHTML=rows.map(function(r){
      var e=r.e, era=eraAt(e,state.t);
      var pred=null,succ=null;
      for(var i=r.i-1;i>=0;i--) if(lineOf(EMPERORS[i])===lineOf(e)){pred=EMPERORS[i];break;}
      for(var j=r.i+1;j<EMPERORS.length;j++) if(lineOf(EMPERORS[j])===lineOf(e)){succ=EMPERORS[j];break;}
      var who=lineOf(e), age=e.b!=null?T('r.age',{n:Math.max(0,Math.floor(elapsed(e.b,state.t)))}):T('r.noBirth');
      var life=T('range',{a:e.b!=null?fmtY(yearOf(e.b)):'?', b:e.d!=null?fmtY(yearOf(e.d)):'?'});
      var reignYrs=elapsed(e.rf,state.t);
      var reignTxt=R.id!=='china'?T('r.since',{y:fmtY(yearOf(e.rf)),n:Math.floor(reignYrs)+1}):reignYrs<1?T('r.day',{n:Math.max(1,Math.ceil(reignYrs*365))}):T('r.year',{n:Math.ceil(reignYrs)});
      // 名讳、庙号、谥号、年号, 有则写
      var called=[['name',e.n!==e.t&&e.t.indexOf(e.n+',')!==0&&e.n],['temple',e.tm],['posthumous',e.sh]].filter(function(x){ return x[1]; })
        .map(function(x){ return T('r.'+x[0],{x:esc(D(x[1],who))}); }).join(' · ');
      return '<div class="emp">'+
        '<div class="eav">'+avatarSVG(e,r.p.c)+'</div>'+
        '<div class="einfo">'+
          '<div class="el1"><b>'+esc(D(e.t,who))+'</b><span class="dyntag" style="background:'+r.p.c+'">'+esc(N(r.p,1))+'</span></div>'+
          (called?'<div class="el2">'+called+'</div>':'')+
          '<div class="el2">'+(era?T('r.era',{x:esc(D(era[0],who)),n:Math.floor(elapsed(yearOf(era[1]),state.t))+1})+' · ':'')+reignTxt+'</div>'+
          '<div class="el2">'+life+' · '+age+'</div>'+
          '<div class="el3">'+(pred?T('r.prev',{x:esc(D(pred.t,who))}):T('r.first'))+' &nbsp; '+(succ?T('r.next',{x:esc(D(succ.t,who))}):T('r.last'))+'</div>'+
          (e.note?'<div class="enote">'+esc(D(e.note))+'</div>':'')+
        '</div></div>';
    }).join('');
  } else {
    var key2='d'+act.map(function(a){return a.p.id;}).join(',')+'~'+Math.round(state.t*4);
    if(!force && key2===lastPanelKey)return; lastPanelKey=key2;
    if(!act.length){ body.innerHTML='<p class="empty">'+T('noStates')+'</p>'; return; }
    body.innerHTML=act.map(function(a){
      var p=a.p;
      // 今日仍存的国家没有终点, 不画进度条, 也不写国祚所余
      var pct=((state.t-p.f)/(p.t-p.f)*100).toFixed(1);
      return '<div class="dyn-row" data-id="'+p.id+'">'+
        chip(p)+'<div class="dinfo"><div class="dl1"><b>'+esc(N(p))+'</b><span>'+T('range',{a:fmtY(yearOf(p.f)),b:extant(p)?T('present'):fmtY(yearOf(p.t))})+'</span></div>'+
        (extant(p)?'':'<div class="lifebar"><div class="lifefill" style="width:'+pct+'%;background:'+p.c+'"></div><div class="lifedot" style="inset-inline-start:'+pct+'%"></div></div>')+
        '<div class="dl2">'+T('elapsed',{d:durText(p.f,state.t)})+(extant(p)?'':' · '+T('left',{n:Math.round(100-pct)}))+'</div></div></div>';
    }).join('');
    Array.prototype.forEach.call(body.querySelectorAll('.dyn-row'),function(row){
      row.onclick=function(){
        var p=POLITIES.find(function(x){return x.id===row.dataset.id;});
        if(p)openCard(p);
      };
    });
  }
}

/* ---------- 时间轴 ---------- */
var ANCH=R.anchors;
function isFull(){ return state.lo===T0 && state.hi===T1; }
function valToPos(v){
  if(!isFull()) return (v-state.lo)/(state.hi-state.lo);
  for(var i=0;i<ANCH.length-1;i++){
    if(v<=ANCH[i+1][0]||i===ANCH.length-2){
      var a=ANCH[i],b=ANCH[i+1];
      return a[1]+(v-a[0])/(b[0]-a[0])*(b[1]-a[1]);
    }
  }
  return 1;
}
function posToVal(f){
  f=Math.min(1,Math.max(0,f));
  if(!isFull()) return state.lo+f*(state.hi-state.lo);
  for(var i=0;i<ANCH.length-1;i++){
    if(f<=ANCH[i+1][1]||i===ANCH.length-2){
      var a=ANCH[i],b=ANCH[i+1];
      return a[0]+(f-a[1])/(b[1]-a[1])*(b[0]-a[0]);
    }
  }
  return T1;
}
function tickStep(span){
  if(span>4000)return 1000; if(span>1600)return 500; if(span>700)return 200;
  if(span>280)return 100; if(span>130)return 50; if(span>55)return 20;
  if(span>26)return 10; if(span>11)return 5; if(span>4.5)return 2;
  if(span>2.2)return 1; if(span>0.45)return 1/12; return 1/365;
}
var tlCanvas, tlThumb, tlWrap;
function drawTimeline(){
  var r=tlWrap.getBoundingClientRect();
  var dpr=window.devicePixelRatio||1;
  tlCanvas.width=r.width*dpr; tlCanvas.height=54*dpr;
  tlCanvas.style.width=r.width+'px'; tlCanvas.style.height='54px';
  var ctx=tlCanvas.getContext('2d'); ctx.scale(dpr,dpr); ctx.direction=document.documentElement.dir;
  ctx.clearRect(0,0,r.width,54);
  var span=state.hi-state.lo;
  // 时期底色带 (全览时)
  if(isFull()){
    R.eras.forEach(function(b){
      var x0=valToPos(b[0])*r.width, x1=valToPos(b[1])*r.width;
      ctx.fillStyle=b[2]; ctx.fillRect(x0,26,x1-x0,14);
      ctx.fillStyle='rgba(255,240,210,.75)'; ctx.font='10px sans-serif'; ctx.textAlign='center';
      if(x1-x0>Math.max(34,ctx.measureText(D(b[3])).width+4)) ctx.fillText(D(b[3]),(x0+x1)/2,36.5);
    });
  } else {
    ctx.fillStyle='rgba(160,140,90,.18)'; ctx.fillRect(0,26,r.width,14);
  }
  // 刻度
  var step=tickStep(span);
  var v0=Math.ceil(state.lo/step)*step;
  ctx.strokeStyle='rgba(220,200,150,.5)'; ctx.fillStyle='rgba(235,220,180,.9)';
  ctx.font='10px sans-serif'; ctx.textAlign='center';
  var lastX=-100, lastW=0;
  for(var v=v0;v<=state.hi+1e-9;v+=step){
    if(step<=1 && v>-1e-9 && v<1-1e-6) continue;      // 无公元0年
    var x=valToPos(v)*r.width;
    ctx.beginPath(); ctx.moveTo(x,18); ctx.lineTo(x,26); ctx.stroke();
    if(x-lastX>42){
      var lab, wide;
      if(step>=1) lab=T(v<0?'tickBCE':'tick',{n:Math.round(Math.abs(v))||1});
      else if(step>=1/12-1e-9){ var o=ymd(v+1e-6); lab=o.m===1?fmtY(o.y):I18N.date(o.y,o.m,0,'tick'); }
      else { var o2=ymd(v+1e-6); lab=I18N.date(o2.y,o2.m,o2.d,'tick'); }
      wide=ctx.measureText(lab).width;
      x=Math.min(r.width-wide/2,Math.max(wide/2,x));                                // 两端的字不出界
      if(x-lastX>(wide+lastW)/2+3){ ctx.fillText(lab,x,14); lastX=x; lastW=wide; }
    }
  }
  // 缩放窗口指示与按钮状态
  document.getElementById('tl-range').textContent=
    isFull() ? '' : fmtDate(state.lo,span)+' ~ '+fmtDate(state.hi,span);
  document.getElementById('tl-in').disabled=span<=0.03;
  document.getElementById('tl-out').disabled=isFull();
  document.getElementById('tl-reset').disabled=isFull();
  positionThumb();
  updateHeader(!window.WORLD||WORLD.ready(state.t));
}
function positionThumb(){
  var r=tlWrap.getBoundingClientRect();
  tlThumb.style.left=(valToPos(state.t)*r.width)+'px';
}
function setT(t){
  state.t=skipYear0(Math.min(T1-0.0001,Math.max(T0,t)),state.t);
  positionThumb();
  refresh();
}
// 按当前时刻重绘。分时期载入数据的分区 (js/world.js), 数据未到时保留上一幅图, 到后再绘
function refresh(){
  var ready=!window.WORLD||WORLD.ready(state.t);
  document.getElementById('loading').hidden=ready;
  updateHeader(ready);
  if(!ready){
    WORLD.need(state.t,function(){ if(WORLD.ready(state.t)){ lastKey=lastPanelKey=''; refresh(); } });
    return;
  }
  renderMap(); renderPanel();
  // 详情卡: 所依据的疆界帧已换则重写 (保留滚动位置), 政权已消亡则关闭
  if(state.sel){
    var p=POLITIES.find(function(x){return x.id===state.sel;});
    if(p&&(state.t<p.f||state.t>=p.t)) closeCard();
    else if(p&&B.frameAt(p,state.t)!==cardFrame){
      var top=document.querySelector('.card-body').scrollTop;
      openCard(p); document.querySelector('.card-body').scrollTop=top;
    }
  }
}
function zoomTimeline(center){
  var span=state.hi-state.lo;
  if(span<=0.03) return false;
  var ns=Math.max(0.03, span/6);
  // 全览首次缩放取800年窗口以获得舒适密度
  if(isFull()) ns=800;
  var lo=center-ns/2, hi=center+ns/2;
  if(lo<T0){lo=T0;hi=T0+ns;} if(hi>T1){hi=T1;lo=T1-ns;}
  state.zoomStack.push([state.lo,state.hi]);
  state.lo=lo; state.hi=hi;
  drawTimeline();
  flashZoom();
  return true;
}
function resetZoom(){
  state.zoomStack=[]; state.lo=T0; state.hi=T1; drawTimeline();
}
function zoomOutOnce(){
  var prev=state.zoomStack.pop();
  if(prev){ state.lo=prev[0]; state.hi=prev[1]; } else { state.lo=T0; state.hi=T1; }
  drawTimeline();
}
function flashZoom(){
  tlWrap.classList.add('zooming');
  setTimeout(function(){tlWrap.classList.remove('zooming');},350);
}
function initTimeline(){
  tlWrap=document.getElementById('tl-track');
  tlCanvas=document.getElementById('tl-canvas');
  tlThumb=document.getElementById('tl-thumb');
  var isDown=false;
  function evPos(e){
    var r=tlWrap.getBoundingClientRect();
    return (e.clientX-r.left)/r.width;
  }
  tlWrap.addEventListener('pointerdown',function(e){
    isDown=true;
    tlWrap.setPointerCapture(e.pointerId);
    setT(posToVal(evPos(e)));
  });
  tlWrap.addEventListener('pointermove',function(e){
    if(!isDown)return;
    setT(posToVal(evPos(e)));
  });
  function up(){ isDown=false; }
  tlWrap.addEventListener('pointerup',up);
  tlWrap.addEventListener('pointercancel',up);
  document.getElementById('tl-in').onclick=function(){ zoomTimeline(state.t); };
  document.getElementById('tl-reset').onclick=resetZoom;
  document.getElementById('tl-out').onclick=zoomOutOnce;
  window.addEventListener('resize',function(){ if(!touched) fitView(); drawTimeline(); });
  window.addEventListener('keydown',function(e){
    if(/INPUT|SELECT/.test(e.target.tagName))return;
    var span=state.hi-state.lo;
    if(e.key==='ArrowLeft'){ setT(state.t-span/400); e.preventDefault(); }
    if(e.key==='ArrowRight'){ setT(state.t+span/400); e.preventDefault(); }
    if(e.key===' '){ togglePlay(); e.preventDefault(); }
  });
}

/* ---------- 播放 ---------- */
var rafId=null,lastTs=0;
function togglePlay(){
  state.playing=!state.playing;
  document.getElementById('playbtn').textContent=state.playing?'⏸':'▶';
  if(state.playing){ lastTs=0; rafId=requestAnimationFrame(tick); }
  else if(rafId) cancelAnimationFrame(rafId);
}
function tick(ts){
  if(!state.playing)return;
  if(lastTs){
    var dt=(ts-lastTs)/1000;
    var span=state.hi-state.lo;
    var rate=isFull()? 40 : span/18;   // 年/秒
    var nt=state.t+dt*rate*state.speed;
    if(nt>=T1-0.001){ nt=T1-0.001; togglePlay(); }
    setT(nt);
  }
  lastTs=ts;
  rafId=requestAnimationFrame(tick);
}

/* ---------- 顶栏 ---------- */
function updateHeader(ready){
  var span=state.hi-state.lo;
  document.getElementById('bigdate').textContent=fmtDate(state.t,span);
  if(!ready) return;
  var act=activeList(state.t);
  var main=act.filter(function(a){return a.p.tp==='c';}).map(function(a){return N(a.p);});
  var era=document.getElementById('eraline');
  var age=window.WORLD&&R.eras.filter(function(e){ return state.t>=e[0]&&state.t<e[1]; })[0];      // 没有"中原主线"的分区写时期名
  era.textContent = age? D(age[3]) : main.length? main.join(' · ') : (act.length?T('andOthers',{name:N(act[0].p)}):'—');
}

/* ---------- 弹窗: 来源、帮助 ---------- */
function dialog(id,btn,title,fill){
  var m=document.getElementById(id);
  function shut(){ m.style.display='none'; }
  document.getElementById(btn).onclick=function(){
    m.innerHTML='<div class="mbox"><div class="mhead"><h2>'+T(title)+'</h2><button class="x" title="'+T('close')+'">✕</button></div><div class="mbody">'+fill()+'</div></div>';
    m.querySelector('.x').onclick=shut;
    m.style.display='flex';
  };
  m.addEventListener('click',function(e){ if(e.target===m)shut(); });
}
function buildDialogs(){
  dialog('modal','srcbtn','src.title',function(){
    var notes=R.notes||(R.id==='china'?SOURCE_NOTES:[]);      // 精度说明: 各分区写在自己的设置里, 中国图的在 data/sources.js
    return (notes.length?'<h3>'+T('src.notes')+'</h3><ul class="notes">'+notes.map(function(n){ return '<li>'+esc(D(n))+'</li>'; }).join('')+'</ul>':'')+
      '<h3>'+T('src.list')+'</h3><ul class="srclist">'+SOURCES.map(function(s){
        return '<li><b>'+esc(D(s.zh))+'</b><p>'+esc(D(s.detail))+'</p>'+(s.url?'<a dir="ltr" href="'+s.url+'" target="_blank" rel="noopener">'+esc(s.url)+'</a>':'')+'</li>';
      }).join('')+'</ul>';
  });
  dialog('helpmodal','helpbtn','help.title',function(){
    return T('help').map(function(part){
      return '<h3>'+part[0]+'</h3><ul class="hlist">'+part[1].map(function(s){ return typeof s==='string'?s:s[R.id]||R.id!=='china'&&s.other; }).filter(Boolean)
        .map(function(s){ return '<li>'+s+'</li>'; }).join('')+'</ul>';
    }).join('');
  });
}
// 页面骨架上的文字, 以及语言选单
function fillPage(){
  var each=function(q,fn){ Array.prototype.forEach.call(document.querySelectorAll(q),fn); };
  each('[data-t]',function(e){ e.textContent=T(e.dataset.t); });
  each('[data-tip]',function(e){ e.title=T(e.dataset.tip); e.setAttribute('aria-label',e.title); });
  var title=T('title.'+R.id), from=T(T0<0?'tickBCE':'tick',{n:Math.abs(T0)});
  document.title=T('pageTitle',{title:title});
  document.querySelector('#brand b').textContent=title;
  document.querySelector('#brand span').textContent=T('tagline',{from:from});
  document.getElementById('home').href='index.html?lang='+I18N.lang;
  var sel=document.getElementById('lang');
  for(var l in I18N.langs) sel.add(new Option(I18N.langs[l],l,false,l===I18N.lang));
  sel.onchange=function(){ I18N.change(sel.value,{r:R.id, t:+state.t.toFixed(5), s:state.sel}); };
}

/* ---------- 启动 ---------- */
function init(){
  fillPage();
  buildMap();
  buildPanel();
  fitView();
  buildDialogs();
  initTimeline();
  document.getElementById('playbtn').onclick=togglePlay;
  document.getElementById('speed').onchange=function(){ state.speed=parseFloat(this.value); };
  document.getElementById('map').addEventListener('click',function(e){
    if(!e.target.classList.contains('polity')) closeCard();
  });
  drawTimeline();
  var q=new URLSearchParams(location.search), h=parseFloat(q.get('t')||location.hash.slice(1));
  setT(isFinite(h)?h:R.start);   // 可用 ?t=年份 或 #年份 直达; ?s=政权id 打开其详情
  function show(){
    var p=POLITIES.find(function(x){ return x.id===q.get('s')&&state.t>=x.f&&state.t<x.t; });
    if(p) openCard(p);
  }
  if(window.WORLD&&q.get('s')) WORLD.need(state.t,show); else show();      // 分时期载入的地图要等数据到齐
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
else init();
})();
