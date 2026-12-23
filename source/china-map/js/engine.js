/* ============================================================
   历史疆域时间地图 —— 界面引擎
   (无依赖, 纯 SVG/DOM; 数据见 data/*.js, 分区设置见 regions/*.js, 疆界算法见 borders.js)
   ============================================================ */
(function(){
'use strict';

/* ---------- 时间工具 ---------- */
var R=window.REGION, B=Borders(R,BASEMAP,ISLANDS);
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
function fmtY(y){ return y<0 ? '前'+(-y)+'年' : (y||1)+'年'; }
// 公元前1年之后就是公元1年: 数轴上的 [0,1) 不存在。跨越它的时长要减一年,
// 时间轴走进这一段时按行进方向跳到另一侧。
function elapsed(a,b){ return b-a-(a<0&&b>=1?1:0); }
function skipYear0(t,from){ return t>=0&&t<1 ? (t<from?-0.0001:1) : t; }
function fmtDate(t, span){
  var o=ymd(t);
  if(span===undefined) span=1e9;
  if(span>2.2) return fmtY(o.y);
  if(span>0.45) return fmtY(o.y)+' '+o.m+'月';
  return fmtY(o.y)+' '+o.m+'月'+o.d+'日';
}
function fmtRange(a,b){
  if(b-a<1.5){ var A=ymd(a),B=ymd(b); return fmtY(A.y)+A.m+'月'+A.d+'日 — '+fmtY(B.y)+B.m+'月'+B.d+'日'; }
  return fmtY(yearOf(a))+' — '+fmtY(yearOf(b));
}
function durText(a,b){
  var n=elapsed(a,b);
  if(n<0.02) return Math.max(1,Math.round(n*365))+'天';
  if(n<1) return Math.round(n*12)+'个月';
  return Math.round(n)+'年';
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
var svg, defs, gBase, gPolity, gStripe, gBorder, gLabel, tooltip;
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
  gLabel=el('g',{'class':'noptr'},svg);
  tooltip=div('tooltip',document.body); tooltip.style.display='none';
  initPanZoom(wrap);
}

/* ---------- 地图平移缩放 ---------- */
function applyVB(){ svg.setAttribute('viewBox',state.vb.join(' ')); }
function initPanZoom(wrap){
  var dragging=false,moved=false,px=0,py=0;
  wrap.addEventListener('pointerdown',function(e){
    if(e.target.closest('.panel,.card,.modal'))return;
    dragging=true;moved=false;px=e.clientX;py=e.clientY;
  });
  window.addEventListener('pointermove',function(e){
    if(!dragging)return;
    var dx=e.clientX-px, dy=e.clientY-py;
    if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
    if(moved){
      var r=wrap.getBoundingClientRect();
      var k=state.vb[2]/r.width;
      state.vb[0]-=dx*k; state.vb[1]-=dy*k; applyVB();
      px=e.clientX;py=e.clientY;
    }
  });
  window.addEventListener('pointerup',function(){ dragging=false; setTimeout(function(){moved=false;},0); });
  wrap.addEventListener('wheel',function(e){
    e.preventDefault();
    var r=wrap.getBoundingClientRect();
    var mx=state.vb[0]+(e.clientX-r.left)/r.width*state.vb[2];
    var my=state.vb[1]+(e.clientY-r.top)/r.height*state.vb[3];
    var f=e.deltaY>0?1.18:1/1.18;
    var w=Math.min(Math.max(state.vb[2]*f,140),2600), h=w*H/W;
    state.vb=[mx-(mx-state.vb[0])*w/state.vb[2], my-(my-state.vb[1])*h/state.vb[3], w, h];
    applyVB();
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
  [gPolity,gStripe,gBorder].forEach(function(l){ l.land.innerHTML=l.isle.innerHTML=''; });
  gLabel.innerHTML='';
  // 清理旧 pattern/clip
  Array.prototype.slice.call(defs.querySelectorAll('.dyn')).forEach(function(n){n.remove();});

  var items=act;
  var stripes=B.refineItems(items);
  items.forEach(function(it){ it.d=pathOf(it.rings); });
  // 填充 + 交互。色块与描边都不透明, 半透明交给整个图层 (CSS #gpolity{opacity})
  // —— 逐块半透明时相邻色块的同色描边会两两叠加, 每条国界都压出一道深色重影,
  // 三国交界处更结成斑点; 整层合成一次则无论怎么叠都只上一次色。
  items.forEach(function(it){
    var g=it.fr.g?' g'+it.fr.g:'';
    var shapes=[];
    if(it.dot) shapes.push(el('circle',{cx:it.lab[0],cy:it.lab[1],r:3.2,fill:it.p.c,stroke:'#0a0804','stroke-width':0.8,'class':'polity'},gLabel));
    else if(it.d){
      shapes.push(el('path',{d:it.d,fill:it.p.c,stroke:it.p.c,'stroke-width':1.1,'stroke-linejoin':'round','class':'polity'+g},gPolity.land));
      el('path',{d:it.d,'class':'polity-border'+g},gBorder.land);
    }
    if(it.isles.length) shapes.push(el('path',{d:it.isles.map(function(s){return s.d;}).join(''),fill:it.p.c,'class':'polity'},gPolity.isle));
    shapes.forEach(function(path){
      path.addEventListener('pointerenter',function(e){ showTip(it.p,e); });
      path.addEventListener('pointermove',function(e){ moveTip(e); });
      path.addEventListener('pointerleave',function(){ hideTip(); });
      path.addEventListener('click',function(e){
        if(document.getElementById('map')._movedRef()) return;
        e.stopPropagation(); hideTip(); openCard(it.p);
      });
    });
  });
  // 拉锯/占领重叠区条纹 (仅数据 ov:1 标记的政权参与)
  stripes.forEach(function(s){
    var A=items[s.a], B=items[s.b];
    var pid='pat_'+A.p.id+'_'+B.p.id;
    if(!document.getElementById(pid)){
    var pat=el('pattern',{id:pid,'class':'dyn',width:14,height:14,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs);
    el('rect',{x:0,y:0,width:7,height:14,fill:A.p.c},pat);
    el('rect',{x:7,y:0,width:7,height:14,fill:B.p.c},pat);
    }
    el('path',{d:s.isle?s.isle.d:pathOf(s.rings),fill:'url(#'+pid+')','fill-opacity':0.96,'class':'noptr'},s.isle?gStripe.isle:gStripe.land);
  });
  // 标签: 落在疆域"最深处"(见 refineItems 第12步), 字号同时受面积与内切半径约束
  items.forEach(function(it){
    if(!it.lab) return;
    var fs=Math.max(10,Math.min(46,Math.sqrt(it.labA)/3.2,it.labR*1.7));
    var t=el('text',{x:it.lab[0],y:it.lab[1]-(it.dot?9:0),'class':'plabel','font-size':fs},gLabel);
    t.textContent=it.p.abbr;
    if(fs>17 && it.p.n!==it.p.abbr){
      var t2=el('text',{x:it.lab[0],y:it.lab[1]+fs*0.78,'class':'plabel sub','font-size':Math.max(9,fs*0.3)},gLabel);
      t2.textContent=it.p.n;
    }
  });
  return act;
}

/* ---------- 提示框 ---------- */
function showTip(p,e){
  tooltip.innerHTML='<b>'+esc(p.n)+'</b><span>'+fmtRange(p.f,p.t)+' · 存续'+durText(p.f,p.t)+'</span><i>点击查看详情</i>';
  tooltip.style.display='block'; moveTip(e);
}
function moveTip(e){ tooltip.style.left=(e.clientX+14)+'px'; tooltip.style.top=(e.clientY+14)+'px'; }
function hideTip(){ tooltip.style.display='none'; }

/* ---------- 政权详情卡 ---------- */
var GRADES={A:'条约、勘界或官方边界', B:'两种以上独立来源相符', C:'单一来源', D:'据遗址或文献推测'};
function openCard(p){
  state.sel=p.id;
  var fr=B.frameAt(p,state.t);
  var c=document.getElementById('card');
  var pop=(p.pop||[]).map(function(x){
    return '<tr><td>'+fmtY(x[0])+'</td><td>'+esc(x[1])+'</td></tr>';
  }).join('');
  var isl=B.islesOf(p.id,state.t);
  var ids=isl.reduce(function(a,o){ return a.concat(o.h.srcs); },(p.srcs||[]).concat(fr&&fr.srcs||[]));
  var srcs=ids.filter(function(id,i){ return ids.indexOf(id)===i; }).map(function(id){
    var s=SOURCES.find(function(s){return s.id===id;});
    return s?'<li>'+esc(s.zh)+'</li>':'';
  }).join('');
  c.innerHTML=
    '<div class="card-head" style="border-color:'+p.c+'">'+
      '<span class="chip" style="background:'+p.c+'">'+esc(p.abbr)+'</span>'+
      '<div><h2>'+esc(p.n)+'</h2><p>'+fmtRange(p.f,p.t)+' · 存续'+durText(p.f,p.t)+'</p></div>'+
      '<button class="x" id="cardx">✕</button></div>'+
    '<div class="card-body">'+
      '<dl>'+
      '<dt>都城</dt><dd>'+esc(p.cap||'—')+'</dd>'+
      '<dt>开创</dt><dd>'+esc(p.fdr||'—')+'</dd>'+
      '<dt>结局</dt><dd>'+esc(p.lr||'—')+'</dd>'+
      '</dl>'+
      (pop?'<h3>人口</h3><table class="pop">'+pop+'</table>':'')+
      (p.note?'<h3>概述</h3><p class="note">'+esc(p.note)+'</p>':'')+
      (fr&&fr.g?'<h3>此刻疆界的依据</h3><p class="note">'+fr.g+' 级 · '+GRADES[fr.g]+(fr.note?'。'+esc(fr.note):'')+'</p>':'')+
      (isl.length?'<h3>此刻据有的岛屿</h3><ul class="srcs">'+isl.map(function(o){
        return '<li><b>'+esc(o.n)+'</b> '+fmtRange(o.h.f,o.h.t)+' · '+o.h.g+' 级'+(o.h.ov?' · 争夺中':'')+(o.h.note?'<br>'+esc(o.h.note):'')+'</li>';
      }).join('')+'</ul>':'')+
      (srcs?'<h3>本条主要来源</h3><ul class="srcs">'+srcs+'</ul>':'')+
      '<button class="linkbtn" onclick="document.getElementById(\'srcbtn\').click()">查看全部来源与精度说明 →</button>'+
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
    '<div class="tabs"><button id="tab-emp" class="on">帝王</button><button id="tab-dyn">政权</button></div>'+
    '<button class="mini" id="pfold">—</button></div>'+
    '<div class="pbody" id="pbody"></div>';
  document.getElementById('tab-emp').onclick=function(){setTab('emp');};
  document.getElementById('tab-dyn').onclick=function(){setTab('dyn');};
  var folded=false;
  document.getElementById('pfold').onclick=function(){
    folded=!folded;
    document.getElementById('pbody').style.display=folded?'none':'block';
    this.textContent=folded?'+':'—';
  };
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
  var ch=emp.n.replace(/[·(].*$/,''); ch=ch.charAt(ch.length-1);
  return '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="'+color+'"/>'+
    '<circle cx="22" cy="22" r="20" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6"/>'+
    '<text x="22" y="29" text-anchor="middle" font-size="20" fill="#fff" font-family="Songti SC,STSong,serif" font-weight="700">'+esc(ch)+'</text></svg>';
}
var lastPanelKey='';
function renderPanel(force){
  var act=activeList(state.t);
  var body=document.getElementById('pbody');
  if(panelTab==='emp'){
    var ids={}; act.forEach(function(a){ids[a.p.id]=a.p;});
    var rows=[];
    EMPERORS.forEach(function(emp,idx){
      if(state.t>=emp.rf && state.t<emp.rt && ids[emp.y]) rows.push({e:emp,i:idx,p:ids[emp.y]});
    });
    var key='e'+rows.map(function(r){return r.i;}).join(',')+'~'+Math.round(state.t*12);
    if(!force && key===lastPanelKey)return; lastPanelKey=key;
    if(!rows.length){ body.innerHTML='<p class="empty">此刻无在位君主记录<br><small>(史前时代、现代或数据未及之政权)</small></p>'; return; }
    body.innerHTML=rows.map(function(r){
      var e=r.e, era=eraAt(e,state.t);
      var pred=null,succ=null;
      for(var i=r.i-1;i>=0;i--) if(EMPERORS[i].y===e.y){pred=EMPERORS[i];break;}
      for(var j=r.i+1;j<EMPERORS.length;j++) if(EMPERORS[j].y===e.y){succ=EMPERORS[j];break;}
      var age=e.b!=null?('<b>'+Math.max(0,Math.floor(elapsed(e.b,state.t)))+'岁</b>'):'生年不详';
      var life=(e.b!=null?fmtY(yearOf(e.b)):'?')+' — '+(e.d!=null?fmtY(yearOf(e.d)):'?');
      var reignYrs=elapsed(e.rf,state.t);
      var reignTxt=reignYrs<1?('在位第'+Math.max(1,Math.ceil(reignYrs*365))+'天'):('在位第'+Math.ceil(reignYrs)+'年');
      return '<div class="emp">'+
        '<div class="eav">'+avatarSVG(e,r.p.c)+'</div>'+
        '<div class="einfo">'+
          '<div class="el1"><b>'+esc(e.t)+'</b><span class="dyntag" style="background:'+r.p.c+'">'+esc(r.p.abbr)+'</span></div>'+
          '<div class="el2">名讳 '+esc(e.n)+(e.tm?' · 庙号'+esc(e.tm):'')+(e.sh?' · 谥'+esc(e.sh):'')+'</div>'+
          '<div class="el2">'+(era?'年号 <b>'+esc(era[0])+'</b>('+(Math.floor(elapsed(yearOf(era[1]),state.t))+1)+'年) · ':'')+reignTxt+'</div>'+
          '<div class="el2">'+life+' · 现年'+age+'</div>'+
          '<div class="el3">'+(pred?'← '+esc(pred.t):'← 开国')+' &nbsp; '+(succ?esc(succ.t)+' →':'末代 →')+'</div>'+
          (e.note?'<div class="enote">'+esc(e.note)+'</div>':'')+
        '</div></div>';
    }).join('');
  } else {
    var key2='d'+act.map(function(a){return a.p.id;}).join(',')+'~'+Math.round(state.t*4);
    if(!force && key2===lastPanelKey)return; lastPanelKey=key2;
    if(!act.length){ body.innerHTML='<p class="empty">此刻无政权记录</p>'; return; }
    body.innerHTML=act.map(function(a){
      var p=a.p;
      var frac=Math.min(1,Math.max(0,(state.t-p.f)/(p.t-p.f)));
      var leftPct=Math.round((1-frac)*100);
      return '<div class="dyn-row" data-id="'+p.id+'">'+
        '<span class="chip" style="background:'+p.c+'">'+esc(p.abbr)+'</span>'+
        '<div class="dinfo"><div class="dl1"><b>'+esc(p.n)+'</b><span>'+fmtY(yearOf(p.f))+' — '+fmtY(yearOf(p.t))+'</span></div>'+
        '<div class="lifebar"><div class="lifefill" style="width:'+(frac*100).toFixed(1)+'%;background:'+p.c+'"></div><div class="lifedot" style="left:'+(frac*100).toFixed(1)+'%"></div></div>'+
        '<div class="dl2">已历'+durText(p.f,state.t)+' · 国祚余'+leftPct+'%</div></div></div>';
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
  var ctx=tlCanvas.getContext('2d'); ctx.scale(dpr,dpr);
  ctx.clearRect(0,0,r.width,54);
  var span=state.hi-state.lo;
  // 时期底色带 (全览时)
  if(isFull()){
    R.eras.forEach(function(b){
      var x0=valToPos(b[0])*r.width, x1=valToPos(b[1])*r.width;
      ctx.fillStyle=b[2]; ctx.fillRect(x0,26,x1-x0,14);
      if(x1-x0>34){ ctx.fillStyle='rgba(255,240,210,.75)'; ctx.font='10px sans-serif'; ctx.textAlign='center'; ctx.fillText(b[3],(x0+x1)/2,36.5); }
    });
  } else {
    ctx.fillStyle='rgba(160,140,90,.18)'; ctx.fillRect(0,26,r.width,14);
  }
  // 刻度
  var step=tickStep(span);
  var v0=Math.ceil(state.lo/step)*step;
  ctx.strokeStyle='rgba(220,200,150,.5)'; ctx.fillStyle='rgba(235,220,180,.9)';
  ctx.font='10px sans-serif'; ctx.textAlign='center';
  var lastX=-100;
  for(var v=v0;v<=state.hi+1e-9;v+=step){
    if(step<=1 && v>-1e-9 && v<1-1e-6) continue;      // 无公元0年
    var x=valToPos(v)*r.width;
    ctx.beginPath(); ctx.moveTo(x,18); ctx.lineTo(x,26); ctx.stroke();
    if(x-lastX>42){
      var lab;
      if(step>=1) lab=(v<0?'前'+Math.round(-v):Math.round(v)||1);
      else if(step>=1/12-1e-9){ var o=ymd(v+1e-6); lab=o.m+'月'; if(o.m===1)lab=fmtY(o.y); }
      else { var o2=ymd(v+1e-6); lab=o2.m+'/'+o2.d; }
      ctx.fillText(String(lab),x,14); lastX=x;
    }
  }
  // 缩放窗口指示与按钮状态
  document.getElementById('tl-range').textContent=
    isFull() ? '' : fmtDate(state.lo,span)+' ~ '+fmtDate(state.hi,span);
  document.getElementById('tl-in').disabled=span<=0.03;
  document.getElementById('tl-out').disabled=isFull();
  document.getElementById('tl-reset').disabled=isFull();
  positionThumb();
  updateHeader();
}
function positionThumb(){
  var r=tlWrap.getBoundingClientRect();
  tlThumb.style.left=(valToPos(state.t)*r.width)+'px';
}
function setT(t,skipMap){
  state.t=skipYear0(Math.min(T1-0.0001,Math.max(T0,t)),state.t);
  positionThumb();
  updateHeader();
  if(!skipMap){ renderMap(); renderPanel(); }
  // 若详情卡的政权已消亡则关闭
  if(state.sel){
    var p=POLITIES.find(function(x){return x.id===state.sel;});
    if(p&&(state.t<p.f||state.t>=p.t)) closeCard();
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
  window.addEventListener('resize',drawTimeline);
  window.addEventListener('keydown',function(e){
    if(e.target.tagName==='INPUT')return;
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
function updateHeader(){
  var span=state.hi-state.lo;
  document.getElementById('bigdate').textContent=fmtDate(state.t,span);
  var act=activeList(state.t);
  var main=act.filter(function(a){return a.p.tp==='c';}).map(function(a){return a.p.n;});
  var era=document.getElementById('eraline');
  era.textContent = main.length? main.join(' · ') : (act.length?act[0].p.n+' 等':'—');
}

/* ---------- 来源弹窗 ---------- */
function buildSources(){
  var m=document.getElementById('modal');
  var list=SOURCES.map(function(s){
    return '<li><b>'+esc(s.zh)+'</b><p>'+esc(s.detail)+'</p>'+(s.url?'<a href="'+s.url+'" target="_blank" rel="noopener">'+esc(s.url)+'</a>':'')+'</li>';
  }).join('');
  var notes=SOURCE_NOTES.map(function(n){return '<li>'+esc(n)+'</li>';}).join('');
  m.innerHTML='<div class="mbox"><div class="mhead"><h2>数据来源与精度说明</h2><button class="x" id="mx">✕</button></div>'+
    '<div class="mbody"><h3>⚠ 精度与取舍说明</h3><ul class="notes">'+notes+'</ul>'+
    '<h3>主要文献与数据集</h3><ul class="srclist">'+list+'</ul></div></div>';
  m.querySelector('#mx').onclick=function(){m.style.display='none';};
  m.addEventListener('click',function(e){ if(e.target===m)m.style.display='none'; });
  document.getElementById('srcbtn').onclick=function(){ m.style.display='flex'; };
  var h=document.getElementById('helpmodal');
  h.querySelector('#hx').onclick=function(){h.style.display='none';};
  h.addEventListener('click',function(e){ if(e.target===h)h.style.display='none'; });
  document.getElementById('helpbtn').onclick=function(){ h.style.display='flex'; };
}

/* ---------- 启动 ---------- */
function init(){
  buildMap();
  buildPanel();
  buildSources();
  initTimeline();
  document.getElementById('playbtn').onclick=togglePlay;
  document.getElementById('speed').onchange=function(){ state.speed=parseFloat(this.value); };
  document.getElementById('map').addEventListener('click',function(e){
    if(!e.target.classList.contains('polity')) closeCard();
  });
  drawTimeline();
  var h=parseFloat((location.hash||'').replace(/^#/,''));
  setT(isFinite(h)?h:R.start);   // 可用 #年份 直达
  renderPanel(true);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
else init();
})();
