/* ============================================================
   总首页: 世界地图与六张分区地图的列表。
   范围、起始年、完成与否取自 regions/*.js; 政权数与陆地取自 data/basemap/world.js (由 tools/world.js 生成)
   ============================================================ */
(function(){
'use strict';
var T=I18N.t, NOW=2026.5;
var SVGNS='http://www.w3.org/2000/svg';
function $(q){ return document.querySelector(q); }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function el(n,attrs,parent){
  var e=document.createElementNS(SVGNS,n);
  for(var k in attrs) e.setAttribute(k,attrs[k]);
  return parent.appendChild(e);
}

/* ---------- 投影: Equal Earth (等积), 中央经线 15°E ---------- */
var K=180;                                                  // 每单位的像素
function XY(p){
  var a=Math.asin(Math.sqrt(3)/2*Math.sin(p[1]*Math.PI/180)), b=a*a, c=b*b*b;
  var d=1.340264-3*0.081106*b+c*(7*0.000893+9*0.003796*b);
  return [K*2/Math.sqrt(3)*(p[0]-15)*Math.PI/180*Math.cos(a)/d, -K*a*(1.340264-0.081106*b+c*(0.000893+0.003796*b))];
}
function path(rings,open){
  return rings.map(function(r){ return 'M'+r.map(function(p){ return XY(p).map(function(v){ return v.toFixed(1); }).join(' '); }).join('L')+(open?'':'Z'); }).join('');
}
// 经线或纬线, 每3度一点
function line(a,b){
  var n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))/3), out=[];
  for(var i=0;i<=n;i++) out.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
  return out;
}

/* ---------- 世界地图 ---------- */
var LABEL={china:[107,34],mideast:[49,30],europe:[22,51],india:[96,14],africa:[20,6],latam:[-61,-11]};      // 图名的位置
function link(id){ return 'map.html?r='+id+'&lang='+I18N.lang; }
function lit(id,on){
  Array.prototype.forEach.call(document.querySelectorAll('[data-r="'+id+'"]'),function(e){ e.classList.toggle('lit',on); });
  $('#world').classList.toggle('chosen',on);
}
function hover(e,id){
  e.addEventListener('pointerenter',function(){ lit(id,true); });
  e.addEventListener('pointerleave',function(){ lit(id,false); });
}
function drawWorld(){
  var nw=XY([-126,76]), box=[XY([-128,0])[0],nw[1],XY([157,0])[0],XY([0,-57])[1]];
  var svg=el('svg',{viewBox:[box[0],box[1],box[2]-box[0],box[3]-box[1]].join(' '),preserveAspectRatio:innerWidth>600?'xMidYMid':'xMidYMid slice'},$('#world'));
  var grid=[];
  for(var x=-165;x<=195;x+=15) grid.push(line([x,-80],[x,85]));
  for(var y=-60;y<=75;y+=15) grid.push(line([-165,y],[195,y]));
  el('path',{d:path(grid,true),'class':'grid'},svg);
  var land=path(WORLDMAP.land);
  [13,8,4].forEach(function(w){ el('path',{d:land,'class':'shore','stroke-width':w},svg); });        // 岸线外的水纹
  el('path',{d:land,'class':'rest'},svg);
  REGIONS.forEach(function(R){
    var a=el('a',{href:link(R.id),tabindex:-1,'data-r':R.id,'class':'area r-'+R.id},svg);
    el('path',{d:path(WORLDMAP.parts[R.id])},a);
    hover(a,R.id);
  });
  REGIONS.forEach(function(R){                               // 该图的完整范围, 选中时才显示
    var o=R.view.lon, a=R.view.lat, c=[[o[0],a[0]],[o[0],a[1]],[o[1],a[1]],[o[1],a[0]]];
    el('path',{d:path([c.reduce(function(l,p,i){ return l.concat(line(p,c[(i+1)%4])); },[])]),'data-r':R.id,'class':'frame'},svg);
  });
  REGIONS.forEach(function(R){
    var p=XY(LABEL[R.id]), t=el('text',{y:p[1],'data-r':R.id,'class':'name'},svg), rows=[''];
    // 每行约10个字母 (汉字不分行)
    T('title.'+R.id).split(' ').forEach(function(w){
      var i=rows.length-1;
      if(rows[i]&&(rows[i]+w).length>12) rows.push(w); else rows[i]+=(rows[i]?' ':'')+w;
    });
    rows.forEach(function(s,i){ el('tspan',{x:p[0],dy:i?'1.12em':(-0.56*(rows.length-1))+'em'},t).textContent=s; });
  });
}

