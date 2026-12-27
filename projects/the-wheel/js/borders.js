/* ============================================================
   疆界引擎: 投影、某一时刻的政权清单、疆域精化。
   不碰 DOM, 不含分区专属内容; 分区设置见 regions/*.js。
   用法: var B=Borders(REGION, BASEMAP, ISLANDS), items=B.activeAt(POLITIES,t), stripes=B.refineItems(items)
   ============================================================ */
window.Borders=function(R, BASEMAP, ISLANDS){
'use strict';

/* ---------- 投影 ---------- */
var V=R.view, W=1000, SX=W/(V.lon[1]-V.lon[0]), SY=SX/Math.cos((V.lat0||0)*Math.PI/180);
function merc(lat){ return Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))*180/Math.PI; }
function PX(lon){ return (lon-V.lon[0])*SX; }
function PY(lat){ return V.proj==='mercator' ? (merc(V.lat[1])-merc(lat))*SX : (V.lat[1]-lat)*SY; }
var H=Math.round(PY(V.lat[0]));
function pathOf(rings){
  var d='';
  rings.forEach(function(r){
    r.forEach(function(p,i){ d+=(i?'L':'M')+PX(p[0]).toFixed(2)+' '+PY(p[1]).toFixed(2); });
    d+='Z';
  });
  return d;
}
/* ---------- 疆域精化: 栅格化 → 归属 → 闭运算缝合 → 碎块清理 → 描迹平滑 ----------
   政权疆界数据是低分辨率手绘概形, 直接叠画会在国与国之间留缝、彼此重叠、
   沿海露地、甩出碎屑。渲染前把当前时刻所有政权栅格化到 0.15° 经纬网格,
   在格上把归属判干净, 再描迹成平滑的边界:
     1  栅格化   每国多边形按扫描线落格, 同时记下自己的格号清单;
     2  归属判定 重叠格唯一归属: 面积小者优先(飞地小国不被大邻国吞没);
                帧标记 ov:1 的政权(拉锯/占领区)不参与争夺, 其与他国的
                重叠区另行描迹, 以双色斜纹渲染;
     3  最近国场 一趟带标记的桶式 Dijkstra: 每个无主格"绕开他国、沿陆地"
                可达的最近政权及距离(跨海代价×4, 归属不会漂到海峡对岸);
     4  闭运算   形态学闭运算认缝: 离所有政权都远的无主陆地才算真正的空白
                (草原、未收录的邻邦); 凡与空白相距 > R 的无主陆地一律缝合
                给最近政权 —— 窄廊、三国交界的楔形、国界与海岸间的死角都在
                其中。取代旧的"两国距离和 ≤ 常数"判据, 不再因缝略宽或夹在
                三国之间而漏填;
     5  内袋填充 完全被陆地围住(不触图边、不临海)的无主区块整块划归四邻,
                消除"国中空心";
     6  多数表决 抹平距离场等值线的锯齿、清掉孤立小块;
     7  掐点弥合 只在 2×2 对角相接的格子就地补一格或让一格, 否则描迹会得到
                蝴蝶结式自交;
     8  碎块清理 各国只留成规模的连通块, 算法切出的碎屑并入接壤最长的邻国;
                孤悬海外而无陆邻的小岛保留;
     9  近岸外扩 向海外扩两格, 最终被陆地剪裁, 保证覆盖到真实海岸线;
    10  交汇点   标出三方(含空地)交汇的格点, 平滑时钉住;
    11  描迹平滑 沿格线描迹成环(内部恒在同侧) → 滤掉针尖小环 → 按格宽重采样
                → Taubin 低通 → Chaikin 切角 → Douglas-Peucker 抽稀。
                每一步都对遍历方向对称, 且误差有硬上限, 相邻两国沿共享格线
                得到的曲线仍逐点重合, 缝合处不会裂开;
    12  标注锚点 取各国"最深处"(到异属格距离最大的格)作为国号落点;
    13  斜纹层   ov 政权与他国的重叠区。
   岛屿 (BASEMAP.islands) 不进网格, 第9步之前整岛定归属, 按真实岸线绘出。 */
var CHAIKIN_IT=2;      // 收尾的 Chaikin 切角次数
var TAUBIN_IT=6;       // Taubin(λ/μ) 低通趟数 —— 平滑宽度约 2.5 格且不收缩
var TAU_L=0.58, TAU_M=-0.62;
var CELL=R.grid.cell, GLON0=R.grid.lon, GLAT0=R.grid.lat, GNX=R.grid.nx, GNY=R.grid.ny;
var KX=[1,-1,0,0,1,1,-1,-1], KY=[0,0,1,-1,1,-1,1,-1], KC=[10,10,10,10,14,14,14,14];
function GU(deg){ return Math.round(deg/CELL*10); }  // 度 → 距离场单位(正交步=10, 斜向14)
var FILLD=GU(R.seam.fill);        // 政权最大外扩
var FILLP=GU(R.seam.fillPre);     // 史前文化外扩上限
var CLOSE_R=GU(R.seam.close);     // 闭运算半径: 可缝合的缝隙宽度约为其两倍
var OWNER_R=GU(R.seam.fill*1.2);  // 最近国场搜索半径 (只需覆盖最大外扩 FILLD)
var SEAMUL=4;             // 跨海代价倍率
var MINCELL=R.seam.minIsle||5; // 绝对丢弃: 小于此格数、无陆邻的碎屑直接抹去 (分区可设 minIsle:1, 保留只占一两格的小岛)
var MINCOMP=R.seam.minPiece; // 并入邻国: 小于此格数且与他国接壤的连通块 (帧标记 keep:1 者除外)
var MINRING=2.2;          // 描迹环最小面积 (格), 滤掉针尖与单格斑点
var DOT=5;                // 陆地不足此格数的政权画不出形状, 改以圆点标示
var landMask=null;
var juncMask=null;        // 三方交汇的格点, 平滑时钉住 (见第10步)
var coastSea=null;        // 距陆地两格以内的海格 (近岸外扩只需扫这些)

