/* ============================================================
   The shared world data for one map: data/world/index.js + the eras loaded so far (generated)
   + the hand-made layers window.STATES (data/states/*.js) -> window.POLITIES, same records as data/polities_*.js.
   Only states and shapes that touch REGION.view are kept. No page code, runs in node too.
   Usage: if(!WORLD.ready(t)) WORLD.need(t, callback)   loads what year t needs, then POLITIES is up to date
          WORLD.all([project folder])                   node only: every era at once
   Load after regions/<id>.js; the order of index, world.js and the layers does not matter.
   ============================================================ */
window.WORLD=(function(){
'use strict';
var V=window.REGION.view, shapes={}, seen={}, loaded={}, waiting={};
window.POLITIES=window.POLITIES||[];

function area(r){ var a=0; for(var i=0,j=r.length-1;i<r.length;j=i++) a+=r[j][0]*r[i][1]-r[i][0]*r[j][1]; return a/2; }
// the part of a ring inside the view (Sutherland-Hodgman)
function clip(r){
  [[0,V.lon[0],1],[1,V.lat[0],1],[0,V.lon[1],-1],[1,V.lat[1],-1]].forEach(function(e){
    var k=e[0], v=e[1], s=e[2], out=[];
    r.forEach(function(p,i){
      var a=r[(i||r.length)-1], ia=s*(a[k]-v)>=0, ib=s*(p[k]-v)>=0, u=(v-a[k])/(p[k]-a[k]);
      if(ia!==ib) out.push([a[0]+u*(p[0]-a[0]),a[1]+u*(p[1]-a[1])]);
      if(ib) out.push(p);
    });
    r=out;
  });
  return r;
}
// on this map: more than a sliver of it, or half of a small one, lies in the view
function touches(rings){
  function sum(f){ return Math.abs(rings.reduce(function(s,r){ return s+area(f(r)); },0)); }
  var all=sum(function(r){ return r; });
  return all>0&&sum(clip)>=Math.min(0.02,all/2);
}
// outlines (window.UNITS) that belong to a part of the world this map does not load are left out of the shape
var lost=[];
function known(id,fr){
  var u=(fr.u||[]).filter(function(k){ return window.UNITS&&UNITS[k]; });
  if(u.length===(fr.u||[]).length) return fr;
  fr=Object.assign({},fr,{u:u,cutoff:1});
  if((u.length||fr.ps)&&here(id,fr)) lost.push(id+' '+fr.f);        // partly on this map: tools/check.js reports it
  return fr;
}
// a hand-made shape may consist of units (data/units/), or be empty when the state holds only islands of data/islands.js
function here(id,fr){
  if(fr.cutoff&&!fr.u.length&&!fr.ps) return false;
  var rings=(fr.u||[]).reduce(function(a,k){ return a.concat(window.UNITS[k]); },fr.ps||[]);
  return rings.length?touches(rings):Object.keys(window.ISLANDS||{}).some(function(k){
    var i=ISLANDS[k], b=i.box||(i.pt?[i.pt[0][0],i.pt[0][1],i.pt[0][0],i.pt[0][1]]:null);
    return b&&b[0]<V.lon[1]&&b[2]>V.lon[0]&&b[1]<V.lat[1]&&b[3]>V.lat[0]&&i.held.some(function(h){ return h.y===id; });
  });
}

// called by data/world/<era>.js; rings are [x, y, dx, dy, ...] in hundredths of a degree
function add(era,list){
  loaded[era]=1;
  list.forEach(function(s){
    var key=s[0]+'@'+s[1];
    if(seen[key]) return;                                     // crosses into an era already loaded
    seen[key]=1;
    var ps=s[3].map(function(d){
      var r=[], x=0, y=0;
      for(var i=0;i<d.length;i+=2){ x+=d[i]; y+=d[i+1]; r.push([x/100,y/100]); }
      return r;
    });
    if(touches(ps)) (shapes[s[0]]=shapes[s[0]]||[]).push({f:s[1],t:s[2],g:'C',srcs:[25],ps:ps});
  });
}

// one state: b its generated entry, s its hand-made one (either may be missing)
function merge(b,s){
  s=s||{};
  var own=(s.frames||[]).map(function(fr){ return known(s.id,fr); }).filter(function(fr){ return here(s.id,fr); }), all=(s.frames||[]).concat(b||[]);
  var f=s.f!==undefined?s.f:Math.min.apply(0,all.map(function(x){ return x.f; }));
  var t=s.t!==undefined?s.t:Math.max.apply(0,all.map(function(x){ return x.t; }));
  var frames=own.slice();
  (b&&shapes[b.id]||[]).forEach(function(fr){
    // extended: the first shape reaches back to f, the last one on to t; then cut to the state's dates and around its own frames
    var parts=[[fr.f===b.f&&s.f<b.f?f:Math.max(f,fr.f), fr.t===b.t&&s.t>b.t?t:Math.min(t,fr.t)]];
    (s.frames||[]).forEach(function(o){
      parts=parts.reduce(function(a,p){ return a.concat([[p[0],Math.min(p[1],o.f)],[Math.max(p[0],o.t),p[1]]]); },[])
        .filter(function(p){ return p[1]>p[0]; });
    });
    parts.forEach(function(p){ if(p[1]>p[0]) frames.push({f:p[0],t:p[1],g:fr.g,srcs:fr.srcs,ps:fr.ps}); });
  });
  frames.sort(function(x,y){ return x.f-y.f; });
  // plus: land that another file adds to the state's shape from e.f to e.t (Spain to the Umayyads); it must not overlap that shape;
  // its note becomes a second sentence, its keep:1 (small detached pieces stay) holds for the whole state in these years
  (s.plus||[]).forEach(function(e){
    e=known(s.id,e); if(!here(s.id,e)) return;
    frames=frames.reduce(function(a,fr){
      return a.concat([[fr.f,Math.min(fr.t,e.f)],[Math.max(fr.f,e.f),Math.min(fr.t,e.t)],[Math.max(fr.f,e.t),fr.t]].map(function(p,i){
        return Object.assign({},fr,{f:p[0],t:p[1]},i===1&&{u:(fr.u||[]).concat(e.u||[]),ps:(fr.ps||[]).concat(e.ps||[]),note:[fr.note,e.note].filter(Boolean).join('\n')},i===1&&e.keep&&{keep:1});
      }).filter(function(x){ return x.t>x.f; }));
    },[]);
  });
  return Object.assign({tp:'r',srcs:[25]},b&&{id:b.id,n:b.n,abbr:b.a,c:b.c,wiki:b.w},s,{f:f,t:t,frames:frames});
}
// several files may write about one state (the Ottomans in Europe and in the Middle East): fields of the later file win, frames, plus and cut lists add up
function layer(){
  var m={};
  (window.STATES||[]).forEach(function(s){
    var o=m[s.id];
    m[s.id]=o?Object.assign({},o,s,{frames:(o.frames||[]).concat(s.frames||[]),plus:(o.plus||[]).concat(s.plus||[])},(o.cut||s.cut)&&{cut:(o.cut||[]).concat(s.cut||[])}):s;
  });
  return m;
}
function build(){
  lost.length=0;
  var hand=layer(), known={}, out=[];
  WORLD_INDEX.states.forEach(function(b){
    known[b.id]=1;
    var s=hand[b.id];
    if(!(s&&s.drop)&&(s||shapes[b.id])) out.push(merge(b,s));
  });
  Object.keys(hand).forEach(function(id){ if(!known[id]&&!hand[id].drop) out.push(merge(null,hand[id])); });
  POLITIES.length=0;
  out.forEach(function(p){ if(p.frames.length) POLITIES.push(p); });
}

// the eras year t needs: its own, and for a state extended by hand the one that holds the shape it borrows
function eras(t){
  var hand=layer(), at=[t];
  WORLD_INDEX.states.forEach(function(b){
    var s=hand[b.id];
    if(s&&!s.drop&&(t<b.f&&t>=s.f||t>=b.t&&t<s.t)&&b.b[0]<V.lon[1]&&b.b[2]>V.lon[0]&&b.b[1]<V.lat[1]&&b.b[3]>V.lat[0])
      at.push(t<b.f?b.f:b.t-0.01);
  });
  return WORLD_INDEX.eras.filter(function(e,i,l){
    return at.some(function(y){ return (y>=e.f||!i)&&(y<e.t||i===l.length-1); });
  }).map(function(e){ return e.n; });
}
function missing(t){ return eras(t).filter(function(n){ return !loaded[n]; }); }
var built=false;
function ready(t){ return built&&!missing(t).length; }
function need(t,done){
  var left=missing(t), n=left.length;
  function one(){ if(--n>0) return; build(); built=true; if(done) done(); }
  if(!n) return one();
  left.forEach(function(e){
    if(waiting[e]) return waiting[e].push(one);
    waiting[e]=[one];
    var s=document.createElement('script');
    s.src='data/world/'+e+'.js';
    s.onload=s.onerror=function(ev){
      if(ev.type==='error'){ console.error('missing: '+s.src); loaded[e]=1; }     // leave the era blank rather than hang
      var l=waiting[e]; delete waiting[e]; l.forEach(function(f){ f(); });
    };
    document.head.appendChild(s);
  });
}
function all(root){
  var fs=process.getBuiltinModule('fs'), path=process.getBuiltinModule('path');
  root=root||path.join(path.dirname(process.argv[1]),'..');
  WORLD_INDEX.eras.forEach(function(e){ if(!loaded[e.n]) (0,eval)(fs.readFileSync(path.join(root,'data/world',e.n+'.js'),'utf8')); });
  build(); built=true;
}
return {add:add, ready:ready, need:need, all:all, lost:lost};
})();
