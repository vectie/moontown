// Reference media stay on their publishers' servers; never used as model textures.
const park = 'https://www.kechuangfuwu.com/';
const photo = (file) => park + 'ueditor/fileupload/file/' + file;
const bridgeSource = park + 'vue/news?id=7526';
const aerial = 'https://www.beijing.gov.cn/renwen/bjgk/cpgk/cpfg/202304/W020230403544690157686.jpg';
const aerialSource = 'https://www.beijing.gov.cn/renwen/bjgk/cpgk/cpfg/202304/t20230403_2965742.html';
const centerDetail = 'https://www.sohu.com/a/358608273_100004382';
const sohuPhoto = 'https://5b0988e595225.cdn.sohucs.com/images/20191205/';
const inspection = 'https://www.szgcyjy.com/menu143/newsDetail/14766.html';
const inspectionPhoto = 'https://file.bmrb.com.cn/file/upload/2023/01/28/';
export const references = {
  center: [
    ['石材格栅、内退玻璃与中庭景观', '细部照片 · 2019 年发布', sohuPhoto+'4b8941fb89cd489cb8076f4f03829914.jpeg', centerDetail],
    ['庭院侧玻璃、横梃与室内绿化', '细部照片 · 2019 年发布', sohuPhoto+'8d5162cd9fba47eeae75c16b1320404e.jpeg', centerDetail],
    ['沿街轴线立面', '实景照片', photo('20240726/1721961738519014567.jpg'), park+'vue/parkService/project?id=31'],
    ['园区鸟瞰', '设计效果图', photo('20240725/1721893738640071636.png'), park+'vue/parkService/project?id=31'],
    ['建筑高度与庭院屋顶', '标注效果图', photo('20190821/1566354187609093039.jpg'), park+'vue/parkService/project?id=31'],
    ['建筑群布局与反向斜视', '设计示意图', photo('20190821/1566353869691079929.jpg'), park+'vue/parkService/project?id=31'],
  ],
  vision: [
    ['屋顶边缘绿化与琥珀色幕墙', '细部照片 · 园区运营方', photo('20240725/1721893131158088336.jpg'), park+'vue/parkService/project?id=36'],
    ['塔楼玻璃分格与酒店入口雨篷', '地面照片 · 园区运营方', photo('20240725/1721890845348050943.jpg'), park+'vue/parkService/project?id=36'],
    ['入口广场与橙色立面条带', '实景照片', photo('20240725/1721877653174082537.jpg'), park+'vue/parkService/project?id=36'],
    ['创意办公楼与后方办公塔楼', '实景照片', photo('20240725/1721877554142081908.jpg'), park+'vue/parkService/project?id=36'],
    ['连体建筑平面与屋顶花园', '轴测图', photo('20240725/1721878090189018180.png'), park+'vue/parkService/project?id=36'],
    ['六座楼的组合关系', '设计示意图', photo('20190821/1566375938137062237.jpg'), park+'vue/parkService/project?id=36'],
  ],
  'east-bridge': [
    ['河岸仰视的格栅、边梁与 V 形桥墩', '北京旅游网 · SIPA 摄影（保留版权）', 'https://r1.visitbeijing.com.cn/vbj-s/2017/1225/20171225051108793.jpg', 'https://s.visitbeijing.com.cn/gallery/7172'],
    ['从河岸看波浪形轮廓', '实景照片', photo('20220713/1657702803678022077.png'), bridgeSource],
    ['步行通道内部格栅', '实景照片', photo('20220713/1657702803895058089.png'), bridgeSource],
    ['车行桥面与河岸鸟瞰', '政府发布照片', aerial, aerialSource],
  ],
  'arch-bridge': [
    ['步道铺装、横向栏杆与拱肋板接缝', '市政工程检查 · 2023 年', inspectionPhoto+'1674887187558.jpg', inspection],
    ['从河岸看拱肋接缝与深色桥面侧板', '市政工程检查 · 2023 年', inspectionPhoto+'1674887088490.jpg', inspection],
    ['拱肋厚度与吊杆间距', '实景照片', photo('20220713/1657702803493014474.png'), bridgeSource],
    ['从桥头看内倾拱肋夜景', '实景照片', photo('20220713/1657702803546035447.png'), bridgeSource],
    ['远处拱桥鸟瞰', '政府发布照片', aerial, aerialSource],
  ],
};