// 扫描线栅格化: 对每一格行求多边形交点, 中心落入区间的格子回调
function scanRings(rings, mark){
  var span=rings.map(function(r){                      // 每环的纬度范围: 只扫它碰得到的行
    var lo=1e9, hi=-1e9;
    for(var i=0;i<r.length;i++){ if(r[i][1]<lo) lo=r[i][1]; if(r[i][1]>hi) hi=r[i][1]; }
    return [lo,hi];
  });
  var lo=Math.min.apply(0,span.map(function(s){return s[0];})), hi=Math.max.apply(0,span.map(function(s){return s[1];}));
  for(var gy=Math.max(0,Math.floor((lo-GLAT0)/CELL)-1), top=Math.min(GNY-1,Math.ceil((hi-GLAT0)/CELL)+1);gy<=top;gy++){
    var lat=GLAT0+(gy+0.5)*CELL, xs=[];
    for(var ri=0;ri<rings.length;ri++){
      if(lat<span[ri][0]||lat>span[ri][1]) continue;
      var r=rings[ri];
      for(var i=0,j=r.length-1;i<r.length;j=i++){
        if((r[i][1]>lat)!==(r[j][1]>lat))
          xs.push(r[i][0]+(lat-r[i][1])/(r[j][1]-r[i][1])*(r[j][0]-r[i][0]));
      }
    }
    if(!xs.length) continue;
    xs.sort(function(a,b){return a-b;});
    for(var k=0;k+1<xs.length;k+=2){
      var g0=Math.max(0,Math.ceil((xs[k]-GLON0)/CELL-0.5));
      var g1=Math.min(GNX-1,Math.floor((xs[k+1]-GLON0)/CELL-0.5));
      for(var gx=g0;gx<=g1;gx++) mark(gx,gy);
    }
  }
}
function buildLandGrid(){
  var N=GNX*GNY, c, cx, cy, dx, dy;
  landMask=new Uint8Array(N);
  scanRings(BASEMAP.land,function(gx,gy){ landMask[gy*GNX+gx]=1; });
  var near=[];
  for(c=0;c<N;c++){
    if(landMask[c]) continue;
    cx=c%GNX; cy=(c-cx)/GNX;
    var hit=false;
    for(dy=-2;dy<=2&&!hit;dy++)for(dx=-2;dx<=2;dx++){
      var nx=cx+dx, ny=cy+dy;
      if(nx<0||ny<0||nx>=GNX||ny>=GNY) continue;
      if(landMask[ny*GNX+nx]){ hit=true; break; }
    }
    if(hit) near.push(c);
  }
  coastSea=Int32Array.from(near);
}
/* ---------- 岛屿 ----------
   整岛一个归属: 先查 data/islands.js 的时间表; 表外的近岸小岛 (及表中 coast:1 者)
   随 0.9° 以内最近的大陆格; 其余留白。 */
