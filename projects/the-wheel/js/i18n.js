/* ============================================================
   语言: 选定语言与分区, 载入文字, 查找文字。不含任何具体译文。
   i18n/<语言>/ui.js      界面文字   I18N.add({ui:{键:'文字 {参数}'}})
   i18n/<语言>/<分区>.js  数据文字   I18N.add({names:{政权id:['全称','图上简称']}, text:{'原文':'译文'}})
   原文: 中国图的数据为简体中文, 其余分区为英文; 查不到译文时显示原文。
   ============================================================ */
window.I18N=(function(){
'use strict';
var LANGS={'zh-Hans':'简体中文','zh-Hant':'繁體中文',en:'English',de:'Deutsch',fr:'Français',es:'Español',ru:'Русский',ar:'العربية'};
var REGIONS=['china','mideast','europe','india','africa','latam'];
var ui=Object.create(null), names=Object.create(null), text=Object.create(null);
var I={langs:LANGS, regions:REGIONS, lang:'zh-Hans', region:'china'};

/* ---------- 选定语言与分区 (只在网页中调用) ---------- */
// 语言依次取: 网址 ?lang= → 上次所选 → 浏览器语言 → 简体中文。语言与分区都只接受表列的值
I.start=function(){
  var q=new URLSearchParams(location.search), saved=null;
  try{ saved=localStorage.getItem('lang'); }catch(e){}
  var wish=[q.get('lang'),saved].concat((navigator.languages||[navigator.language]).map(function(l){
    return /^zh/i.test(l)?(/hant|tw|hk|mo/i.test(l)?'zh-Hant':'zh-Hans'):String(l).slice(0,2).toLowerCase();
  }));
  I.lang=wish.filter(function(l){ return Object.keys(LANGS).indexOf(l)>=0; })[0]||'zh-Hans';
  if(REGIONS.indexOf(q.get('r'))>=0) I.region=q.get('r');
  document.documentElement.lang=I.lang;
  document.documentElement.dir=I.lang==='ar'?'rtl':'ltr';
};
// 换语言: 记住所选, 带着 now 中的参数 (时刻、所选政权) 重新载入本页
I.change=function(lang,now){
  try{ localStorage.setItem('lang',lang); }catch(e){}
  var q=new URLSearchParams(location.search);
  now=now||{}; now.lang=lang;
  for(var k in now) if(now[k]==null) q.delete(k); else q.set(k,now[k]);
  location.replace(location.pathname+'?'+q);
};
// 依次载入脚本 (双击打开亦可用), 全部执行后调用 done
I.load=function(files,done){
  var left=files.length;
  files.forEach(function(f){
    var s=document.createElement('script'); s.src=f; s.async=false;
    s.onload=s.onerror=function(){ if(!--left&&done) done(); };
    document.head.appendChild(s);
  });
};
// 一张图要用的译文: 中国图 (文献与岛屿各图共用)、所载入的各分区政权、本分区
I.files=function(R,lang){
  var ids=['china'];
  R.scripts.forEach(function(f){ var m=/^data\/states\/(\w+)\.js$/.exec(f); if(m) ids.push(m[1]); });
  return ids.concat(R.id).filter(function(id,i,a){ return a.lastIndexOf(id)===i&&!(id==='china'&&lang==='zh-Hans'); })
    .map(function(id){ return 'i18n/'+lang+'/'+id+'.js'; });
};
I.add=function(o){
  for(var a in o.ui) ui[a]=o.ui[a];
  for(var b in o.names) names[b]=o.names[b];
  for(var c in o.text) text[c]=o.text[c];
};

/* ---------- 查找 ---------- */
// 界面文字。分单复数的文字写作 {one:'…', other:'…'}, 按参数 n 选取
I.t=function(key,args){
  var v=ui[key];
  if(v===undefined) return key;
  if(typeof v==='object'&&'other' in v) v=v[new Intl.PluralRules(I.lang).select(args.n)]||v.other;
  return typeof v!=='string'||!args?v:v.replace(/\{(\w+)\}/g,function(m,k){ return k in args?args[k]:m; });
};
// 说明文字开头的日期 ("1851年1月11日: …") 不入译文, 由程序按语言写出
I.dated=function(s){ var m=/^(\d+)年(\d+)月(?:(\d+)日)?: ([\s\S]+)$/.exec(s); return m&&{y:+m[1],m:+m[2],d:+m[3]||0,rest:m[4]}; };
// 数据文字。who: 君主所属世系或政权; 同一写法在各国读法不同者 (如年号「建武」), 译文以 'who|原文' 为键另列
I.d=function(s,who){
  if(s==null) return '';
  if(text[who+'|'+s]!==undefined) return text[who+'|'+s];
  if(text[s]!==undefined) return text[s];
  if(s.indexOf('\n')>0) return s.split('\n').map(function(x){ return I.d(x,who).replace(/[.。]$/,''); }).join(I.t('stop'));   // 两处文件各写一句的说明
  var m=I.dated(s);
  return m&&text[m.rest]!==undefined ? I.date(m.y,m.m,m.d)+': '+text[m.rest] : s;
};
// 政权名: 全称, 或图上简称
I.name=function(p,short){
  var n=names[p.id]||[p.n,p.abbr];
  return short&&n[1]||n[0];
};
I.has=function(kind,key){ return (kind==='names'?names:kind==='ui'?ui:text)[key]!==undefined; };
I.keys=function(){ return Object.keys(ui); };

/* ---------- 日期 ---------- */
I.year=function(y){ return I.t(y<0?'yearBCE':y<1000?'yearCE':'year',{n:Math.abs(y)||1}); };
function part(m,d,opt){
  opt.timeZone='UTC';
  return new Intl.DateTimeFormat(I.t('locale'),opt).format(Date.UTC(2001,m-1,d));
}
// how: 'tight' 用于起讫, 'tick' 用于时间轴刻度 (只写月日)
I.date=function(y,m,d,how){
  var zh=/^zh/.test(I.lang);
  if(how==='tick') return part(m,d||1,d?{month:'numeric',day:'numeric'}:{month:'short'});
  if(!d) return I.t('ym',{y:I.year(y),m:part(m,1,{month:zh?'short':'long'})});
  return I.t(how==='tight'?'ymdRange':'ymd',{y:I.year(y),md:part(m,d,{month:'long',day:'numeric'})});
};
return I;
})();
