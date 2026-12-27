// 地图分区设置: 中国 (含东亚周边)。每张地图一个这样的文件, 引擎 (js/borders.js, js/engine.js) 不含任何分区专属内容。
window.REGION = {
  id: 'china',
  // 本图所需数据, 依次载入 (map.html 与 tools/load.js 共用)
  scripts: ['data/basemap/china.js','data/islands.js','data/sources.js','data/units/japan.js','data/units/modern.js','data/units/districts.js',
    'data/polities_pre.js','data/polities_mid.js','data/polities_late.js','data/polities_kr.js','data/polities_jp.js','data/polities_ext.js','data/polities_modern.js',
    'data/emperors1.js','data/emperors2.js','data/emperors_jp.js'],
  time: [-8000, 2026.5],                                  // 时间轴范围 (负数为公元前, 无公元0年)
  start: 1005,                                            // 默认时刻: 澶渊之盟之年 —— 宋辽夏并立, 画面最丰富
  view: {lon:[68,148], lat:[6,56], proj:'equirect', lat0:32},   // proj: equirect(以 lat0 为标准纬线) 或 mercator
  grid: {cell:0.15, lon:64, lat:6, nx:560, ny:334},       // 归属判定网格: 格宽(度), 西南角, 列数, 行数
  seam: {
    fill: 2.0,          // 政权最大外扩 (度)
    fillPre: 0.7,       // 史前文化外扩上限 (度)
    close: 1.3,         // 闭运算半径 (度): 可缝合的缝隙宽约为其两倍。疆界有逐条出处的分区用 0.2
    minPiece: 48        // 小于此格数且与他国接壤的碎块并入邻国。疆界有逐条出处的分区用 6
  },
  // 全览时间轴的非线性刻度: [年, 位置0-1]
  anchors: [[-8000,0],[-2070,0.10],[-770,0.24],[-221,0.36],[220,0.46],[907,0.60],[1368,0.775],[1912,0.92],[2026.5,1]],
  // 时期底色带: [起, 讫, 颜色, 名称]
  eras: [[-8000,-2070,'#3a3427','史前'],[-2070,-770,'#4a3b22','夏商周'],[-770,-221,'#3d3040','春秋战国'],[-221,589,'#31404d','秦汉魏晋南北朝'],[589,979,'#4d4327','隋唐五代'],[979,1279,'#4d2b2b','宋辽金'],[1279,1644,'#2b3d4d','元明'],[1644,1912,'#4a3f20','清'],[1912,1949.75,'#28405c','民国'],[1949.75,2026.5,'#5c2a2a','共和国']]
};