var isles=[], NEAR=6;
function buildIsles(){
  isles=(BASEMAP.islands||[]).map(function(b){
    var s={id:b.id, d:pathOf(b.r), area:0, near:-1}, main=null, best=1e9;
    b.r.forEach(function(r){
      var p=r.map(function(q){ return [PX(q[0]),PY(q[1])]; }), a=0;
      for(var i=0,j=p.length-1;i<p.length;j=i++) a+=p[j][0]*p[i][1]-p[i][0]*p[j][1];
      if(Math.abs(a/2)>s.area){ s.area=Math.abs(a/2); main=p; }
      if(b.id&&!ISLANDS[b.id].coast) return;
      r.forEach(function(q){
        var gx=Math.floor((q[0]-GLON0)/CELL), gy=Math.floor((q[1]-GLAT0)/CELL);
        for(var y=Math.max(0,gy-NEAR);y<=Math.min(GNY-1,gy+NEAR);y++)
          for(var x=Math.max(0,gx-NEAR);x<=Math.min(GNX-1,gx+NEAR);x++){
            if(!landMask[y*GNX+x]) continue;
            var dd=Math.hypot(GLON0+(x+0.5)*CELL-q[0], GLAT0+(y+0.5)*CELL-q[1]);
            if(dd<best&&dd<=NEAR*CELL){ best=dd; s.near=y*GNX+x; }
          }
      });
    });
    return deepest(s,main);
  });
}
// 标注落点: 最大的一块岛上离岸最远处, 及其内切半径 (投影 px)
function deepest(s,p){
  var xs=p.map(function(q){return q[0];}), ys=p.map(function(q){return q[1];});
  var x0=Math.min.apply(0,xs), y0=Math.min.apply(0,ys), w=Math.max.apply(0,xs)-x0, h=Math.max.apply(0,ys)-y0;
  s.lab=p[0]; s.labR=0;
  for(var u=1;u<16;u++)for(var v=1;v<16;v++){
    var x=x0+w*u/16, y=y0+h*v/16, inside=false, near=1e9;
    for(var i=0,j=p.length-1;i<p.length;j=i++){
      var a=p[j], b=p[i], dx=b[0]-a[0], dy=b[1]-a[1];
      if((a[1]>y)!==(b[1]>y)&&x<dx*(y-a[1])/dy+a[0]) inside=!inside;
      var k=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
      near=Math.min(near,Math.hypot(a[0]+k*dx-x,a[1]+k*dy-y));
    }
    if(inside&&near>s.labR){ s.labR=near; s.lab=[x,y]; }
  }
  return s;
}
// 某政权此刻据有的表列岛屿
function islesOf(id,t){
  var out=[];
  for(var k in ISLANDS) ISLANDS[k].held.forEach(function(h){
    if(h.y===id&&t>=h.f&&t<h.t) out.push({id:k, n:ISLANDS[k].n, h:h});
  });
  return out;
}
// 带标记的桶式 Dijkstra: 以各国边界格为源, 只在无主格中扩散
// (故不会"穿过"别国), 陆地代价1、海面代价 SEAMUL。返回最近国编号与距离。
function ownerField(owner,maxd){
  var N=GNX*GNY, nd=new Uint16Array(N), no=new Int16Array(N), buckets=[], seeds=[], c;
  nd.fill(0xFFFF); no.fill(-1);
  for(c=0;c<N;c++){
    if(owner[c]<0) continue;
    var sx=c%GNX, sy=(c-sx)/GNX, edge=false;
    for(var k0=0;k0<8&&!edge;k0++){
      var ax=sx+KX[k0], ay=sy+KY[k0];
      if(ax<0||ay<0||ax>=GNX||ay>=GNY) continue;
      if(owner[ay*GNX+ax]<0) edge=true;
    }
    if(edge){ nd[c]=0; no[c]=owner[c]; seeds.push(c); }
  }
  buckets[0]=seeds;
  for(var d=0;d<=maxd;d++){
    var q=buckets[d]; if(!q) continue;
    for(var qi=0;qi<q.length;qi++){
      c=q[qi]; if(nd[c]!==d) continue;
      var cx=c%GNX, cy=(c-cx)/GNX;
      for(var k=0;k<8;k++){
        var nx=cx+KX[k], ny=cy+KY[k];
        if(nx<0||ny<0||nx>=GNX||ny>=GNY) continue;
        var nc=ny*GNX+nx;
        if(owner[nc]>=0) continue;
        var v=d+KC[k]*(landMask[nc]?1:SEAMUL);
        if(v<=maxd&&v<nd[nc]){ nd[nc]=v; no[nc]=no[c]; (buckets[v]||(buckets[v]=[])).push(nc); }
      }
    }
  }
  return {d:nd,o:no};
}
// 桶式距离场: 自 seeds 起沿陆地扩散 (海面阻断) —— 求"到空白之地的距离"
function landDist(seeds,maxd){
  var nd=new Uint16Array(GNX*GNY), buckets=[], c;
  nd.fill(0xFFFF);
  for(c=0;c<seeds.length;c++) nd[seeds[c]]=0;
  buckets[0]=seeds.slice();
  for(var d=0;d<=maxd;d++){
    var q=buckets[d]; if(!q) continue;
    for(var qi=0;qi<q.length;qi++){
      c=q[qi]; if(nd[c]!==d) continue;
      var cx=c%GNX, cy=(c-cx)/GNX;
      for(var k=0;k<8;k++){
        var nx=cx+KX[k], ny=cy+KY[k];
        if(nx<0||ny<0||nx>=GNX||ny>=GNY) continue;
        var nc=ny*GNX+nx;
        if(!landMask[nc]) continue;
        var v=d+KC[k];
        if(v<=maxd&&v<nd[nc]){ nd[nc]=v; (buckets[v]||(buckets[v]=[])).push(nc); }
      }
    }
  }
  return nd;
}
// 二值格集描迹: 沿格线走边(内部恒在同侧), 输出经纬度环; 直行段就地合并
function traceMask(mask){
  var W1=GNX+1, DX=[1,0,-1,0], DY=[0,1,0,-1];
  var out={}, key;
  function add(cx,cy,d){ var k=cy*W1+cx; if(out[k]) out[k].push(d); else out[k]=[d]; }
  var c0=mask.indexOf(1), c1=mask.lastIndexOf(1);      // 只扫有格子的行
  if(c0<0) return [];
  for(var y=Math.floor(c0/GNX);y<=Math.floor(c1/GNX);y++){
    var row=y*GNX;
    for(var x=0;x<GNX;x++){
      if(!mask[row+x]) continue;
      if(x===0||!mask[row+x-1]) add(x,y+1,3);
      if(x===GNX-1||!mask[row+x+1]) add(x+1,y,1);
      if(y===0||!mask[row+x-GNX]) add(x,y,0);
      if(y===GNY-1||!mask[row+x+GNX]) add(x+1,y+1,2);
    }
  }
  var rings=[];
  for(key in out){
    for(;;){
      var lst=out[key];
      if(!lst||!lst.length) break;
      var start=+key, cd=lst.pop();
      var px=start%W1, py=(start-px)/W1;
      var pts=[], lastd=-1;
      for(;;){
        if(cd!==lastd){ pts.push([GLON0+px*CELL, GLAT0+py*CELL]); lastd=cd; }
        px+=DX[cd]; py+=DY[cd];
        var ck=py*W1+px;
        if(ck===start) break;
        var l2=out[ck], nd=-1;
        if(l2&&l2.length){
          var pref=[(cd+1)&3, cd, (cd+3)&3, (cd+2)&3];
          for(var pi=0;pi<4;pi++){
            var ii=l2.indexOf(pref[pi]);
            if(ii>=0){ nd=pref[pi]; l2.splice(ii,1); break; }
          }
        }
        if(nd<0) break;
        cd=nd;
      }
      if(pts.length>=4) rings.push(pts);
    }
  }
  return rings;
}
function ringCells(r){
  var a=0;
  for(var i=0,j=r.length-1;i<r.length;j=i++) a+=r[j][0]*r[i][1]-r[i][0]*r[j][1];
  return a/2/(CELL*CELL);
}
// 按格宽重采样: 描迹环的每条边都是整数格长的直线段, 逐格插点后所有顶点间距
// 相等且与方向无关 —— 这样低通的"平滑宽度"才有确定的格数含义, 反向遍历所得
// 点集完全相同, 共享边界两侧仍逐点重合。同时标出落在"交汇点"上的顶点。
function densifyRing(r){
  var pts=[], fix=[], n=r.length, W1=GNX+1, i, k;
  for(i=0;i<n;i++){
    var p=r[i], q=r[(i+1)%n];
    var gx=Math.round((p[0]-GLON0)/CELL), gy=Math.round((p[1]-GLAT0)/CELL);
    pts.push(p);
    fix.push(juncMask&&gx>=0&&gy>=0&&gx<=GNX&&gy<=GNY ? juncMask[gy*W1+gx] : 0);
    var dx=q[0]-p[0], dy=q[1]-p[1];
    var steps=Math.round(Math.max(Math.abs(dx),Math.abs(dy))/CELL);
    for(k=1;k<steps;k++){ pts.push([p[0]+dx*k/steps, p[1]+dy*k/steps]); fix.push(0); }
  }
  return {p:pts, f:fix};
}
// 一趟对称低通: p ← p + f·((p₋+p₊)/2 − p)。Taubin 以 λ>0、μ<−λ 交替施行,
// 高频(格线锯齿)被压平而低频(疆域轮廓)几乎原样保留, 不像单纯的拉普拉斯
// 平滑那样越抹越瘦。钉住的交汇点不动 —— 三国共有的那个格点始终重合,
// 曲线自同一点散开, 三岔口不会被各自的平滑拉出小三角空洞。
function relaxRing(r,fix,f){
  var n=r.length, out=new Array(n);
  for(var i=0;i<n;i++){
    var b=r[i];
    if(fix[i]){ out[i]=b; continue; }
    var a=r[(i+n-1)%n], q=r[(i+1)%n];
    out[i]=[b[0]+f*((a[0]+q[0])*0.5-b[0]), b[1]+f*((a[1]+q[1])*0.5-b[1])];
  }
  return out;
}
// Chaikin 切角 (顶点式写法): 每个顶点让位给其两侧 1/4 处的点; 钉住的交汇点原样保留
function chaikinRing(r,fix){
  var n=r.length, out=[], of=[];
  for(var i=0;i<n;i++){
    var b=r[i];
    if(fix[i]){ out.push(b); of.push(1); continue; }
    var a=r[(i+n-1)%n], q=r[(i+1)%n];
    out.push([b[0]+0.25*(a[0]-b[0]), b[1]+0.25*(a[1]-b[1])]); of.push(0);
    out.push([b[0]+0.25*(q[0]-b[0]), b[1]+0.25*(q[1]-b[1])]); of.push(0);
  }
  return {p:out, f:of};
}
// Douglas-Peucker 抽稀 (在投影像素空间, 判据为顶点到弦的垂距)。
// 旧实现用"相邻三点叉积 < 常数"一趟并行剔点: 叉积随 Chaikin 细分逐级变小,
// 到第三、四次迭代整条曲线都低于阈值, 于是几乎所有点被同时删掉 —— 疆域被
// 削成几根直边、大幅缩水, 相邻两国各缩各的, 中间就裂出楔形空隙。这正是
// 图上"空洞、怪边、飘边"的主因。改用 DP 后每个顶点的偏差都有硬上限,
// 两国沿共享边界的偏差同为 ≤tol, 错开量 ≤2tol(≈0.1投影px), 肉眼与描边皆不可辨。
var DP_TOL=0.055;             // 投影 px
function dpSimplify(r,tol){
  var n=r.length;
  if(n<12) return r;
  var X=new Float64Array(n+1), Y=new Float64Array(n+1), i;
  for(i=0;i<n;i++){ X[i]=PX(r[i][0]); Y[i]=PY(r[i][1]); }
  X[n]=X[0]; Y[n]=Y[0];
  var far=0, bd=-1;
  for(i=1;i<n;i++){
    var dd=(X[i]-X[0])*(X[i]-X[0])+(Y[i]-Y[0])*(Y[i]-Y[0]);
    if(dd>bd){ bd=dd; far=i; }
  }
  var keep=new Uint8Array(n+1), t2=tol*tol, stack=[[0,far],[far,n]];
  keep[0]=1; keep[far]=1; keep[n]=1;
  while(stack.length){
    var seg=stack.pop(), s0=seg[0], s1=seg[1];
    if(s1<=s0+1) continue;
    var ax=X[s0], ay=Y[s0], bx=X[s1]-ax, by=Y[s1]-ay;
    var len=bx*bx+by*by, worst=-1, wi=-1;
    for(i=s0+1;i<s1;i++){
      var px=X[i]-ax, py=Y[i]-ay, d2;
      if(len<1e-18){ d2=px*px+py*py; }
      else {
        var u=(px*bx+py*by)/len;
        if(u<0)u=0; else if(u>1)u=1;
        var ex=px-u*bx, ey=py-u*by; d2=ex*ex+ey*ey;
      }
      if(d2>worst){ worst=d2; wi=i; }
    }
    if(worst>t2){ keep[wi]=1; stack.push([s0,wi],[wi,s1]); }
  }
  var out=[];
  for(i=0;i<n;i++) if(keep[i]) out.push(r[i]);
  return out.length>=6?out:r;
}
// 描迹 + 滤针尖小环 + 平滑: Chaikin 切角与 DP 抽稀交替, 既压住点数又控住误差
function traceSmooth(mask){
  var rings=traceMask(mask), keep=[], i;
  for(i=0;i<rings.length;i++)
    if(Math.abs(ringCells(rings[i]))>=MINRING) keep.push(rings[i]);
  return keep.map(function(r){
    var d=densifyRing(r), pts=d.p, fix=d.f, s;
    for(s=0;s<TAUBIN_IT;s++) pts=relaxRing(pts, fix, s&1?TAU_M:TAU_L);
    for(s=0;s<CHAIKIN_IT;s++){ var c=chaikinRing(pts,fix); pts=c.p; fix=c.f; }
    return dpSimplify(pts,DP_TOL);
  });
}
// 8-连通分块 (在调用方给的 mask/lab 缓冲上就地做, 只走该国的格子)
function componentsOf(cells,mask,lab){
  var sizes=[], stack=[], i, k;
  for(i=0;i<cells.length;i++) lab[cells[i]]=-1;
  for(i=0;i<cells.length;i++){
    var c0=cells[i];
    if(lab[c0]>=0) continue;
    var id=sizes.length, cnt=0;
    lab[c0]=id; stack.length=0; stack.push(c0);
    while(stack.length){
      var sc=stack.pop(); cnt++;
      var sx=sc%GNX, sy=(sc-sx)/GNX;
      for(k=0;k<8;k++){
        var nx=sx+KX[k], ny=sy+KY[k];
        if(nx<0||ny<0||nx>=GNX||ny>=GNY) continue;
        var nc=ny*GNX+nx;
        if(mask[nc]&&lab[nc]<0){ lab[nc]=id; stack.push(nc); }
      }
    }
    sizes.push(cnt);
  }
  return sizes;
}