/* ---------- 列表: 六张图共用一条时间尺 ---------- */
function drawList(){
  var t0=Math.min.apply(0,REGIONS.map(function(R){ return R.time[0]; }));
  function at(t){ return ((t-t0)/(NOW-t0)*100).toFixed(2)+'%'; }
  var ticks=[-8000,-6000,-4000,-2000,1,2000];
  $('#maps').setAttribute('aria-label',T('home.maps'));
  $('.scale').innerHTML='<div class="span">'+ticks.map(function(t){ return '<i style="left:'+at(t)+'">'+I18N.year(t)+'</i>'; }).join('')+'</div>';
  REGIONS.forEach(function(R){
    var li=document.createElement('li'), from=I18N.year(R.time[0]);
    li.className='r-'+R.id; li.dataset.r=R.id;
    li.innerHTML='<a href="'+esc(link(R.id))+'">'+
      '<b>'+esc(T('title.'+R.id))+'</b> <span class="where">'+esc(T('area.'+R.id))+'</span> '+
      '<span class="span">'+ticks.map(function(t){ return '<i style="left:'+at(t)+'"></i>'; }).join('')+
        '<u style="left:'+at(R.time[0])+'"></u><em style="left:'+at(R.time[0])+'">'+esc(T('range',{a:from,b:T('present')}))+'</em></span> '+
      '<span class="count">'+esc(T('home.states',{n:STATE_COUNTS[R.id]}))+'</span> '+
      '<span class="prep">'+(R.status?esc(T('home.prep')):'')+'</span></a>';
    var a=li.firstChild;
    hover(a,R.id);
    a.addEventListener('focus',function(){ lit(R.id,true); });
    a.addEventListener('blur',function(){ lit(R.id,false); });
    $('#maps ul').appendChild(li);
  });
}

/* ---------- 来源: 点开时才载入文献表及其译文 ---------- */
function credits(){
  function a(url,s){ return '<a href="'+url+'" target="_blank" rel="noopener"><bdi>'+s+'</bdi></a>'; }
  return T('home.credits',{a:a('https://github.com/Seshat-Global-History-Databank/cliopatria','Cliopatria v0.2.2'),b:a('https://www.naturalearthdata.com/','Natural Earth')})
    .replace('CC BY 4.0',a('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0'));
}
function openSources(){
  var box=$('#sources');
  I18N.load(window.SOURCES?[]:['data/sources.js'].concat(I18N.lang==='zh-Hans'?[]:'i18n/'+I18N.lang+'/china.js'),show);
  if(window.SOURCES) show();
  function show(){
    box.innerHTML='<div class="mbox"><div class="mhead"><h2>'+T('src.title')+'</h2><button class="x" aria-label="'+esc(T('close'))+'">✕</button></div><div class="mbody" tabindex="0">'+
      '<p class="note">'+credits()+'</p><h3>'+T('src.list')+'</h3><ul class="srclist">'+SOURCES.map(function(s){
        return '<li><b>'+esc(I18N.d(s.zh))+'</b><p>'+esc(I18N.d(s.detail))+'</p>'+(s.url?'<a dir="ltr" href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.url)+'</a>':'')+'</li>';
      }).join('')+'</ul></div></div>';
    box.setAttribute('aria-label',T('src.title'));
    box.querySelector('.x').onclick=function(){ box.close(); };
    if(!box.open) box.showModal();
  }
}

/* ---------- 启动 ---------- */
Array.prototype.forEach.call(document.querySelectorAll('[data-t]'),function(e){ e.textContent=T(e.dataset.t); });
document.title=T('home.title');
var sel=$('#lang');
for(var l in I18N.langs) sel.add(new Option(I18N.langs[l],l,false,l===I18N.lang));
sel.setAttribute('aria-label',T('language'));
sel.onchange=function(){ I18N.change(sel.value); };
drawWorld();
drawList();
$('#credits').innerHTML='<p>'+credits()+' <button id="allsrc">'+T('home.sources')+'</button></p>';
$('#srcbtn').onclick=$('#allsrc').onclick=openSources;
$('#sources').addEventListener('click',function(e){ if(e.target===this) this.close(); });
})();
