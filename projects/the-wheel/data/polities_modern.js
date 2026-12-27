// ============================================================
// 政权数据 · 近代 (1840 — 1951): 以"归属流水账"逐日记录各地易手, 自动生成各政权的疆界帧
// 地域单元: 各省再按主要城镇分为三百余区 (data/units/districts.js, 界线循县界)。
// 每条事件: [日期, 说明, {持有者: '省或区 …'}]
//   日期    'YYYY-MM-DD'; 'YYYY-MM' 表示只知月份 (按当月中旬计); 数字为小数年 (须与他处数据衔接者)
//   持有者  'qing' 独占; 'qing+taiping' 争夺中, 以各方颜色的条纹绘出, 名分所在者写在最前; '-' 无人 (或另有记录)
//   地域    省名即全省; '-区名' 从中剔除; '@政权' 此前该政权所据(含争夺)的全部; '@甲+乙' 恰由甲乙争夺者
// 一城易手即整区易手, 只示大势; 战线、乡村根据地与各军防区的细部不能据此考证。
// ============================================================
(function(P){
var START=1840.5, END=1951.39;
var MCUM=[0,31,59,90,120,151,181,212,243,273,304,334];
function T(d){
  if(typeof d==='number') return d;
  var a=d.split('-').map(Number);
  return +(a[0]+(MCUM[a[1]-1]+(a[2]||15)-1)/365).toFixed(4);
}
function say(d,s){
  if(typeof d==='number') return s;
  var a=d.split('-').map(Number);
  return a[0]+'年'+a[1]+'月'+(a[2]?a[2]+'日':'')+': '+s;
}

// ---------- 流水账 ----------
var OPEN={qing:'heilongjiang jilin liaoning rehe mengdong mengxi hebei shandong shanxi henan shaanxi ningxia gansu qinghai xinjiang aksaichin anhui jiangsu zhejiang fujian jiangxi hubei hunan guangdong guangxi guizhou yunnan sichuan chuanxi xizang arunachal mongolia tuva amur ussuri yili'};
// 晚清: 内乱与割地
var LATE_QING=[
['1851-01-11','洪秀全起事于桂平金田',{'qing+taiping':'xunzhou'}],
['1851-09-25','太平军克永安州, 封五王',{'qing+taiping':'yongan_g',qing:'xunzhou'}],
['1852-04-06','太平军自永安突围, 围桂林月余不克',{'qing+taiping':'guilin',qing:'yongan_g'}],
['1852-06-12','太平军克道州, 转战湘南',{'qing+taiping':'yongzhou',qing:'guilin'}],
['1852-08-17','太平军克郴州',{'qing+taiping':'chenzhou',qing:'yongzhou'}],
['1852-09-11','太平军围长沙, 至11月30日撤围',{'qing+taiping':'changsha',qing:'chenzhou'}],
['1852-12-13','太平军克岳州, 得船数千',{'qing+taiping':'yuezhou',qing:'changsha'}],
['1853-01-12','太平军首克武昌 (汉阳、汉口已于上年12月下旬易手)',{'qing+taiping':'wuhan',qing:'yuezhou'}],
['1853-02-24','太平军弃武汉东下, 18日克九江, 24日克安庆, 随取随弃',{'qing+taiping':'anqing',qing:'wuhan'}],
['1853-03-19','太平军克江宁, 定都, 改称天京',{'qing+taiping':'nanjing wuhu',qing:'anqing'}],
['1853-04-01','太平军取镇江 (3月31日)、扬州',{'qing+taiping':'zhenjiang yangzhou'}],
['1853-06-10','西征军复据安庆; 北伐军克亳州, 入河南',{'qing+taiping':'anqing chizhou bozhou'}],
['1853-07-08','北伐军渡黄河, 围怀庆近两月不克',{'qing+taiping':'xinxiang',qing:'bozhou'}],
['1853-09-12','北伐军入山西, 克平阳',{'qing+taiping':'linfen',qing:'xinxiang'}],
['1853-10-29','北伐军抵静海、独流, 逼近天津; 西征军9月29日据九江',{'qing+taiping':'tianjin jiujiang',qing:'linfen'}],
['1853-12-26','太平军弃扬州',{qing:'yangzhou'}],
['1854-01-14','西征军克庐州',{'qing+taiping':'hefei'}],
['1854-02-16','西征军再据汉口、汉阳; 北伐军自静海南退阜城、连镇',{'qing+taiping':'wuhan huanggang cangzhou',qing:'tianjin'}],
['1854-06-26','太平军二克武昌; 北伐军分据连镇、高唐',{'qing+taiping':'daye xianning xiaogan yuezhou liaocheng'}],
['1854-07-25','湘军取岳州',{qing:'yuezhou'}],
['1854-10-14','湘军复武昌, 12月初破田家镇',{qing:'wuhan huanggang daye xianning xiaogan'}],
['1855-02-11','太平军大捷于湖口、九江, 再入湖北',{'qing+taiping':'huanggang'}],
['1855-03-07','连镇陷, 林凤祥被俘',{qing:'cangzhou'}],
['1855-04-03','太平军三克武昌',{'qing+taiping':'wuhan daye xianning xiaogan'}],
['1855-04-30','张秀眉率苗民起事于台拱',{'qing+miao':'zhenyuan'}],
['1855-05-31','冯官屯陷, 李开芳被俘, 北伐军覆没',{qing:'liaocheng'}],
['1855-08','捻军会盟于雉河集 (今涡阳), 推张乐行为盟主 (月份为约数)',{'qing+nian':'bozhou'}],
['1855-09','天地会陈开、李文茂克浔州, 建大成国 (月份为约数)',{'qing+dacheng':'xunzhou'}],
['1855-11-10','清军复庐州',{qing:'hefei'}],
['1855-12','石达开入江西, 取瑞州、临江、袁州 (至次年1月)',{'qing+taiping':'ruizhou yuanzhou'}],
['1856-03-28','太平军取吉安 (3月1日)、抚州, 江西十三府据其八',{'qing+taiping':'jian linchuan'}],
['1856-06-20','太平军破江南大营, 前期版图极盛',{'qing+taiping':'xuancheng'}],
['1856-09-16','杜文秀克大理, 旋任总统兵马大元帅',{'qing+dianhui':'dali'}],
['1856-11-25','袁州归清',{qing:'yuanzhou'}],
['1856-12-19','天京事变 (9月2日) 之后, 湘军三复武昌',{qing:'wuhan huanggang daye xianning xiaogan'}],
['1857-04','大成国取柳州 (月份为约数)',{'qing+dacheng':'liuzhou'}],
['1857-05','陈玉成、李秀成与捻军会师, 据六安、霍丘; 大成国约于此时取梧州',{'qing+taiping':'liuan','qing+dacheng':'wuzhou','qing+nian':'fuyang'}],
['1857-09','湘军取瑞州、临江 (至次年1月)',{qing:'ruizhou'}],
['1857-12-29','第二次鸦片战争: 英法联军陷广州, 占领至1861年10月; 27日清军复镇江',{'qing+yingfa':'guangzhou',qing:'zhenjiang'}],
['1858-05-19','湘军克九江',{qing:'jiujiang'}],
['1858-05-28','《瑷珲条约》割黑龙江以北予俄; 乌苏里江以东定为共管',{eguo:'amur'}],
['1858-06','清军复抚州、柳州 (月份为约数)',{qing:'linchuan liuzhou'}],
['1858-08-23','陈玉成再克庐州',{'qing+taiping':'hefei'}],
['1858-09-21','湘军克吉安, 太平军失江西; 27日太平军破江北大营于浦口',{'qing+taiping':'chuzhou',qing:'jian'}],
['1858-10','苗军取镇远后分兵东西, 据黔东南大部',{'qing+miao':'duyun liping'}],
['1859-06','清军复梧州 (月份为约数)',{qing:'wuzhou'}],
['1859-10','石达开脱离天京后据庆远 (至次年5月)',{'qing+taiping':'hechi'}],
['1860-05-26','太平军二破江南大营 (6日), 克常州; 石达开离庆远',{'qing+taiping':'changzhou',qing:'hechi'}],
['1860-06-02','李秀成克苏州, 15日克嘉兴',{'qing+taiping':'suzhou jiaxing'}],
['1860-06','滇西回军东进, 取楚雄 (月份为约数)',{'qing+dianhui':'chuxiong'}],
['1860-08-24','英法联军入天津',{'qing+yingfa':'tianjin'}],
['1860-10-13','英法联军入北京, 18日焚圆明园',{'qing+yingfa':'beiping'}],
['1860-11-09','《北京条约》后联军撤离北京 (天津一部留驻至1862年)',{qing:'beiping tianjin'}],
['1860-11-14','中俄《北京条约》割乌苏里江以东',{eguo:'ussuri'}],
['1861-03-17','陈玉成救安庆, 克黄州',{'qing+taiping':'huanggang'}],
['1861-05-28','李世贤克金华',{'qing+taiping':'jinhua'}],
['1861-08-21','清军陷浔州, 大成国亡 (余部至1864年)',{qing:'xunzhou'}],
['1861-09-05','湘军克安庆, 太平军失长江上游',{qing:'anqing chizhou liuan huanggang'}],
['1861-10-21','英法军交还广州',{qing:'guangzhou'}],
['1861-11-01','太平军克绍兴; 同月取处州、台州、严州',{'qing+taiping':'shaoxing yanzhou_z lishui linhai'}],
['1861-11','滇西回军取永昌、腾越、顺宁诸城 (月份为约数)',{'qing+dianhui':'baoshan tengchong lincang lijiang'}],
['1861-12-09','太平军克宁波',{'qing+taiping':'ningbo'}],
['1861-12-29','太平军克杭州, 浙江除衢州、湖州、温州外尽失',{'qing+taiping':'hangzhou'}],
['1862-05-13','清军复庐州; 宁波 (5月10日)、台州已先复',{qing:'hefei chuzhou ningbo linhai'}],
['1862-05-30','太平军克湖州; 湘军进扎天京雨花台',{'qing+taiping':'huzhou'}],
['1862-06','陕西回民起事于同州、渭南, 围西安',{'qing+shanhui':'weinan'}],
['1862-07-12','清军复宁国府',{qing:'xuancheng'}],
['1862-08','清军复处州; 陕西回军围凤翔',{'qing+shanhui':'baoji',qing:'lishui'}],
['1863-02','回军陷固原',{'qing+shanhui':'guyuan'}],
['1863-03-15','清军复金华 (3月2日)、绍兴',{qing:'jinhua yanzhou_z shaoxing'}],
['1863-03-19','僧格林沁陷雉河集; 捻军失根据地, 转为流动作战至1868年8月, 此后不绘',{qing:'bozhou fuyang'}],
['1863-09','回军陷平凉; 陕西回军渐退董志原',{'qing+shanhui':'pingliang qingyang',qing:'weinan'}],
['1863-12-04','苏州归清',{qing:'suzhou'}],
['1864-01','宁夏府、灵州易手, 马化龙据金积堡; 河州、西宁亦为回军所据',{'qing+shanhui':'yinchuan jinjipu hezhou xining',qing:'baoji'}],
['1864-03-31','清军复嘉兴 (25日)、杭州',{qing:'jiaxing hangzhou'}],
['1864-05-11','淮军克常州',{qing:'changzhou'}],
['1864-06-06','库车起事, 推热西丁和卓为首',{kuche:'kuche'}],
['1864-06-26','乌鲁木齐起事, 奉妥得璘 (妥明) 为"清真王"; 满城至10月初始陷',{qingzhen:'dihua'}],
['1864-07-19','湘军陷天京',{qing:'nanjing wuhu'}],
['1864-07-30','库车军取阿克苏、乌什、喀喇沙尔; 和阗自立',{kuche:'akesu yanqi',hetan:'hetian ruoqiang','qing+kuche':'shache puli'}],
['1864-08-28','清军复湖州, 江浙底定; 余部护幼天王走江西, 10月败于石城',{'qing+taiping':'guangchang',qing:'huzhou'}],
['1864-09','妥得璘部取昌吉、玛纳斯',{qingzhen:'changji'}],
['1864-10-07','《塔城议定书》割巴尔喀什湖以东以南、斋桑泊以西约44万平方公里',{eguo:'qihe centralasia'}],
['1864-10-14','太平军余部李世贤克漳州',{'qing+taiping':'zhangzhou',qing:'guangchang'}],
['1864-11','伊犁宁远城立苏丹; 清军困守惠远',{'qing+taranchi':'yining'}],
['1865-01-20','阿古柏自浩罕入喀什噶尔, 清军守汉城',{'qing+kashgaria':'kashi'}],
['1865-03','妥得璘部取古城、吐鲁番; 肃州易手',{qingzhen:'qitai tulufan','qing+shanhui':'jiuquan'}],
['1865-05-15','清军复漳州, 太平军余部转战粤东',{'qing+taiping':'longyan',qing:'zhangzhou'}],
['1865-09-01','喀什噶尔汉城降于阿古柏',{kashgaria:'kashi'}],
['1865-12-08','太平军余部汪海洋克嘉应州',{'qing+taiping':'meizhou',qing:'longyan'}],
['1866-02-07','嘉应州陷, 太平军在江南的余部覆没',{qing:'meizhou'}],
['1866-03-08','惠远城陷, 伊犁全归苏丹',{taranchi:'yining'}],
['1866-05','阿古柏取叶尔羌 (月份为约数)',{kashgaria:'shache puli'}],
['1867-01','阿古柏取和阗',{kashgaria:'hetian ruoqiang'}],
['1867-06','阿古柏灭库车政权, 据南疆; 称哲德沙尔',{kashgaria:'akesu kuche yanqi'}],
['1867-10','杜文秀大举东征, 围昆明',{'qing+dianhui':'kunming'}],
['1869-04','清军取董志原, 复庆阳, 陕西肃清',{qing:'qingyang pingliang guyuan'}],
['1869-10','昆明解围, 滇西回军转守',{qing:'kunming'}],
['1870-01','清军复楚雄、丽江 (月份为约数)',{qing:'chuxiong lijiang'}],
['1870-11','阿古柏取吐鲁番、乌鲁木齐 (月份为约数); 湘军复黔东台拱、丹江',{kashgaria:'tulufan dihua changji qitai',qing:'duyun liping'}],
['1871-01-06','马化龙降, 金积堡平',{qing:'jinjipu yinchuan'}],
['1871-07-04','俄军占伊犁, 称"代收代守"',{eguo:'yining'}],
['1872-03','河州马占鳌降左宗棠',{qing:'hezhou'}],
['1872-05','乌鸦坡之战, 张秀眉被俘',{qing:'zhenyuan'}],
['1872-11','清军复西宁',{qing:'xining'}],
['1872-12-27','清军入大理, 杜文秀先一日服毒',{qing:'dali baoshan'}],
['1873-06','清军复顺宁、腾越, 云南平',{qing:'lincang tengchong'}],
['1873-11-04','清军克肃州, 陕甘平',{qing:'jiuquan'}],
['1876-08-18','刘锦棠复乌鲁木齐',{qing:'dihua qitai'}],
['1876-11-06','清军复玛纳斯南城, 北路除伊犁外尽复',{qing:'changji'}],
['1877-04-26','清军复达坂城、吐鲁番',{qing:'tulufan'}],
['1877-10-26','清军复喀喇沙尔、库车 (18日)、阿克苏 (24日)、乌什',{qing:'yanqi kuche akesu'}],
['1877-12-18','清军复喀什噶尔, 21日复叶尔羌',{qing:'kashi shache puli ruoqiang'}],
['1878-01-02','清军复和阗, 南疆平',{qing:'hetian'}],
['1882-03-22','依1881年2月24日《圣彼得堡条约》收回伊犁, 割霍尔果斯河以西; 一说1883年3月俄军始撤毕',{qing:'yining',eguo:'huocheng_w'}],
['1883-08-12','《科塔界约》割斋桑泊以东',{eguo:'zhaisang'}],
['1892-07','俄军进占帕米尔',{'qing+eguo':'pamier'}],
['1894-10-25','甲午战争: 日军渡鸭绿江, 占九连城、安东',{'qing+riben':'andong'}],
['1894-11-21','日军陷旅顺',{'qing+riben':'guandong fuxian'}],
['1895-02-02','日军占威海卫, 驻至1898年5月',{'qing+riben':'weihai'}],
['1895-03-09','日军占营口 (7日)、田庄台',{'qing+riben':'yingkou'}],
['1895-03-11','英俄换文瓜分帕米尔, 清廷未予承认',{eguo:'pamier'}],
['1895-12','三国干涉后日军撤出辽东',{qing:'andong guandong fuxian yingkou'}],
['1897-11-14','德军占胶州湾, 次年3月6日订99年租约',{jiaozhou:'qingdao'}],
['1898-03-27','《旅大租地条约》, 俄国租借旅顺、大连25年',{eguo:'guandong'}],
['1898-04-22','法军占广州湾, 1899年11月16日订99年租约',{faguo:'guangzhouwan'}],
['1898-05-24','日军撤离威海卫, 英国接租 (7月1日订约)',{weihaiwei:'weihai'}],
['1900-07-14','八国联军陷天津',{'qing+lianjun':'tianjin'}],
['1900-08-04','俄军大举入东北, 占瑷珲、海拉尔、哈尔滨; 上月尽逐江东六十四屯居民',{'qing+eguo':'heihe hailaer haerbin'}],
['1900-08-14','八国联军陷北京',{'qing+lianjun':'beiping'}],
['1900-08-28','俄军占齐齐哈尔',{'qing+eguo':'heilongjiang zhalantun'}],
['1900-10-01','俄军占吉林 (9月下旬)、奉天; 联军占山海关',{'qing+eguo':'jilin liaoning -guandong -chaoyang','qing+lianjun':'shanhaiguan'}],
['1900-10-19','联军占保定',{'qing+lianjun':'baoding'}],
['1901-09-17','《辛丑条约》(9月7日) 后联军撤出北京',{qing:'beiping baoding'}],
['1902-08-15','联军交还天津',{qing:'tianjin shanhaiguan'}],
['1902-10-08','俄军依约撤出辽河以西, 余部逾期不撤',{qing:'jinzhou suizhong fuxin'}],
['1904-05-06','日俄战争: 日军占九连城、安东',{'qing+riben':'andong'}],
['1904-05-30','日军占大连, 围旅顺',{'eguo+riben':'guandong','qing+riben':'fuxian'}],
['1904-09-04','日军占辽阳 (营口7月下旬已得)',{'qing+riben':'liaoyang yingkou'}],
['1905-01-02','旅顺俄军降',{riben:'guandong'}],
['1905-03-16','日军占奉天 (10日)、铁岭; 9月5日《朴茨茅斯条约》',{'qing+riben':'shenyang tieling'}],
['1907-04','日俄两军撤出东北 (铁路沿线除外)',{qing:'heilongjiang jilin liaoning hailaer zhalantun -guandong'}],
[1910.66,'1910年8月29日: 《日韩合并条约》公布',{riben:'dprk rok'}],
['1911-10-10','武昌起义, 两日内据武汉三镇',{'qing+geming':'wuhan'}],
['1911-10-22','湖南、陕西光复',{'qing+geming':'hubei hunan xian weinan baoji shangluo'}],
['1911-10-30','山西 (29日)、云南光复; 九江23日独立',{'qing+geming':'shanxi yunnan jiujiang'}],
['1911-10-31','南昌光复',{'qing+geming':'jiangxi'}],
['1911-11-05','贵州、上海 (4日)、杭州、苏州光复',{'qing+geming':'guizhou zhejiang jiangsu -nanjing -xuzhou'}],
['1911-11-09','广西 (7日)、安徽 (8日)、广东、福州独立',{'qing+geming':'guangxi anhui guangdong fujian -guangzhouwan'}],
['1911-11-22','重庆独立; 清军已夺回汉口 (11月2日)',{'qing+geming':'chongqing fuling qianjiang wanxian luzhou'}],
['1911-11-27','成都独立; 清军陷汉阳',{'qing+geming':'sichuan'}],
['1911-12-02','江浙联军克南京; 库伦12月1日宣布独立, 29日哲布尊丹巴即位',{'qing+geming':'nanjing','qing+bogd':'mongolia -kebuduo'}],
[1912,'1912年1月1日: 南京临时政府成立; 独立各省归之',{'qing+roc':'@geming'}],
['1912-01-15','呼伦贝尔响应外蒙古宣布独立; 伊犁7日光复',{'qing+bogd':'hailaer','qing+roc':'yining'}],
[1912.115,'1912年2月12日: 清帝退位, 统治权移交民国',{roc:'@qing','roc+bogd':'@bogd'}]
];
// 民国前期: 军阀割据与北伐
var BEIYANG=[
['1912-08','外蒙古军陷科布多',{'roc+bogd':'kebuduo'}],
['1913-01-06','川军余部离藏; 2月十三世达赖喇嘛发布文告, 噶厦自理藏事。边军仍守昌都',{'roc+gaxia':'xizang arunachal -changdu -mangkang -chayu -dingqing'}],
['1913-07-12','二次革命: 李烈钧起兵湖口',{'roc+taoyuan':'jiujiang nanchang'}],
['1913-07-18','江苏 (15日)、安徽 (17日)、广东独立',{'roc+taoyuan':'jiangxi jiangsu anhui guangdong -guangzhouwan'}],
['1913-07-25','福建 (20日)、湖南独立',{'roc+taoyuan':'fujian hunan'}],
['1913-08-18','北军入南昌; 皖、粤、闽、湘先后取消独立',{roc:'jiangxi anhui guangdong fujian hunan -guangzhouwan'}],
['1913-09-01','北军陷南京, 二次革命败',{roc:'jiangsu'}],
['1914-04-17','俄国置唐努乌梁海为保护地',{'roc+eguo':'tuva'}],
['1914-11-07','日军陷青岛, 并据胶济铁路',{riben:'qingdao'}],
['1915-06-07','《中俄蒙协约》: 外蒙古取消独立, 改行自治; 呼伦贝尔为特别区域',{roc:'hailaer','roc+bogd':'@bogd'}],
['1915-12-25','护国战争: 云南独立讨袁',{'roc+huguo':'yunnan'}],
['1916-01-27','贵州独立',{'roc+huguo':'guizhou'}],
['1916-03-15','广西独立; 22日袁世凯撤销帝制',{'roc+huguo':'guangxi'}],
['1916-04-12','广东 (6日)、浙江独立',{'roc+huguo':'guangdong zhejiang -guangzhouwan'}],
['1916-05-22','陕西 (9日)、四川独立',{'roc+huguo':'shaanxi sichuan'}],
['1916-05-29','湖南独立; 6月6日袁世凯死',{'roc+huguo':'hunan'}],
['1916-07-14','军务院撤销, 名义统一; 各省实归各系军人, 互不统属',{
  roc:'@huguo',
  wan:'anhui shandong -qingdao -weihai fujian shaanxi shanghai songjiang', zhi:'hebei jiangsu jiangxi hubei -beiping -shanghai -songjiang',
  feng:'liaoning tongliao wangyemiao -guandong -chaoyang', jin:'shanxi', dianxi:'yunnan', qian:'guizhou', xiang:'hunan',
  gui:'guangxi guangdong -guangzhouwan', chuan:'sichuan chuanxi changdu mangkang chayu dingqing', xinj:'xinjiang aksaichin', majia:'qinghai ningxia alashan ejina -guyuan'}],
['1917-01-01','杨善德督浙, 浙江入皖系',{wan:'zhejiang'}],
['1917-07-01','张勋拥溥仪复辟于北京',{'roc+fubi':'beiping'}],
['1917-07-12','段祺瑞讨逆军入京, 复辟十二日而败',{roc:'beiping'}],
['1917-07-26','鲍贵卿督黑龙江, 归奉系',{feng:'heilongjiang zhalantun hailaer'}],
[1917.85,'1917年11月7日: 十月革命, 俄国境土由苏俄承之 (内战至1922年)',{sulian:'@eguo','roc+sulian':'tuva'}],
['1918-04-20','护法战争: 北军3月26日入长沙, 张敬尧 (皖) 督湘; 吴佩孚 (直) 据衡阳; 藏军同月陷昌都',{wan:'hunan -chenzhou -yongzhou -hengyang',zhi:'hengyang','roc+gaxia':'changdu mangkang chayu dingqing'}],
['1918-08-31','陈炯明率援闽粤军据漳州',{guofu:'zhangzhou longyan'}],
['1918-10-17','绒坝岔停战: 藏军据德格、白玉、邓柯、石渠',{'roc+gaxia':'dege'}],
['1919-07-06','鲍贵卿改督吉林, 奉系尽有东三省',{feng:'jilin'}],
['1919-07-15','严式超率军复唐努乌梁海',{roc:'tuva'}],
['1919-11-22','外蒙古撤销自治, 徐树铮驻库伦',{roc:'mongolia'}],
['1920-06-12','直军撤防, 湘军逐张敬尧, 入长沙; 湖南旋倡联省自治',{xiang:'hunan'}],
['1920-07-19','直皖战争皖系败; 直系得鲁、豫、皖, 奉系得察、热',{zhi:'shandong henan anhui -qingdao -weihai',feng:'rehe chaoyang chifeng duolun zhangbei zhangjiakou xilinhaote'}],
['1920-10-29','粤军回粤, 逐桂系出广州',{guofu:'guangdong -guangzhouwan',wan:'zhangzhou longyan'}],
['1921-02-21','恩琴陷库伦 (4日), 哲布尊丹巴复位; 7月11日人民政府成立',{mongolia:'mongolia'}],
['1921-07-07','直军入西安, 陕西归直系',{zhi:'shaanxi'}],
['1921-08-05','粤军入南宁, 陆荣廷下野; 桂军残部称"自治军", 散处桂西',{guofu:'guangxi','guofu+gui':'baise'}],
[1921.62,'1921年8月14日: 唐努图瓦宣布成立, 民国未予承认',{roc:'tuva'}],
['1921-08-28','直军败湘军, 占岳州',{zhi:'yuezhou'}],
['1922-05-05','第一次直奉战争奉系败, 退出关外; 粤军亦撤离广西',{zhi:'zhangbei duolun zhangjiakou xilinhaote rehe chaoyang chifeng',gui:'guangxi'}],
['1922-06-16','陈炯明炮轰总统府; 北伐军回师韶关不克, 8月转战赣闽',{chenjm:'guangdong -guangzhouwan -shaoguan',guofu:'shaoguan'}],
['1922-10-12','许崇智等入福州',{guofu:'fujian',chenjm:'shaoguan'}],
['1922-12-10','中国收回青岛',{zhi:'qingdao'}],
['1923-01-16','滇桂军逐陈炯明出广州, 孙中山2月回粤; 陈据东江, 邓本殷据南路',{guofu:'guangzhou jiangmen zhaoqing shaoguan lianxian baoan'}],
['1923-04','孙传芳督闽, 福建归直系; 臧致平据漳厦',{zhi:'fujian -zhangzhou',wan:'zhangzhou'}],
['1924-04','臧致平败走, 漳厦归直系',{zhi:'zhangzhou'}],
['1924-09-25','江浙战争: 孙传芳入杭州',{zhi:'zhejiang'}],
['1924-10-13','卢永祥下野, 直系得上海, 皖系地盘尽失',{zhi:'shanghai songjiang',feng:'rehe chaoyang chifeng shanhaiguan'}],
['1924-11-24','北京政变 (10月23日) 后段祺瑞执政; 冯玉祥国民军据察、绥、京汉沿线, 奉军入津',{guominjun:'zhangjiakou zhangbei duolun xilinhaote jining guisui bailingmiao baotou wuyuan yikezhao baoding shijiazhuang xingtai handan hengshui',feng:'tianjin jidong cangzhou'}],
['1924-12-07','国民二军胡景翼督豫',{guominjun:'henan'}],
['1925-01-28','奉军南下占江苏、上海',{feng:'jiangsu'}],
['1925-04-24','张宗昌督鲁',{feng:'shandong -weihai'}],
['1925-08-29','姜登选督皖, 奉系势力直抵长江; 国民军入陕',{feng:'anhui',guominjun:'shaanxi'}],
['1925-10-20','孙传芳起兵逐奉, 16日占上海, 旋得南京, 称五省联军; 国民军刘郁芬入甘',{sun:'zhejiang fujian jiangxi anhui jiangsu -xuzhou -haizhou -suxian',guominjun:'gansu guyuan yinchuan zhongwei jinjipu yanchi alashan'}],
['1925-11-08','孙传芳占徐州; 国民政府二次东征, 惠州 (10月14日)、潮汕 (11月4日) 平',{sun:'xuzhou haizhou suxian',guofu:'huizhou_g haifeng heyuan chaozhou meizhou'}],
['1925-12-24','国民军占天津; 同日郭松龄反奉兵败',{guominjun:'tianjin jidong cangzhou'}],
['1926-02','国民革命军平南路及海南, 广东统一',{guofu:'gaozhou yangjiang leizhou'}],
['1926-03-02','吴佩孚再起, 取河南',{zhi:'henan'}],
['1926-03-15','两广统一, 广西归国民政府',{guofu:'guangxi'}],
['1926-03-23','奉鲁军复天津',{feng:'tianjin jidong cangzhou'}],
['1926-04-15','国民军退出北京, 守南口; 吴佩孚部据保定以南',{zhi:'baoding shijiazhuang xingtai handan hengshui'}],
['1926-07-11','北伐: 国民革命军克长沙',{guofu:'hunan -yuezhou'}],
['1926-08-15','奉军克南口 (14日), 国民军西退五原; 晋军入绥远',{feng:'zhangjiakou zhangbei duolun xilinhaote',jin:'jining guisui bailingmiao baotou'}],
['1926-08-22','国民革命军克岳阳',{guofu:'yuezhou'}],
['1926-09-07','克汉阳 (6日)、汉口',{guofu:'wuhan xianning honghu xiaogan daye'}],
['1926-10-10','克武昌',{guofu:'hubei -yichang -badong -enshi -xiangyang -yunyang'}],
['1926-11-08','克九江 (5日)、南昌',{guofu:'jiangxi'}],
['1926-11-21','东路军克漳州、泉州',{guofu:'zhangzhou longyan changting quanzhou'}],
['1926-12-18','东路军入福州 (守军9日投诚), 福建平; 鄂西12月中旬亦定',{guofu:'fujian hubei'}],
['1927-02-18','克杭州',{guofu:'zhejiang'}],
['1927-03-17','奉军南下入郑州, 直鲁军入苏皖北部',{feng:'anyang xinxiang zhengzhou kaifeng shangqiu baoding shijiazhuang xingtai handan hengshui'}],
['1927-03-22','上海工人第三次起义成功, 国民革命军入上海、苏州',{guofu:'shanghai songjiang suzhou changzhou'}],
['1927-03-24','克南京',{guofu:'nanjing zhenjiang wuhu xuancheng huizhou chizhou anqing liuan hefei'}],
['1927-04-18','蒋中正另立国民政府于南京, 宁汉分裂',{hanfu:'hubei hunan jiangxi',guofu:'@guofu -hubei -hunan -jiangxi'}],
['1927-05-26','冯玉祥东出潼关, 克洛阳',{guominjun:'luoyang shanxian'}],
['1927-06-01','武汉军与冯玉祥会师郑州、开封, 河南归冯; 吴佩孚败走入川',{guominjun:'henan -anyang'}],
['1927-06-02','宁方克徐州; 6日阎锡山就任北方国民革命军总司令',{guofu:'xuzhou haizhou suxian bengbu bozhou fuyang shouxian jinzhai chuzhou yangzhou taizhou nantong yancheng huaiyin',jin:'@jin'}],
['1927-08-10','安国军 (孙传芳、张宗昌) 反攻, 复得徐州 (7月24日) 与江北; 孙部月末败于龙潭',{feng:'xuzhou haizhou suxian bengbu chuzhou yangzhou taizhou nantong yancheng huaiyin'}],
['1927-09-16','宁汉合流',{guofu:'@hanfu'}],
['1927-10-27','毛泽东率秋收起义部队上井冈山',{'guofu+redbase':'yongxin'}],
['1927-11-21','海陆丰苏维埃成立; 宁方16日克蚌埠',{'guofu+redbase':'haifeng',guofu:'bengbu chuzhou yangzhou taizhou nantong'}],
['1927-12-16','国民革命军再克徐州',{guofu:'xuzhou haizhou suxian yancheng huaiyin'}],
['1928-03-01','海陆丰苏区失陷',{guofu:'haifeng'}],
['1928-05-01','二次北伐克济南, 张宗昌北走',{guofu:'shandong -weihai -dezhou'}],
['1928-05-11','济南惨案: 日军占济南与胶济沿线 (至1929年5月)',{'guofu+riben':'jinan zibo weixian jiaoxian qingdao'}],
['1928-05-31','晋军克石家庄、保定; 冯军入冀南',{jin:'shijiazhuang baoding',guominjun:'anyang handan xingtai hengshui dezhou'}],
['1928-06-08','张作霖出关 (4日炸死于皇姑屯), 阎锡山部入北京; 12日得天津。北京改称北平',{jin:'tianjin cangzhou zhangjiakou zhangbei duolun xilinhaote',roc:'beiping'}],
['1928-09-23','直鲁军残部缴械于滦东',{jin:'jidong shanhaiguan'}],
['1928-12-29','张学良通电易帜, 形式上全国统一; 各省仍多由地方军人自治',{
  roc:'@feng @jin @guominjun @guofu @dianxi @qian @chuan @xinj @majia','roc+riben':'@guofu+riben','roc+redbase':'@guofu+redbase'}]
];
// 国民政府时期: 内战、苏区、东北与新疆
var NANJING=[
['1929-01-14','红四军离井冈山, 转战赣南',{'roc+redbase':'xingguo',roc:'yongxin'}],
['1929-05-20','日军撤离山东',{roc:'jinan zibo weixian jiaoxian qingdao'}],
['1929-06','红四军开辟闽西根据地',{'roc+redbase':'longyan'}],
['1929-11-27','中东路事件: 苏军占满洲里 (20日)、海拉尔',{'roc+sulian':'hailaer'}],
['1929-12-11','百色起义, 右江苏维埃成立',{'roc+redbase':'baise donglan'}],
['1929-12-22','《伯力议定书》, 苏军撤出',{roc:'hailaer'}],
['1930-02-01','龙州起义 (3月下旬失守)',{'roc+redbase':'longzhou'}],
['1930-03-25','龙州失守; 鄂豫皖苏区形成',{'roc+redbase':'hongan jinzhai',roc:'longzhou'}],
['1930-04-01','中原大战: 阎锡山、冯玉祥、李宗仁联合反蒋',{'roc+fanjiang':'shanxi shaanxi gansu ningxia hebei henan guangxi bozhou jining guisui bailingmiao baotou wuyuan yikezhao zhangjiakou zhangbei duolun -shanhaiguan -xinyang -huangchuan -baise -donglan'}],
['1930-05-16','中央军克归德 (商丘)',{roc:'shangqiu bozhou'}],
['1930-06-08','桂军、张发奎部入长沙 (4日)、岳阳',{'roc+fanjiang':'yongzhou hengyang changsha yuezhou'}],
['1930-06-25','晋军克济南',{'roc+fanjiang':'dezhou jinan taian'}],
['1930-07-04','桂军败退广西; 湘鄂西、湘鄂赣、赣东北苏区相继成片',{roc:'yongzhou hengyang changsha yuezhou','roc+redbase':'honghu pingjiang xiushui yiyang_j'}],
['1930-08-15','中央军复济南',{roc:'jinan taian'}],
['1930-09-22','张学良拥蒋入关 (18日通电), 东北军接收平津',{roc:'beiping tianjin jidong cangzhou dezhou baoding'}],
['1930-10-01','英国交还威海卫',{roc:'weihai'}],
['1930-10-06','中央军克开封、郑州; 红军4日克吉安, 赣西南苏区成片',{roc:'henan','roc+redbase':'jian ruijin ningdu changting'}],
['1930-11-04','阎锡山、冯玉祥通电下野, 中原大战结束; 红七军离右江北上',{roc:'@fanjiang baise'}],
['1930-11-18','国军复吉安, 对中央苏区首次"围剿"',{roc:'jian'}],
['1931-02','大白寺之争: 藏军占甘孜、瞻化',{'roc+gaxia':'ganzi'}],
['1931-05-28','汪精卫、陈济棠、李宗仁另立国民政府于广州; 后改西南政务委员会, 两广半独立至1936年',{'roc+xinan':'guangdong guangxi -guangzhouwan -donglan'}],
['1931-09-21','九一八事变: 日军占沈阳、长春 (19日)、吉林',{'roc+riben':'shenyang tieling liaoyang yingkou fuxian andong siping changchun jilinshi'}],
['1931-11-07','中华苏维埃共和国成立于瑞金',{'roc+redbase':'guangchang'}],
['1931-11-19','江桥抗战后日军占齐齐哈尔',{'roc+riben':'qiqihaer baicheng'}],
['1932-01-03','日军占锦州',{'roc+riben':'jinzhou suizhong fuxin'}],
['1932-02-05','日军占哈尔滨',{'roc+riben':'haerbin suihua yanji tonghua tongliao'}],
['1932-03-01','伪满洲国宣布成立; 民国与国际联盟不予承认',{'roc+manzhouguo':'heilongjiang jilin liaoning hailaer zhalantun wangyemiao tongliao -guandong -chaoyang'}],
['1932-10-08','岗拖协定, 川藏以金沙江为界',{roc:'ganzi dege'}],
['1932-10-12','红四方面军离鄂豫皖西去; 洪湖苏区亦失; 右江余部溃散',{roc:'hongan jinzhai honghu donglan'}],
['1932-12-25','红四方面军入川, 占通江',{'roc+redbase':'tongjiang'}],
['1933-01-03','日军占山海关',{'roc+riben':'shanhaiguan'}],
['1933-02-28','第四次反"围剿"胜, 中央苏区极盛, 北抵建宁、黎川',{'roc+redbase':'shaowu yongan'}],
['1933-03-04','日军占承德, 热河并入伪满',{'roc+manzhouguo':'rehe chaoyang chifeng'}],
['1933-04-12','迪化政变, 盛世才主新; 南疆各地自立',{'roc+sheng':'xinjiang aksaichin'}],
['1933-05-22','日军越长城, 占滦东、密云',{'roc+riben':'jidong'}],
['1933-05-31','《塘沽协定》, 冀东为非武装区',{roc:'jidong shanhaiguan'}],
['1933-09-22','李守信附日, 据多伦, 立察东特别自治区',{'roc+mengjiang':'duolun'}],
['1933-10-20','川陕苏区极盛, 红军克宣汉、达县',{'roc+redbase':'daxian'}],
['1933-11-12','沙比提大毛拉等于喀什立"东突厥斯坦伊斯兰共和国"',{'roc+dongtu':'kashi shache hetian puli'}],
['1933-11-20','闽变: 第十九路军立人民革命政府于福州',{'roc+fuguo':'fuzhou quanzhou zhangzhou ningde nanping'}],
['1934-01-21','闽变败',{roc:'@fuguo'}],
['1934-02-06','马仲英部马福元占喀什回城',{'roc+ma36':'kashi'}],
['1934-04-20','马部南下, 占莎车、和阗, "东突厥斯坦"政权瓦解',{'roc+ma36':'shache hetian puli ruoqiang'}],
['1934-04-28','中央苏区失广昌; 川军夺回达县',{roc:'guangchang shaowu daxian'}],
['1934-07','马仲英走苏联, 第三十六师退据和阗; 陕甘边、陕北苏区渐成片',{'roc+sheng':'kashi shache puli','roc+redbase':'huanxian'}],
['1934-10-16','中央红军开始长征',{roc:'xingguo longyan yongan'}],
['1934-11-10','国军入瑞金; 红二、六军团开辟湘鄂川黔苏区, 24日克大庸',{roc:'ruijin ningdu changting pingjiang xiushui','roc+redbase':'sangzhi yongshun'}],
['1935-01-07','中央红军占遵义; 赣东北苏区失陷',{'roc+redbase':'zunyi',roc:'yiyang_j'}],
['1935-03-28','红四方面军渡嘉陵江, 弃川陕苏区; 中央红军四渡赤水后南下',{'roc+redbase':'guangyuan mianyang',roc:'tongjiang zunyi'}],
['1935-06-12','红一、红四方面军会师懋功',{'roc+redbase':'maoxian aba songpan',roc:'guangyuan mianyang'}],
['1935-10-19','中央红军抵吴起镇; 红四方面军南下天全、芦山',{'roc+redbase':'yanan yaan',roc:'maoxian songpan'}],
['1935-11-19','红二、六军团长征, 弃湘鄂川黔苏区',{roc:'sangzhi yongshun'}],
['1935-11-25','殷汝耕立冀东防共自治委员会于通县',{'roc+jidongz':'jidong shanhaiguan'}],
['1935-12-29','李守信部占察北六县',{'roc+mengjiang':'zhangbei'}],
['1936-02','红四方面军退入康北',{'roc+redbase':'ganzi',roc:'yaan aba'}],
['1936-05-12','德王立蒙古军政府于嘉卜寺 (化德)',{'roc+mengjiang':'xilinhaote bailingmiao'}],
['1936-06','红军西征, 占盐池、豫旺; 红四方面军旋北上会师',{'roc+redbase':'yanchi',roc:'ganzi'}],
['1936-07-18','陈济棠下野, 广东归中央',{roc:'guangdong -guangzhouwan'}],
['1936-09-17','桂系与中央和解',{roc:'guangxi'}],
['1936-11-24','傅作义复百灵庙',{roc:'bailingmiao'}],
['1936-12-18','西安事变 (12日) 后红军接防延安、庆阳',{'roc+redbase':'qingyang luochuan'}]
];
// 全面抗战
var RESIST=[
['1937-07-30','七七事变后日军占北平 (29日)、天津',{'roc+riben':'beiping tianjin'}],
['1937-08-27','日军占张家口',{'roc+riben':'zhangjiakou'}],
['1937-09-13','日军占大同; 新疆盛世才平定三十六师, 得和阗',{'roc+riben':'datong','roc+sheng':'hetian ruoqiang'}],
['1937-09-24','日军占保定、沧州',{'roc+riben':'baoding cangzhou'}],
['1937-10-17','日军占石家庄 (10日)、归绥 (14日)、包头',{'roc+riben':'shijiazhuang xingtai handan dezhou hengshui','roc+mengjiang':'jining guisui baotou bailingmiao'}],
['1937-11-08','日军占太原; 安阳5日失守',{'roc+riben':'taiyuan yangquan xinxian shuoxian anyang'}],
['1937-11-12','日军占上海; 苏州、嘉兴19日失守',{'roc+riben':'shanghai songjiang suzhou jiaxing'}],
['1937-11-22','察南、晋北、蒙古联盟三自治政府合为蒙疆联合委员会',{'roc+mengjiang':'zhangjiakou datong shuoxian'}],
['1937-12-13','日军陷南京, 屠城; 湖州、常州、镇江、芜湖已先失',{'roc+riben':'nanjing zhenjiang changzhou huzhou wuhu yangzhou'}],
['1937-12-27','日军占杭州 (24日)、济南',{'roc+riben':'hangzhou jinan zibo huimin'}],
['1938-01-11','日军占青岛 (10日)、济宁; 晋察冀边区10日成立于阜平, 八路军入晋西北',{'roc+riben':'taian yanzhou qingdao jiaoxian weixian','roc+redbase':'wutai xingxian'}],
['1938-02-28','日军占蚌埠、新乡、临汾, 3月6日占运城; 伪冀东并入北平临时政府',{'roc+riben':'bengbu chuzhou xinxiang linfen yuncheng jidong shanhaiguan liaocheng'}],
['1938-04-25','台儿庄大捷 (7日); 日军占南通、临沂; 八路军据太行、冀南',{'roc+riben':'nantong linyi yantai laiyang weihai','roc+redbase':'changzhi','roc+riben+redbase':'xingtai hengshui'}],
['1938-05-19','日军占徐州、合肥 (14日)、厦门 (13日)',{'roc+riben':'xuzhou taierzhuang suxian heze shangqiu hefei puyang'}],
['1938-06-12','日军占开封 (6日)、安庆; 9日花园口决堤',{'roc+riben':'kaifeng anqing'}],
['1938-07-26','日军占九江; 八路军据冀中',{'roc+riben':'jiujiang','roc+riben+redbase':'baoding'}],
['1938-10-21','日军占信阳 (12日)、广州',{'roc+riben':'xinyang guangzhou'}],
['1938-10-27','日军占武汉三镇, 战事转入相持',{'roc+riben':'wuhan huanggang daye xianning xiaogan hongan chizhou'}],
['1938-11-11','日军占岳阳',{'roc+riben':'yuezhou baoan'}],
['1939-03-04','日军占淮阴 (1日)、海州; 八路军一一五师入鲁',{'roc+riben':'huaiyin haizhou yancheng','roc+riben+redbase':'heze huimin'}],
['1939-03-27','日军占南昌',{'roc+riben':'nanchang'}],
['1939-06-21','日军占汕头, 27日占潮安',{'roc+riben':'chaozhou'}],
['1939-11-24','日军占南宁',{'roc+riben':'nanning qinzhou longzhou'}],
['1940-02','八路军接防绥德, 据晋西北',{'roc+redbase':'suide lishi'}],
['1940-06-12','日军占宜昌',{'roc+riben':'yichang jingzhou jingmen honghu'}],
['1940-08-20','百团大战; 八路军在冀鲁豫、鲁中、胶东立根据地',{'roc+riben+redbase':'yangquan shijiazhuang handan xinxian puyang linyi liaocheng laiyang'}],
['1940-10-10','新四军胜于黄桥, 据苏北',{'roc+riben+redbase':'yancheng huaiyin taizhou chuzhou'}],
['1940-11-17','日军撤出桂南 (10月30日弃南宁)',{roc:'nanning qinzhou longzhou'}],
['1941-04-20','日军占绍兴 (17日)、宁波、福州 (21日)',{'roc+riben':'shaoxing ningbo fuzhou'}],
['1941-05-27','中条山之战, 日军占晋南; 新四军五师据鄂豫边',{'roc+riben':'jincheng','roc+riben+redbase':'hongan xiaogan'}],
['1941-09-03','国军复福州',{roc:'fuzhou'}],
[1941.98,'1941年12月25日: 香港守军降',{riben:'hongkong'}],
['1942-05-10','滇西失守: 日军占畹町 (3日)、腾冲, 止于怒江; 冀中五一"扫荡"',{'roc+riben':'tengchong baoding hengshui'}],
['1942-05-28','浙赣会战: 日军占金华',{'roc+riben':'jinhua'}],
['1942-06-15','日军占衢州 (7日)、上饶, 打通浙赣线',{'roc+riben':'quzhou shangrao'}],
['1942-08-28','日军撤出衢州、上饶, 仍据金华',{roc:'quzhou shangrao'}],
['1943-02-21','日军占雷州、广州湾',{'roc+riben':'leizhou','faguo+riben':'guangzhouwan'}],
['1944-04-22','一号作战: 日军占郑州',{'roc+riben':'zhengzhou'}],
['1944-05-25','日军占许昌 (1日)、洛阳, 平汉线打通',{'roc+riben':'xuchang zhumadian luoyang'}],
['1944-06-18','日军占长沙; 冀中、胶东根据地恢复',{'roc+riben':'changsha xiangtan pingjiang yiyang','roc+riben+redbase':'baoding hengshui cangzhou yantai weixian'}],
['1944-08-08','衡阳苦守四十七日而陷',{'roc+riben':'hengyang'}],
['1944-09-11','盛世才调离新疆, 新疆归中央',{roc:'@sheng'}],
['1944-09-22','日军占零陵、全州、梧州',{'roc+riben':'yongzhou wuzhou zhaoqing'}],
['1944-10-04','日军再占福州; 11日占桂平',{'roc+riben':'fuzhou xunzhou'}],
[1944.78,'1944年10月11日: 唐努图瓦并入苏联',{sulian:'tuva'}],
['1944-11-11','日军占桂林、柳州',{'roc+riben':'guilin liuzhou pingle'}],
['1944-11-12','伊宁事变后立"东突厥斯坦共和国"临时政府',{'roc+sanqu':'yining'}],
['1944-11-24','日军占南宁, 大陆交通线贯通',{'roc+riben':'nanning longzhou qinzhou hechi'}],
['1944-12-02','日军陷独山, 贵阳震动',{'roc+riben':'dushan'}],
['1944-12-08','国军复独山',{roc:'dushan'}],
['1945-01-27','远征军复畹町 (20日), 滇西尽复; 日军占韶关、郴州, 2月占赣州',{'roc+riben':'shaoguan chenzhou jian ganzhou',roc:'tengchong'}],
['1945-04-08','日军占南阳、老河口; 八路军、新四军扩至十九块根据地',{'roc+riben':'nanyang','roc+riben+redbase':'jidong jincheng anyang xinxiang liuan huanggang shangqiu suxian weihai nantong yangzhou','roc+redbase':'jinzhai'}],
['1945-05-27','国军复福州 (18日)、南宁',{roc:'fuzhou nanning longzhou qinzhou hechi'}],
['1945-06-30','国军复柳州',{roc:'liuzhou xunzhou'}],
['1945-07-28','国军复赣州 (17日)、桂林; 三区军31日占塔城',{roc:'guilin pingle ganzhou jian wuzhou','roc+sanqu':'tacheng'}],
[1945.62,'1945年8月15日: 日本投降; 苏军占东北与热察, 各军争相受降',{
  roc:'@roc+riben @roc+mengjiang guangzhouwan','roc+redbase':'@roc+riben+redbase','roc+sulian':'@manzhouguo guandong duolun xilinhaote zhangbei','-':'hongkong dprk rok'}]
];
// 国共内战 —— 稳固占领者单色, 城乡分据或反复争夺者条纹
var CIVIL=[
['1945-08-23','八路军占张家口, 晋冀鲁豫、山东、苏北各根据地连片',{redbase:'yanan huanxian yanchi qingyang luochuan suide lishi xingxian wutai changzhi jincheng zhangjiakou handan xingtai hengshui baoding puyang liaocheng heze linyi laiyang yantai weihai huimin yancheng huaiyin','roc+redbase':'jidong cangzhou shijiazhuang yangquan xinxian datong jining weixian zibo taian yanzhou dezhou xinxiang anyang chuzhou taizhou nantong xinyang hongan suxian linfen haizhou'}],
['1945-09-08','三区军占阿山、乌苏, 止于玛纳斯河; 苏军让出热河、察北予八路军',{'roc+sanqu':'aletai wusu',redbase:'duolun xilinhaote zhangbei rehe chaoyang chifeng'}],
['1945-11-26','国军出山海关 (16日), 占锦州',{roc:'shanhaiguan suizhong jinzhou'}],
['1946-03-13','苏军撤离沈阳, 国军入城; 东北民主联军据南满、辽东',{roc:'shenyang tieling fuxin',redbase:'siping tonghua andong fuxian liaoyang yingkou tongliao wangyemiao'}],
['1946-04-18','东北民主联军占长春',{redbase:'changchun jilinshi baicheng'}],
['1946-04-28','东北民主联军占齐齐哈尔 (24日)、哈尔滨; 苏军5月3日撤毕, 仍驻旅大',{redbase:'heilongjiang yanji hailaer zhalantun'}],
['1946-05-28','国军占四平 (19日)、长春 (23日)、吉林, 止于松花江',{roc:'liaoyang yingkou siping changchun jilinshi'}],
['1946-06-30','全面内战: 26日起国军攻中原解放区, 李先念部突围',{roc:'xinyang hongan xiaogan huanggang jinzhai liuan'}],
['1946-07-01','新疆省联合政府成立, 三区仍自为治',{'roc+sanqu':'@sanqu'}],
['1946-08-28','国军占承德; 苏中解放军北撤',{roc:'rehe chaoyang nantong taizhou yangzhou chuzhou suxian'}],
['1946-09-19','国军占集宁 (14日)、菏泽、淮阴',{roc:'jining datong heze huaiyin'}],
['1946-10-11','国军占张家口、赤峰',{roc:'zhangjiakou zhangbei duolun chifeng'}],
['1946-11-02','国军占安东 (10月25日)、通化; 解放军守临江',{roc:'andong fuxian','roc+redbase':'tonghua'}],
['1947-02-15','国军占临沂; 解放军旋胜于莱芜',{'roc+redbase':'linyi yancheng'}],
['1947-03-19','国军占延安, 中共中央转战陕北',{roc:'yanan luochuan qingyang','roc+redbase':'suide huanxian yanchi'}],
['1947-06-10','东北夏季攻势: 解放军占通化、赤峰、安东',{redbase:'tonghua andong chifeng','roc+redbase':'siping jilinshi changchun fuxin'}],
['1947-08-27','刘邓大军入大别山; 陈谢兵团渡河入豫西、陕南',{'roc+redbase':'hongan jinzhai liuan huanggang huangchuan shanxian luoyang shangluo nanyang heze'}],
['1947-10-01','国军占烟台、威海, 胶东战局至顶点',{'roc+redbase':'yantai weihai laiyang'}],
['1947-11-12','解放军克石家庄',{redbase:'shijiazhuang yangquan'}],
['1947-12-28','解放军克运城',{redbase:'yuncheng'}],
['1948-03-13','东北冬季攻势: 解放军占辽阳、营口、吉林 (9日)、四平, 国军仅守长春、沈阳、锦州',{redbase:'liaoyang yingkou fuxian jilinshi siping fuxin'}],
['1948-04-05','解放军克洛阳',{redbase:'luoyang shanxian'}],
['1948-04-27','解放军复延安 (22日), 克潍县',{redbase:'yanan luochuan suide huanxian yanchi qingyang weixian zibo laiyang huimin'}],
['1948-05-17','解放军克临汾',{redbase:'linfen'}],
['1948-07-16','解放军克兖州 (13日)、襄阳; 开封6月22日一度易手',{redbase:'taian yanzhou xiangyang','roc+redbase':'kaifeng yunyang shangqiu'}],
['1948-09-24','济南战役',{redbase:'jinan dezhou linyi heze yantai weihai cangzhou'}],
['1948-10-24','辽沈战役: 锦州 (15日)、长春 (19日) 易手; 解放军占郑州 (22日)、开封',{redbase:'jinzhou changchun zhengzhou kaifeng xuchang'}],
['1948-11-02','解放军占沈阳, 东北底定; 南阳、承德、海州同月易手',{redbase:'shenyang tieling suizhong rehe chaoyang shanhaiguan nanyang duolun haizhou zhoukou zhumadian'}],
['1948-12-01','淮海战役: 国军弃徐州; 保定11月22日易手',{redbase:'xuzhou taierzhuang suxian shangqiu bozhou baoding huaiyin yancheng'}],
['1948-12-24','平津战役: 解放军占张家口; 唐山12日易手',{redbase:'zhangjiakou zhangbei jidong jining'}],
['1949-01-15','解放军克天津; 淮海战役10日结束',{redbase:'tianjin fuyang'}],
['1949-01-31','北平和平解放; 合肥 (21日)、扬州 (25日)、南通 (2月2日) 易手, 长江以北大部归解放军',{redbase:'beiping hefei bengbu shouxian chuzhou liuan jinzhai yangzhou taizhou nantong huangchuan xinyang hongan'}],
['1949-04-23','渡江战役: 解放军占南京; 月内得芜湖、常州、苏州',{redbase:'nanjing zhenjiang changzhou suzhou wuhu xuancheng huizhou chizhou anqing'}],
['1949-05-03','解放军占太原 (4月24日)、大同 (5月1日)、杭州; 数日内得安阳、新乡、金华、温州',{redbase:'taiyuan xinxian datong shuoxian anyang xinxiang hangzhou huzhou jiaxing yanzhou_z jinhua quzhou wenzhou shangrao'}],
['1949-05-20','解放军占武汉 (16日)、西安',{redbase:'wuhan huanggang daye xianning xiaogan suixian jiujiang xian weinan shangluo'}],
['1949-05-27','解放军占南昌 (22日)、上海、宁波',{redbase:'nanchang raozhou yiyang_j linchuan ruizhou xiushui shanghai songjiang shaoxing ningbo linhai lishui chongan nanping shaowu'}],
['1949-06-02','国军撤离青岛; 榆林1日和平易手',{redbase:'qingdao jiaoxian yulin'}],
['1949-07-16','扶眉战役后解放军占宝鸡 (14日)、宜昌',{redbase:'baoji yichang jingzhou jingmen honghu yunyang yuanzhou jian guangchang'}],
['1949-08-05','程潜、陈明仁于长沙起义',{redbase:'changsha yuezhou pingjiang xiangtan yiyang changde'}],
['1949-08-26','解放军占赣州 (14日)、福州 (17日)、兰州',{redbase:'jiangxi fuzhou ningde yongan lanzhou dingxi tianshui pingliang hezhou guyuan'}],
['1949-09-05','解放军占西宁',{redbase:'qinghai gannan'}],
['1949-09-25','绥远 (19日)、新疆和平起义; 解放军占银川 (23日)、酒泉; 漳州19日易手',{redbase:'guisui baotou bailingmiao wuyuan yikezhao ningxia alashan ejina wuwei zhangye jiuquan dunhuang xinjiang aksaichin quanzhou zhangzhou longyan changting','redbase+sanqu':'yining tacheng aletai wusu'}],
[1949.75,'1949年10月1日: 中华人民共和国成立。西藏由噶厦自理, 旅大有苏军驻守',{prc:'@redbase','prc+gaxia':'@gaxia','prc+sulian':'guandong'}],
['1949-10-14','解放军占衡阳 (8日)、广州; 厦门17日、汕头24日易手',{prc:'hunan guangzhou shaoguan lianxian huizhou_g heyuan meizhou haifeng chaozhou baoan jiangmen zhaoqing yangjiang'}],
['1949-11-15','解放军占贵阳; 恩施6日易手',{prc:'enshi badong guiyang zhenyuan tongren liping duyun dushan zunyi'}],
['1949-11-25','解放军占桂林 (22日)、柳州、梧州',{prc:'guilin pingle hexian liuzhou wuzhou yongan_g xunzhou hechi donglan gaozhou'}],
['1949-11-30','解放军占重庆',{prc:'chongqing qianjiang fuling wanxian luzhou chishui ankang bijie yulin_g'}],
['1949-12-09','解放军占南宁 (4日); 卢汉、刘文辉宣布起义, 滇、康易帜',{prc:'guangxi guizhou yunnan yaan chuanxi hanzhong wudu yibin neijiang -mengzi -menghai -songpan -maoxian -aba'}],
['1949-12-27','解放军占成都; 湛江19日易手',{prc:'sichuan chuanxi leizhou guangzhouwan -xichang'}],
['1950-02-19','滇南战役结束, 国军余部走缅甸',{prc:'yunnan'}],
['1950-03-27','解放军占西昌, 国军在大陆的据点尽失 (海南、舟山、台湾等见岛屿)',{prc:'xichang'}],
['1950-10-24','昌都战役 (19日占昌都)',{prc:'changdu mangkang chayu dingqing'}],
['1950-12','苏联移交旅大行政权 (海军基地1955年5月交还)',{prc:'guandong'}]
];

// ---------- 由流水账生成疆界帧 ----------
var D=window.DISTRICTS, find=function(id){ return P.filter(function(p){ return p.id===id; })[0]; };
// 本土不在流水账内的政权: 起始年 (此前的疆界帧见各自的文件) 与本土
var HOME={eguo:[START,1917.85,['russia']], sulian:[1917.85,END,['russia']], riben:[T('1894-10-25'),1945.62,find('riben').frames[0].u]};
// 依据等级: 有条约或多种来源者 B, 其余只据通史条目者 C
var GRADE={qing:'B',eguo:'B',sulian:'B',riben:'B',prc:'B',mongolia:'B',jiaozhou:'A',weihaiwei:'A',faguo:'A',manzhouguo:'B'};
var FRONTIER={bogd:1,mongolia:1,gaxia:1,dongtu:1,ma36:1,sheng:1,sanqu:1,kashgaria:1,kuche:1,qingzhen:1,hetan:1,taranchi:1};
function srcsAt(id,t){ return [37, FRONTIER[id]?43: t<1884?38: t<1911.7?39: t<1930.9?40: t<1945.62?41:42]; }

var holder={}, frames={};      // 区 → 持有者; 政权 → 疆界帧
function units(list){          // '省 区 -区 @政权' → 区名表
  var out=[];
  list.split(' ').forEach(function(w){
    var minus=w[0]==='-', k=minus?w.slice(1):w;
    var add=k[0]!=='@' ? D[k]||[k] : Object.keys(holder).filter(function(u){
      return k.indexOf('+')>0 ? holder[u]===k.slice(1) : holder[u].split('+').indexOf(k.slice(1))>=0;
    });
    out=minus ? out.filter(function(u){ return add.indexOf(u)<0; }) : out.concat(add);
  });
  out.forEach(function(u){ if(!window.UNITS[u]) throw Error('no unit '+u); });
  return out;
}
function landOf(id){           // 该政权此刻所据, 与其中是否有压在他国之上的争夺地
  var own=[], ov=0;
  for(var u in holder){ var i=holder[u].split('+').indexOf(id); if(i>=0) own.push(u); if(i>0) ov=1; }
  var has=function(u){ return own.indexOf(u)>=0; }, whole=[];
  for(var p in D) if(D[p].every(has)){ whole.push(p); own=own.filter(function(u){ return D[p].indexOf(u)<0; }); }
  return {u:whole.concat(own).sort(), ov:ov};
}
function record(ids,t,note){
  ids.forEach(function(id){
    var home=HOME[id], fs=frames[id]||(frames[id]=[]), last=fs[fs.length-1], land=landOf(id);
    if(last&&!last.t) last.t=t;
    if(home&&(t<home[0]||t>=home[1])||!home&&!land.u.length) return;
    var fr={f:t, g:GRADE[id]||'C', srcs:srcsAt(id,t), note:note, keep:1, u:(home?home[2]:[]).concat(land.u)};
    if(land.ov) fr.ov=1;
    if(last&&last.f===t) fs.pop();
    fs.push(fr);
  });
}
var log=[[START,'1840年6月: 鸦片战争爆发; 1842年8月29日《南京条约》割香港岛',OPEN]].concat(LATE_QING,BEIYANG,NANJING,RESIST,CIVIL)
  .map(function(e,i){ return {t:T(e[0]), i:i, note:say(e[0],e[1]), to:e[2]}; })
  .concat(Object.keys(HOME).map(function(id){ return {t:HOME[id][0], i:-1, note:'本土', to:{}, id:id}; }))
  .sort(function(a,b){ return a.t-b.t||a.i-b.i; });
log.forEach(function(e){
  var touched=e.id?[e.id]:[], next=[];
  for(var who in e.to) next.push([who,units(e.to[who])]);     // 先按事前的归属解出地域, 再一并改写
  next.forEach(function(x){
    x[1].forEach(function(u){
      if(holder[u]) touched=touched.concat(holder[u].split('+'));
      if(x[0]==='-') delete holder[u]; else holder[u]=x[0];
    });
    if(x[0]!=='-') touched=touched.concat(x[0].split('+'));
  });
  record(touched.filter(function(id,i){ return touched.indexOf(id)===i; }),e.t,e.note);
});
for(var k in frames) frames[k].forEach(function(f){ if(!f.t) f.t=END; });

// ---------- 政权 ----------
// N(id, 国号, 单字, 颜色, 都城, 开创, 结局, 人口, 概述, 其他字段): 起讫即疆界帧的起讫
function N(id,n,abbr,c,cap,fdr,lr,pop,note,more){
  var fs=frames[id]; if(!fs) throw Error('no land for '+id);
  delete frames[id];
  P.push(Object.assign({id:id,n:n,abbr:abbr,c:c,tp:'s',fill:0.3,cap:cap,fdr:fdr,lr:lr,pop:pop,note:note,
    srcs:srcsAt(id,fs[0].f).slice(1),f:fs[0].f,t:fs[fs.length-1].t,frames:fs},more||{}));
}
// 已在他处立项的政权: 接上流水账所生各帧
function join(id){
  var p=find(id); p.frames=p.frames.concat(frames[id]).sort(function(a,b){ return a.f-b.f; }); delete frames[id];
}
['qing','eguo','sulian','riben'].forEach(join);

// 晚清
N('taiping','太平天国','太','#C2185B','天京(今南京, 1853-03-19定都)','天王洪秀全(1851-01-11金田起义)','幼天王洪天贵福; 1864-07-19天京陷落, 余部至1866年2月7日败于嘉应州',[[1860,'控制区约3000万人; 战乱波及人口损失估计5000万-1亿(《中国人口史》)']],'与清廷划江而治十余年, 北伐西征; 天京事变(1856)由盛转衰, 1860年后东取苏浙; 湘军攻陷天京。与清界域交叠处以条纹表示拉锯。',{srcs:[10,7,38]});
N('nian','捻军','捻','#2A7F8E','雉河集(今涡阳)','张乐行(1855年推为盟主)','1863年3月失雉河集, 张乐行就擒; 余部流动作战, 1868年8月覆没',[[1855,'部众号称十万']],'淮北结"捻"自保而反清, 与太平军呼应; 后期以骑兵流动作战, 1865年击毙僧格林沁。图中只绘淮北根据地。');
N('miao','苗民军(张秀眉)','苗','#8E5B2A','台拱(今台江)','张秀眉(1855年4月30日起事)','1872年5月乌鸦坡之败, 张秀眉被俘',[[1858,'部众数十万(传)']],'抗粮而起, 据黔东南十八年; 贵州同时有号军、侗民诸部起事, 图中从略。');
N('dacheng','大成国','成','#5B8C2A','秀京(浔州府, 今桂平)','陈开、李文茂(天地会, 1855年)','1861年8月浔州陷, 陈开被杀; 余部至1864年',[[1857,'不详']],'广东洪兵围广州不克, 溯西江入桂所建; 改元洪德, 铸"平靖通宝"。');
N('dianhui','大理政权(杜文秀)','杜','#1E8449','大理','总统兵马大元帅杜文秀(1856年)','1872年12月26日杜文秀服毒, 翌日清军入城',[[1867,'不详; 据有云南约半']],'云南汉回仇杀激成; 联合回、汉、彝、白诸族, 遥奉太平天国。最盛时东围昆明。');
N('yingfa','英法联军占领区','联','#34495E','—(广州设三人委员会)','第二次鸦片战争(1856-1860)','1861年10月21日交还广州',[[1858,'不详']],'广州由联军委员会与清巡抚共治近四年, 为列强首次占领中国省城。');
N('shanhui','陕甘回民军','回','#16705A','金积堡·河州·西宁·肃州(各自为政)','1862年夏起事于同州、渭南','1873年11月4日肃州陷, 马文禄被杀',[[1862,'不详; 战乱、饥疫致陕甘人口锐减']],'各部互不统属: 陕西诸营据董志原, 马化龙据宁夏金积堡, 马占鳌据河州, 马桂源据西宁, 马文禄据肃州。后左宗棠次第平定。');
N('kuche','库车政权(热西丁和卓)','库','#C06C2C','库车','热西丁和卓(1864年6月)','1867年为阿古柏所灭',[[1864,'不详']],'新疆1864年诸起事之首, 一度据有东四城。');
N('qingzhen','清真国(妥得璘)','妥','#2E8B57','乌鲁木齐','妥得璘(妥明, 1864年)','1870年为阿古柏所并',[[1865,'不详']],'乌鲁木齐绿营回兵起事所立, 号"清真王"; 据北疆东部与吐鲁番。');
N('hetan','和阗政权(哈比布拉)','和','#B03A5B','和阗','哈比布拉(1864年)','1867年初为阿古柏诱杀',[[1864,'不详']],'1864年自立的绿洲小国。');
N('taranchi','伊犁苏丹国','伊','#3F6FB5','宁远(今伊宁)','1864年11月立苏丹, 后归艾拉汗','1871年7月4日降俄',[[1870,'不详']],'维吾尔 (塔兰奇) 与回民起事所立; 1866年3月破惠远城, 伊犁将军明绪死之。');
N('kashgaria','哲德沙尔(阿古柏)','阿','#9B59B6','喀什噶尔','阿古柏(1865年自浩罕入喀什)','1877年12月18日清军复喀什, 次年1月2日复和阗',[[1870,'约百万(推测)']],'乘新疆变乱割据南疆, 1870年取吐鲁番、乌鲁木齐; 1873年受奥斯曼册封; 左宗棠西征收复。',{srcs:[10,25,36,43]});
// 只有岛屿的政权, 不在流水账内 (归属见 islands.js)
frames.taiwanguo=[{f:1895.3945,t:1895.8027,g:'B',srcs:[10,15],note:'岛屿见归属年表',ps:[]}];
N('taiwanguo','台湾民主国','台','#2E8B57','台北→台南','总统唐景崧(1895年5月25日); 后刘永福主事于台南','1895年10月21日日军入台南',[[1895,'台湾汉民约250余万(估计)']],'马关割台后绅民自立以拒日, 年号永清; 唐景崧6月初内渡, 义军与黑旗军转战五月。',{srcs:[10,15]});
N('jiaozhou','德租胶州湾','德','#4B4B4B','青岛','德国海军(1897年11月14日)','1914年11月7日降于日英联军',[[1913,'不详']],'借巨野教案强占, 面积552平方公里; 筑胶济铁路, 以山东为势力范围。',{keep:1,fill:0.05});
N('faguo','法租广州湾','法','#3949AB','白雅特城(今湛江)','法国海军(1898年4月22日)','1945年8月18日签约交还中国',[[1935,'约20余万']],'租期99年, 由法属印度支那总督管辖; 1943年2月为日军所占。',{keep:1,fill:0.05});
N('weihaiwei','英租威海卫','威','#8B3A2A','爱德华港(今威海)','英国海军(1898年5月24日)','1930年10月1日交还中国',[[1901,'约12万余']],'租期与俄租旅顺相同; 1930年提前交还。',{keep:1,fill:0.05});
N('lianjun','八国联军占领区','联','#34495E','—(天津设都统衙门)','英、俄、日、法、德、美、意、奥(1900年)','1902年8月15日交还天津',[[1900,'不详']],'1901年9月7日《辛丑条约》; 此后列强得驻兵京津铁路沿线。俄军同时占领东北, 另绘。');
// 清末至民初
N('geming','革命军(独立各省)','革','#2E6DB4','武昌','1911年10月10日武昌起义, 推黎元洪为都督','1912年1月1日并为中华民国临时政府',[[1911,'独立诸省合计约2亿余(估计)']],'两月之内十余省宣布脱离清廷, 各立军政府; 多由新军、会党与谘议局士绅合作。',{srcs:[15,40]});
N('bogd','外蒙古(博克多汗国)','蒙','#717D8A','库伦(今乌兰巴托)','哲布尊丹巴呼图克图八世(1911年12月)','1919年11月22日撤销自治',[[1918,'约54万余']],'1911年12月宣布独立, 1915年《中俄蒙协约》改为民国宗主权下的自治。民国始终主张主权, 故以条纹表示。',{srcs:[15,43]});
N('roc','中华民国','民','#2E6DB4','南京→北京(北洋)→南京(1927)→重庆(战时)→南京','临时大总统孙中山(1912-01-01就职)','—(1949年后政府迁台; 大陆图示至1950年5月海南易手止)',[[1912,'约4.3亿(内务部统计估算)'],[1947,'461,006,285人(内政部户政统计)']],'1912-02-12清帝退位; 1916-1928年军阀割据, 各系另行着色, 其间本色只示北京政府所在、未归一系的省区与主张主权之地; 1928东北易帜形式统一; 1931九一八、1937全面抗战(沦陷区以条纹交叠显示)、1945光复台湾; 1946-1949国共内战。',{tp:'c',cut:['yingguo','putaoya','nibor','budan','tuwa'],t:1950.35,srcs:[15,1,7,40,41,42]});
N('gaxia','西藏地方(噶厦)','藏','#8E6BBF','拉萨','十三世达赖喇嘛(1913年)','1951年5月23日签订《十七条协议》',[[1950,'约百万余(估计)']],'清亡后驱逐驻军, 由噶厦自理内外事务; 中华民国与中华人民共和国始终主张主权, 各国亦未承认其独立, 故以条纹表示。1918年据昌都、德格, 1932年退至金沙江。',{srcs:[43]});
N('taoyuan','二次革命讨袁各省','讨','#C2185B','南京','李烈钧、黄兴等(1913年7月)','1913年9月1日南京陷',[[1913,'不详']],'宋教仁遇刺与善后大借款激成; 国民党六省起兵, 不足两月而败。');
N('huguo','护国军(独立各省)','护','#C2185B','昆明→肇庆(军务院)','蔡锷、唐继尧(1915年12月25日)','1916年7月14日军务院撤销',[[1916,'不详']],'反对袁世凯称帝; 1916年3月22日袁撤销帝制, 6月6日死。');
// 军阀 (名义上同属中华民国)
N('wan','皖系','皖','#7D3C98','北京(段祺瑞主政时)·杭州','段祺瑞','1920年败于直系, 1924年10月失浙沪',[[1919,'不详']],'得日本借款, 主武力统一; 督军有倪嗣冲、张怀芝、李厚基、陈树藩、卢永祥等。名义上同属中华民国。');
N('zhi','直系','直','#C9A227','保定·洛阳·武汉','冯国璋; 曹锟、吴佩孚','1927年6月吴佩孚败走入川',[[1923,'不详']],'1920年败皖、1922年败奉, 控制北京政府至1924年10月北京政变。名义上同属中华民国。');
N('feng','奉系','奉','#2E8B3D','奉天(今沈阳)','张作霖(1916年督奉)','1928年12月29日张学良易帜',[[1928,'东三省约2800余万(估计)']],'据东三省, 三度入关; 1926-1928年控制北京政府, 1927年张作霖称安国军大元帅。名义上同属中华民国。');
N('jin','晋系(阎锡山)','晋','#CA6F1E','太原','阎锡山(1911年任都督)','1928年统一后仍主晋; 1930年败而复起, 至1949年',[[1920,'山西约1100余万(估计)']],'保境安民, 善于择主; 1927年6月改奉三民主义。名义上同属中华民国。');
N('dianxi','滇系(唐继尧·龙云)','滇','#117A8B','昆明','唐继尧(1913年督滇)','1927年龙云继起, 1928年归国民政府',[[1920,'不详']],'护国首义之省, 屡出兵川、黔、桂。名义上同属中华民国。');
N('qian','黔系','黔','#5D8AA8','贵阳','刘显世; 后袁祖铭、周西成','1928年归国民政府',[[1920,'不详']],'介于滇、川、桂之间, 内争频仍。名义上同属中华民国。');
N('chuan','川军','川','#7A8B2A','成都·重庆','熊克武、刘湘、杨森、刘文辉等','1928年归国民政府, 防区制至1935年',[[1920,'四川约5000万(估计)']],'诸军分据防区, 混战四百余次; 1920年前滇黔军亦驻川中。名义上同属中华民国。');
N('gui','桂系(陆荣廷·李宗仁)','桂','#AF4B7D','南宁','陆荣廷; 1924年起为李宗仁、白崇禧、黄绍竑','1926年3月15日归国民政府',[[1920,'不详']],'1916-1920年兼有广东; 1921年为粤军所破, 次年复起, 新桂系1925年统一广西。名义上同属中华民国。');
N('xiang','湘军(联省自治)','湘','#C0562F','长沙','谭延闿、赵恒惕','1926年唐生智归国民政府, 7月北伐军入长沙',[[1922,'不详']],'居南北之间, 屡为战场; 1922年颁省宪, 行联省自治。名义上同属中华民国。');
N('xinj','新疆(杨增新·金树仁)','新','#6B7F3A','迪化(今乌鲁木齐)','杨增新(1912年督新)','1928年7月7日杨增新遇刺, 金树仁继之; 12月归国民政府',[[1920,'约250万(估计)']],'闭关自守十六年, 奉北京政府正朔而内政自专。');
N('majia','西北马家(宁海)','马','#3B7A57','西宁·宁夏','马麒(宁海镇守使)、马福祥(宁夏护军使)','1928年归国民政府, 后分主宁、青两省',[[1920,'不详']],'河州回民诸马, 清末归附左宗棠、董福祥者之后。名义上同属中华民国。');
N('guofu','国民政府(护法军·北伐军)','粤','#1F9BCF','广州→南京(1927年4月)','孙中山(1917年护法)','1928年12月29日东北易帜, 为全国政府',[[1926,'不详']],'1918年援闽粤军始有地盘, 1920年回粤; 1925年7月1日在广州改组为国民政府, 1926年7月北伐, 两年而抵北京。',{srcs:[40]});
N('fubi','清(张勋复辟)','清','#B7950B','北京','张勋拥溥仪(1917年7月1日)','7月12日讨逆军入京',[[1917,'不详']],'辫子军入京调停府院之争, 乘机复辟, 历时十二日。');
N('chenjm','陈炯明·邓本殷','陈','#6C5B7B','惠州','陈炯明(1922年6月16日)','1925年11月失东江; 1926年2月南路、海南平',[[1923,'不详']],'主联省自治, 与孙中山决裂; 1923年退守东江, 邓本殷另据高雷钦廉与海南。');
N('guominjun','国民军(冯玉祥)','冯','#8A1C4A','张家口→五原→西安→开封','冯玉祥、胡景翼、孙岳(1924年10月)','1928年归国民政府编制; 1930年中原大战后瓦解',[[1925,'不详']],'北京政变逐溥仪出宫; 1926年败于直奉联军, 9月五原誓师响应北伐。名义上同属中华民国。');
N('sun','五省联军(孙传芳)','孙','#B8860B','南京','孙传芳(1925年10月)','1927年6月失江北, 残部编入奉系安国军',[[1926,'苏浙皖闽赣合计约1亿余(估计)']],'出自直系, 逐奉而有东南五省; 1926年11月败于江西; 1927年8月渡江反攻, 败于龙潭。名义上同属中华民国。');
N('hanfu','武汉国民政府','汉','#C0392B','武汉','汪精卫、徐谦等(1927年)','1927年9月16日宁汉合流',[[1927,'不详']],'国民党左派与中共合作; 7月15日"分共", 9月并入南京。');
N('fanjiang','反蒋联军(中原大战)','反','#CA6F1E','北平','阎锡山、冯玉祥、李宗仁(1930年4月1日)','1930年11月4日阎、冯下野',[[1930,'参战双方逾百万']],'民国规模最大的内战, 历时七月; 张学良入关而胜负定。');
N('xinan','两广(西南政务委员会)','粤','#AF4B7D','广州','陈济棠、李宗仁(1931年5月28日)','1936年7月陈济棠下野, 9月桂系和解',[[1935,'不详']],'因约法之争另立政府, 后改设西南政务委员会与西南执行部, 形同半独立。');
// 东北·新疆·内蒙古·福建
N('mongolia','蒙古(外蒙古)','蒙','#717D8A','库伦(乌兰巴托)','哲布尊丹巴复位(1921年2月); 7月11日人民政府、1924年蒙古人民共和国','—(1946年中华民国依公投承认其独立)',[[1940,'约75万']],'1921年恩琴逐走民国驻军, 苏俄红军与蒙古人民军继入。1945年10月公投, 1946年1月5日中华民国政府承认其独立。1961年加入联合国, 1962年中蒙边界条约。',{tp:'r',t:2026.5,srcs:[15,1,43]});
N('manzhouguo','满洲国(日本傀儡)','满','#D9762B','新京(今长春)','执政→皇帝溥仪(1932-03-09就任, 1934称帝)','1945-08-18溥仪退位, 苏军进占东北',[[1940,'43,202,880人(康德七年国势调查)']],'九一八事变(1931-09-18)后日本扶植的傀儡政权, 国际联盟拒绝承认(李顿调查团)。',{tp:'r',srcs:[15,41]});
N('sheng','新疆(盛世才)','新','#6B7F3A','迪化(今乌鲁木齐)','盛世才(1933年4月12日政变后任督办)','1944年9月11日调离',[[1940,'约370万(估计)']],'先亲苏, 苏军曾驻哈密; 1942年转附重庆。名义上属国民政府, 内政外交自专。');
N('dongtu','东突厥斯坦伊斯兰共和国','东','#2E8BC0','喀什噶尔','沙比提大毛拉(1933年11月12日)','1934年2月喀什失陷, 4月瓦解',[[1933,'不详']],'乘新疆内乱而立, 未获任何国家承认, 存在仅数月。');
N('ma36','第三十六师(马仲英·马虎山)','马','#3B7A57','和阗','马仲英(1934年2月其部占喀什)','1937年秋败于盛世才与苏军',[[1935,'不详']],'甘肃回军, 奉国民政府番号入新; 马仲英入苏后, 马虎山据和阗三年。');
N('sanqu','三区(伊犁·塔城·阿山)','三','#2E8BC0','伊宁','艾力汗·吐烈(1944年11月12日); 1946年起阿合买提江','1949年9月新疆和平起义, 随后并入中华人民共和国',[[1946,'约70万(估计)']],'苏联支持下起事, 初称"东突厥斯坦共和国"临时政府, 1946年6月取消国号, 参加联合省政府, 1947年再分立。');
N('fuguo','中华共和国(闽变)','闽','#C2185B','福州','李济深、陈铭枢、蔡廷锴(1933年11月20日)','1934年1月21日败',[[1933,'不详']],'第十九路军与中共订约停战, 另立人民革命政府, 五十余日而败。');
N('mengjiang','蒙疆(日本傀儡)','疆','#4E8098','多伦→化德→张家口','李守信、德王(1933-1936年)','1945年8月日本投降, 解体',[[1939,'约550万(估计)']],'察东特别自治区(1933)、蒙古军政府(1936)、蒙疆联合委员会(1937)、蒙疆联合自治政府(1939年9月1日)相承。');
N('jidongz','冀东防共自治政府(日本傀儡)','冀','#8E5B2A','通县→唐山','殷汝耕(1935年11月25日)','1938年2月1日并入北平"临时政府"',[[1936,'约600万(估计)']],'据塘沽协定非武装区二十二县; 1937年7月29日通州事件。');
N('redbase','苏区·陕甘宁·解放区','共','#C0392B','瑞金(1931)→延安(1937)→西柏坡→北平','井冈山根据地(1927年10月); 中华苏维埃共和国主席毛泽东(1931-11-07)','—(1949-10-01成立中华人民共和国)',[[1934,'中央苏区约300万'],[1945,'各解放区合计约9550万(中共七大报告)']],'中央苏区→长征(1934-10)→陕甘宁边区→抗战敌后根据地→三大战役(1948-09至1949-01)后席卷全国。与国统区、日占区的犬牙交错以条纹表示; 敌后根据地只示大致所在的区。',{srcs:[15,7,41,42]});
N('prc','中华人民共和国','中','#C0392B','北京','中央人民政府主席毛泽东(1949-10-01开国大典)','—(存续至今)',[[1949,'约5.42亿(1949年末大陆人口, 国家统计局)'],[2024,'约14.08亿(国家统计局)']],'1949-10-01中华人民共和国成立。至1949年末, 华南西南战事仍在收束; 1950年5月海南岛战役、10月昌都战役, 1951年5月西藏和平解放。此后为现代中国全图; 台湾、澎湖、金门、马祖实由台北当局治理, 以条纹表示。',{tp:'c',cut:['yingguo','putaoya','nibor','budan'],t:2026.5,srcs:[15,42]});

// 1951年5月23日以后
find('prc').frames.push({f:END,t:2026.5,g:'A',srcs:[33,34],note:'中国全图。条纹: 与印度争议的藏南(印度控制)、阿克赛钦(中国控制); 岛屿争议见各岛。中俄、中哈、中吉、中塔边界1990年代以来划定',
  u:units('heilongjiang jilin liaoning mengdong mengxi rehe hebei shandong shanxi henan shaanxi ningxia anhui jiangsu zhejiang fujian jiangxi hubei hunan guangdong guangxi guizhou yunnan sichuan gansu qinghai chuanxi xinjiang aksaichin xizang arunachal') && 'heilongjiang jilin liaoning mengdong mengxi rehe hebei shandong shanxi henan shaanxi ningxia anhui jiangsu zhejiang fujian jiangxi hubei hunan guangdong guangxi guizhou yunnan sichuan gansu qinghai chuanxi xinjiang aksaichin xizang arunachal'.split(' ')});
find('mongolia').frames.slice(-1)[0].t=2026.5;
// 民国在大陆的末帧之后, 1950年5月以前只有岛屿
find('roc').frames.push({f:T('1950-03-27'),t:1950.35,g:'C',srcs:[42],note:'大陆据点尽失; 海南、舟山、台湾等见岛屿',ps:[]});
if(Object.keys(frames).length) throw Error('land held by unknown states: '+Object.keys(frames));
})(window.POLITIES);