// cellsOnly: 只要格子归属 (tools/check.js), 不描边、不定标注
function refineItems(items, cellsOnly){
  var N=GNX*GNY, n=items.length, i, j, c, k;
  // 1. 栅格化 + 面积/填充参数
  items.forEach(function(it){
    it.mask=new Uint8Array(N); it.cells=[];
    scanRings(it.raw,function(gx,gy){
      var cc=gy*GNX+gx;
      if(!it.mask[cc]){ it.mask[cc]=1; it.cells.push(cc); }
    });
    var a=0;
    it.raw.forEach(function(r){
      for(var x=0,y=r.length-1;x<r.length;y=x++) a+=r[y][0]*r[x][1]-r[x][0]*r[y][1];
    });
    it.area=Math.abs(a/2);
    it.fmax=it.p.fill?GU(it.p.fill):it.p.tp==='p'?FILLP:FILLD;
  });
  // 1b. 礼让: 帧或政权标有 cut:[id…] 者, 与所列政权重叠处归对方 (先取原始范围, 与次序无关)
  var full=items.map(function(it){ return it.mask; });
  items.forEach(function(it){
    var to=(it.p.cut||[]).concat(it.fr.cut||[]);
    items.forEach(function(o,ix){
      if(o===it||to.indexOf(o.p.id)<0||(R.seam.striped&&o.fr.ov)) return;      // seam.striped: 不让与 ov 帧 (它不占地, 仍叠成条纹)
      if(full.indexOf(it.mask)>=0) it.mask=new Uint8Array(it.mask);
      it.cells=it.cells.filter(function(cc){ if(full[ix][cc]) it.mask[cc]=0; return !full[ix][cc]; });
    });
  });
  // 2. 归属判定: 拉锯覆盖层最先画, 其余按面积从大到小 —— 后画的小国保住重叠区
  var owner=new Int16Array(N); owner.fill(-1);
  var order=[]; for(i=0;i<n;i++) order.push(i);
  order.sort(function(a,b){
    var fa=items[a].fr.ov?0:1, fb=items[b].fr.ov?0:1;
    return fa!==fb ? fa-fb : items[b].area-items[a].area;
  });
  order.forEach(function(ix){
    var cl=items[ix].cells;
    for(var q=0;q<cl.length;q++) owner[cl[q]]=ix;
  });
  var own2=new Int16Array(owner);
  // 3. 最近国场 (绕开他国, 跨海高代价)
  var reach=OWNER_R, wide=0;                                             // wide: 政权自带的缝合半径 close (度), 见 4b
  items.forEach(function(it){ if(it.p.close){ wide=Math.max(wide,GU(it.p.close)); reach=Math.max(reach,Math.round(it.fmax*1.2)); } });
  var F=ownerField(owner,reach), nd=F.d, no=F.o;
  // 4. 形态学闭运算: 先认出真正的"空白之地"(离所有政权都远的无主陆地),
  //    再把离空白之地足够远的无主陆地一律缝合给最近政权。窄廊、三国之间的
  //    楔形、国界与海岸之间的死角都在其中; 开阔草原与外邦保持无主。
  var openSeeds=[];
  for(c=0;c<N;c++) if(landMask[c]&&owner[c]<0&&nd[c]>CLOSE_R) openSeeds.push(c);
  var dOpen=landDist(openSeeds,CLOSE_R);
  for(c=0;c<N;c++){
    if(owner[c]>=0||!landMask[c]) continue;
    var oi=no[c];
    if(oi<0||nd[c]>items[oi].fmax) continue;
    if(dOpen[c]>CLOSE_R) own2[c]=oi;
  }
  // 4b. 标有 close 的政权之间按该半径另行缝合: 借自他图的概形 (js/china-layer.js) 须与原图一致
  if(wide){
    var rough=function(c){ return no[c]>=0&&items[no[c]].p.close; };
    openSeeds=[];
    for(c=0;c<N;c++) if(landMask[c]&&owner[c]<0&&(nd[c]>wide||!rough(c))) openSeeds.push(c);
    dOpen=landDist(openSeeds,wide);
    for(c=0;c<N;c++) if(own2[c]<0&&landMask[c]&&rough(c)&&nd[c]<=items[no[c]].fmax&&dOpen[c]>wide) own2[c]=no[c];
  }
  // 5. 内袋填充: 完全被陆地围住(不触图边、不临海)的无主区块整块划归四邻,
  //    消除"国中空心"; 临海或通向图外的空白不动。
  var visited=new Uint8Array(N), stack=[];
  for(c=0;c<N;c++){
    if(visited[c]||!landMask[c]||own2[c]>=0) continue;
    var cells=[c], adjOwn=false, opened=false;
    visited[c]=1; stack.length=0; stack.push(c);
    while(stack.length){
      var cc=stack.pop();
      var sx=cc%GNX, sy=(cc-sx)/GNX;
      if(sx===0||sy===0||sx===GNX-1||sy===GNY-1) opened=true;
      for(k=0;k<4;k++){
        var tx=sx+KX[k], ty=sy+KY[k];
        if(tx<0||ty<0||tx>=GNX||ty>=GNY) continue;
        var tc=ty*GNX+tx;
        if(!landMask[tc]){ opened=true; continue; }   // 临海: 不算内袋
        if(own2[tc]>=0){ adjOwn=true; continue; }
        if(!visited[tc]){ visited[tc]=1; cells.push(tc); stack.push(tc); }
      }
    }
    if(opened||!adjOwn||cells.length>(R.seam.pocket||1e9)) continue;     // seam.pocket: 大于此格数的空白不划归四邻 (不设则一律划归)
    for(i=0;i<cells.length;i++){
      var pc=cells[i], po=no[pc];
      if(po<0){                                        // 超出最近国场: 取边界多数
        var bx=pc%GNX, by=(pc-bx)/GNX;
        for(k=0;k<8&&po<0;k++){
          var ux=bx+KX[k], uy=by+KY[k];
          if(ux<0||uy<0||ux>=GNX||uy>=GNY) continue;
          if(own2[uy*GNX+ux]>=0) po=own2[uy*GNX+ux];
        }
      }
      if(po>=0) own2[pc]=po;
    }
  }
  // 6. 多数表决平滑: 仅作用于填充所得/无主的陆地格 (原始疆界内的格子不动),
  //    抹平距离场等值线的锯齿、消除孤立小块; 只统计陆地邻格, 不侵蚀沿海窄条
  var cnt=new Int16Array(n+2), voters=[];
  for(c=0;c<N;c++)
    if(landMask[c]&&owner[c]<0&&nd[c]<=FILLD+20) voters.push(c);
  for(var pass=0;pass<2;pass++){
    var nxt=new Int16Array(own2);
    for(var vi=0;vi<voters.length;vi++){
      c=voters[vi];
      var mx=c%GNX, my=(c-mx)/GNX, k2;
      for(k2=0;k2<n+2;k2++) cnt[k2]=0;
      for(k2=0;k2<8;k2++){
        var qx=mx+KX[k2], qy=my+KY[k2];
        if(qx<0||qy<0||qx>=GNX||qy>=GNY) continue;
        var qc=qy*GNX+qx;
        if(!landMask[qc]) continue;
        cnt[own2[qc]+1]++;
      }
      var bl=own2[c], bc=4;
      for(k2=0;k2<n+1;k2++) if(cnt[k2]>bc){ bc=cnt[k2]; bl=k2-1; }
      if(bl!==own2[c]) nxt[c]=bl;
    }
    own2=nxt;
  }
  // 7. 掐点弥合: 某国只在 2×2 的对角上占两格时, 描迹会得到蝴蝶结式自交。
  //    能用无主陆地补一格就补(接通), 否则把对角格让给旁邻(断开)。
  for(var py=0;py<GNY-1;py++)for(var px=0;px<GNX-1;px++){
    var c00=py*GNX+px, c10=c00+1, c01=c00+GNX, c11=c01+1;
    var a=own2[c00], b=own2[c11], u=own2[c10], v=own2[c01];
    var A,ca,cb;
    if(a>=0&&a===b&&u!==a&&v!==a){ A=a; ca=c10; cb=c01; }
    else if(u>=0&&u===v&&a!==u&&b!==u){ A=u; ca=c00; cb=c11; }
    else continue;
    if(own2[ca]<0&&landMask[ca]) own2[ca]=A;
    else if(own2[cb]<0&&landMask[cb]) own2[cb]=A;
    else if(own2[ca]>=0) own2[cb]=own2[ca];
    else if(own2[cb]>=0) own2[ca]=own2[cb];
  }
  // 8. 碎块清理: 各国只保留成规模的连通块; 算法切出的碎屑并入接壤最长的邻国,
  //    孤悬海外的小岛(无陆邻)保留。
  var mtmp=new Uint8Array(N), lab=new Int32Array(N), finCells=[];
  for(i=0;i<n;i++) finCells.push([]);
  for(c=0;c<N;c++) if(own2[c]>=0) finCells[own2[c]].push(c);
  for(i=0;i<n;i++){
    var mine=finCells[i];
    if(!mine.length||items[i].fr.keep) continue;
    for(j=0;j<mine.length;j++) mtmp[mine[j]]=1;
    var sz=componentsOf(mine,mtmp,lab);
    for(j=0;j<mine.length;j++) mtmp[mine[j]]=0;
    if(sz.length<2) continue;
    var main=0; for(j=1;j<sz.length;j++) if(sz[j]>sz[main]) main=j;
    var share=[];                                   // 各碎块与各邻国的接壤格数
    for(j=0;j<sz.length;j++) share.push(null);
    for(var mi=0;mi<mine.length;mi++){
      c=mine[mi];
      var lb=lab[c];
      if(lb<0||lb===main||sz[lb]>=MINCOMP) continue;
      var fx=c%GNX, fy=(c-fx)/GNX;
      for(k=0;k<8;k++){
        var wx=fx+KX[k], wy=fy+KY[k];
        if(wx<0||wy<0||wx>=GNX||wy>=GNY) continue;
        var wo=own2[wy*GNX+wx];
        if(wo<0||wo===i) continue;
        if(!share[lb]) share[lb]={};
        share[lb][wo]=(share[lb][wo]||0)+1;
      }
    }
    var reassign={};
    for(j=0;j<sz.length;j++){
      if(j===main||sz[j]>=MINCOMP) continue;
      if(share[j]){
        var bestO=-1, bestC=-1;
        for(var ko in share[j]) if(share[j][ko]>bestC){ bestC=share[j][ko]; bestO=+ko; }
        reassign[j]=bestO;
      } else if(sz[j]<MINCELL) reassign[j]=-1;      // 无邻的针尖: 抹去
    }
    for(var ri=0;ri<mine.length;ri++){
      var mc=mine[ri], l3=lab[mc];
      if(l3<0||!reassign.hasOwnProperty(l3)) continue;
      own2[mc]=reassign[l3];
      if(reassign[l3]>=0) finCells[reassign[l3]].push(mc);   // 接收国的清单同步跟上
    }
  }
  // 岛屿归属。多方争夺者各方都记一笔 (供标注与详情), 再以各方颜色的条纹盖住
  var stripes=[];
  items.forEach(function(it){ it.isles=[]; });
  isles.forEach(function(s){
    var who=[];
    if(s.id) items.forEach(function(it,ix){ if(it.isl.some(function(o){return o.id===s.id;})) who.push(ix); });
    if(!who.length&&s.near>=0){
      if(own2[s.near]>=0) who.push(own2[s.near]);
      items.forEach(function(it,ix){ if(it.fr.ov&&it.mask[s.near]&&who.indexOf(ix)<0) who.push(ix); });
    }
    who.forEach(function(ix){ items[ix].isles.push(s); });
    if(who.length>1) stripes.push({a:who[0],b:who[1],all:who,isle:s});
  });
  // 9. 近岸外扩两格 (最终被陆地剪裁, 仅保证覆盖到真实海岸线/近岸小岛)
  for(var round=0;round<2;round++){
    var adds=[];
    for(var si=0;si<coastSea.length;si++){
      c=coastSea[si];
      if(own2[c]>=0) continue;
      var ex=c%GNX, ey=(c-ex)/GNX;
      for(k=0;k<8;k++){
        var gx2=ex+KX[k], gy2=ey+KY[k];
        if(gx2<0||gy2<0||gx2>=GNX||gy2>=GNY) continue;
        var o2=own2[gy2*GNX+gx2];
        if(o2>=0){ adds.push(c,o2); break; }
      }
    }
    for(i=0;i<adds.length;i+=2) own2[adds[i]]=adds[i+1];
  }
  // 10. 交汇点: 四邻格中出现三种以上归属(含无主)的格点, 平滑时钉住不动
  var W1=GNX+1;
  juncMask=new Uint8Array(W1*(GNY+1));
  for(var jy=0;jy<=GNY;jy++)for(var jx=0;jx<=GNX;jx++){
    var v0=(jx>0&&jy>0)?own2[(jy-1)*GNX+jx-1]:-2;
    var v1=(jx<GNX&&jy>0)?own2[(jy-1)*GNX+jx]:-2;
    var v2=(jx>0&&jy<GNY)?own2[jy*GNX+jx-1]:-2;
    var v3=(jx<GNX&&jy<GNY)?own2[jy*GNX+jx]:-2;
    var d3=1;
    if(v1!==v0) d3++;
    if(v2!==v0&&v2!==v1) d3++;
    if(v3!==v0&&v3!==v1&&v3!==v2) d3++;
    if(d3>=3) juncMask[jy*W1+jx]=1;
  }
  // 11. 每国描迹 + 平滑
  items.forEach(function(it){ it.fin=new Uint8Array(N); });
  for(c=0;c<N;c++) if(own2[c]>=0) items[own2[c]].fin[c]=1;
  if(cellsOnly) return stripes;
  items.forEach(function(it){
    var rings=traceSmooth(it.fin);
    if(!rings.length&&it.fr.ov) rings=traceSmooth(it.mask);      // 覆盖层不占格, 按其范围描边 (合并各单元的内部界线)
    it.rings=rings.length?rings
      :it.raw.map(function(r){ return r.map(function(p){ return [p[0],p[1]]; }); });
  });
  // 每格上看得见谁的标注: 覆盖层自己的独占地不足其范围四分之一者 (占领区、起事区; 中国图为一成), 条纹处归它, 被压的一方标在别处
  var solo=new Int32Array(n), seen=own2.slice();
  for(c=0;c<N;c++) if(own2[c]>=0&&landMask[c]) solo[own2[c]]++;
  items.map(function(it,ix){ return ix; })
    .filter(function(ix){ return items[ix].fr.ov&&solo[ix]<items[ix].cells.filter(function(cc){ return landMask[cc]; }).length/(R.id==='china'?10:4); })
    .sort(function(x,y){ return items[y].cells.length-items[x].cells.length; })
    .forEach(function(ix){ items[ix].cells.forEach(function(cc){ seen[cc]=ix; }); });
  // 12. 标注锚点: 取各国"最深处"(到异属格距离最大的格)。形心在凹形或环形疆域中
  //     可能落到国外、或紧挨邻国而与邻国国号叠字; 最深处必在国内且离边界最远,
  //     其内切半径同时用来限制字号, 免得窄长疆域顶出一个撑破边界的大字。
  var idist=new Uint16Array(N), ibuckets=[], iseeds=[];
  idist.fill(0);
  for(c=0;c<N;c++){
    if(seen[c]<0) continue;
    var dx0=c%GNX, dy0=(c-dx0)/GNX, bnd=false;
    for(k=0;k<8&&!bnd;k++){
      var px2=dx0+KX[k], py2=dy0+KY[k];
      if(px2<0||py2<0||px2>=GNX||py2>=GNY){ bnd=true; break; }
      if(seen[py2*GNX+px2]!==seen[c]) bnd=true;
    }
    if(bnd){ idist[c]=0; iseeds.push(c); } else idist[c]=0xFFFF;
  }
  ibuckets[0]=iseeds;
  for(var idd=0;idd<4000;idd++){
    var iq=ibuckets[idd]; if(!iq) continue;
    for(var iqi=0;iqi<iq.length;iqi++){
      c=iq[iqi]; if(idist[c]!==idd) continue;
      var ix0=c%GNX, iy0=(c-ix0)/GNX;
      for(k=0;k<8;k++){
        var jx=ix0+KX[k], jy=iy0+KY[k];
        if(jx<0||jy<0||jx>=GNX||jy>=GNY) continue;
        var jc=jy*GNX+jx;
        if(seen[jc]<0) continue;
        var jv=idd+KC[k];
        if(jv<idist[jc]){ idist[jc]=jv; (ibuckets[jv]||(ibuckets[jv]=[])).push(jc); }
      }
    }
  }
  items.forEach(function(it){ it.lab=null; it.labA=0; it.land=0; });
  var cellA=[];                                                          // 各行一格的投影面积
  for(j=0;j<GNY;j++) cellA.push(CELL*SX*(PY(GLAT0+j*CELL)-PY(GLAT0+(j+1)*CELL)));
  for(c=0;c<N;c++){
    if(own2[c]>=0&&landMask[c]) items[own2[c]].land++;
    if(seen[c]<0) continue;
    var itm=items[seen[c]], row=(c-c%GNX)/GNX;
    itm.labA+=cellA[row];
    if(!itm.lab||idist[c]>itm.labD){
      itm.labD=idist[c];
      itm.lab=[PX(GLON0+(c%GNX+0.5)*CELL), PY(GLAT0+((c-c%GNX)/GNX+0.5)*CELL)];
    }
  }
  items.forEach(function(it){
    if(it.lab){ it.labR=it.labD/10*CELL*SX; return; }
    var big=it.isles.reduce(function(m,s){ return !m||s.area>m.area?s:m; },null);   // 只有岛屿的政权
    if(big){                                                              // 同岛两国 (如荷、西据台) 上下错开
      var up=items.filter(function(o){ return o.big===big; }).length;
      it.big=big; it.lab=[big.lab[0],big.lab[1]+up*Math.max(11,big.labR)]; it.labA=big.area; it.labR=big.labR; return;
    }
    // ov 覆盖层在归属判定中把格子全让给了他国, 无"最深处"可取 —— 退回原多边形形心
    var best=null;
    it.raw.forEach(function(r){
      var a2=0, cx2=0, cy2=0;
      for(var q=0,w=r.length-1;q<r.length;w=q++){
        var x1=PX(r[w][0]), y1=PY(r[w][1]), x2=PX(r[q][0]), y2=PY(r[q][1]);
        var cr2=x1*y2-x2*y1; a2+=cr2; cx2+=(x1+x2)*cr2; cy2+=(y1+y2)*cr2;
      }
      if(Math.abs(a2)<1e-9) return;
      var ar=Math.abs(a2/2), bx=cx2/(3*a2), by=cy2/(3*a2), on=bx>0&&bx<W&&by>0&&by<H;
      if(!best||(on===best[3]?ar>best[2]:on)) best=[bx, by, ar, on];      // 形心在图内的一块优先 (美国占领区, 不取本土)
    });
    if(!best||(!it.cells.length&&(!best[3]||(R.id!=='china'&&best[2]>4*cellA[0])))) return;  // 图外, 或土地全让与他国者不标 (小于格子的小国仍标点)
    it.lab=[best[0],best[1]]; it.labA=best[2]; it.labR=Math.sqrt(best[2])/1.7;
  });
  items.forEach(function(it){ var l=it.lab; it.dot=!it.fr.ov&&l&&l[0]>0&&l[0]<W&&l[1]>0&&l[1]<H&&it.land<DOT&&!it.isles.length; });
  // 13. 拉锯/占领重叠区 (帧数据 ov:1 标记) → 斜纹层。每格记下占主与压在其上的各覆盖层,
  //     格上各方相同且相连者为一片 (条宽随片的大小而定), 三方交叠处即以三色条纹表示
  var over={}, groups={};
  items.forEach(function(it,ix){
    if(it.fr.ov) it.cells.forEach(function(cc){ (over[cc]||(over[cc]=[])).push(ix); });
  });
  for(var oc in over){
    var who=over[oc], top=own2[oc];
    // 海上格子只供剪裁, 归属外扩未及处以原始范围为准
    if(top<0) for(i=0;i<n&&top<0;i++) if(!items[i].fr.ov&&items[i].mask[oc]) top=i;
    if(top>=0&&who.indexOf(top)<0) who.push(top);
    if(who.length<2) continue;
    who.sort(function(x,y){ return x-y; });
    (groups[who]||(groups[who]={who:who,cells:[]})).cells.push(+oc);
  }
  for(var gk in groups){
    var gr=groups[gk], pm=new Uint8Array(N), parts;
    gr.cells.forEach(function(cc){ pm[cc]=1; });
    parts=componentsOf(gr.cells,pm,lab).map(function(){ return []; });
    gr.cells.forEach(function(cc){ parts[lab[cc]].push(cc); });
    parts.forEach(function(part){
      pm.fill(0); part.forEach(function(cc){ pm[cc]=1; });
      var rr=traceSmooth(pm);
      if(rr.length) stripes.push({a:gr.who[0],b:gr.who[1],all:gr.who,rings:rr,area:part.length*Math.pow(CELL*SX,2)});
    });
  }
  return stripes;
}

/* ---------- 某一时刻的政权 ---------- */
function frameAt(p,t){
  var fs=p.frames;
  for(var i=0;i<fs.length;i++) if(t>=fs[i].f && t<fs[i].t) return fs[i];
  return null;
}
// 帧的多边形: ps 直接列点; u 引用 data/units 中的地域单元 (如日本令制国), 相邻单元共用格线, 合并无缝
function ringsOf(fr){
  return (fr.u||[]).reduce(function(a,k){
    if(!window.UNITS||!window.UNITS[k]) throw Error('no unit '+k);
    return a.concat(window.UNITS[k]);
  },fr.ps||[]);
}
function activeAt(polities,t){
  var out=[];
  polities.forEach(function(p){
    if(t>=p.f && t<p.t){
      var fr=frameAt(p,t);
      if(fr) out.push({p:p, fr:fr, raw:ringsOf(fr), isl:islesOf(p.id,t)});
    }
  });
  // 中原主线排前 (条纹绘制顺序: 先大后小)
  out.sort(function(a,b){
    var w=function(x){return x.p.tp==='c'?0:(x.p.tp==='s'?1:2);};
    return w(a)-w(b);
  });
  return out;
}

buildLandGrid();
buildIsles();
return {W:W, H:H, PX:PX, PY:PY, pathOf:pathOf, refineItems:refineItems, frameAt:frameAt, activeAt:activeAt, islesOf:islesOf, traceMask:traceMask,
  cellAt:function(lon,lat){ return Math.floor((lat-GLAT0)/CELL)*GNX+Math.floor((lon-GLON0)/CELL); }, isLand:function(c){ return !!landMask[c]; }};
};
