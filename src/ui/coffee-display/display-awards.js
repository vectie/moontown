// Artwork stays in the source archive. Only confirmed awards carry a rank.
export const prizeItems={figure:{sprite:'figure',title:'史迪奇公仔',full:'assets/prize-figure-real.png'},judy:{sprite:'figure',title:'朱迪侦探手办',thumb:'assets/prize-judy-v1.webp',full:'assets/prize-judy-v1.png'},warmFigure:{sprite:'figure',title:'惊喜公仔',full:'assets/prize-figure-real.png',caption:'公仔实物参考，以主办方兑奖安排为准'},tote:{sprite:'tote',title:'白色帆布包',full:'assets/prize-tote-real.png'},coffee:{sprite:'coffee',title:'半醒咖啡券'}};
const real=(title,author,asset,extra={})=>({kind:'work',title,author,thumb:`assets/${asset}-thumb.webp`,full:`assets/${asset}.png`,ai:false,selection:'organizer',...extra});
const ai=(title,author,asset)=>({kind:'work',title,author,thumb:`assets/${asset}-thumb.webp`,full:`assets/${asset}.png`,ai:true,selection:'organizer-display'});
const archive=[
 {issue:4,theme:'把冬天泡开',rank:'一等奖',prize:'warmFigure',works:[ai('冬天沿着热气醒来','云间','week04-thaw')]},
 {issue:4,theme:'把冬天泡开',rank:'二等奖',prize:'tote',works:[ai('窗上春信','南枝','week04-bloom'),ai('融冰航线','岸芷','week04-river')]},
 {issue:4,theme:'把冬天泡开',rank:'三等奖',prize:'coffee',works:[ai('掌心有暖','晚禾','week04-knit'),ai('琥珀里的冬日','小岛','week04-glass'),ai('海风回暖','汀白','week04-tide')]},
 {issue:3,theme:'暖暖',rank:'一等奖',prize:'warmFigure',works:[real('惬意','勺子','week03-winner',{entryId:'bf30aa696e7e0e6f8a03c29486744b1ff0ad69686d623655b2a2212f5ba9c7ce',confirmedOn:'2026-11-27'})]},
 {issue:3,theme:'暖暖',rank:'二等奖',prize:'tote',works:[ai('窗边的温度','松子拿铁','week03-window'),ai('晒一会儿太阳','晴川','week03-sun')]},
 {issue:3,theme:'暖暖',rank:'三等奖',prize:'coffee',works:[ai('一针一线的暖','绒绒','week03-stitch'),ai('夜归的一盏灯','晚风邮局','week03-night'),ai('捧住一小片晴天','山茶','week03-water')]},
 {issue:1,theme:'半醒咖啡',rank:'一等奖',prize:'figure',works:[real('深秋半醒，刚刚好','小王','work-autumn')]},
 {issue:1,theme:'半醒咖啡',rank:'二等奖',prize:'tote',works:[ai('一盏未醒','白桃乌龙','award-second-ink'),ai('醒来频率','薄荷星','award-second-op')]},
 {issue:1,theme:'半醒咖啡',rank:'三等奖',prize:'coffee',works:[real('勺子','勺子','work-spoon'),real('森林氧吧','草莓奶昔','work-forest'),ai('早安，半醒','小满','award-third-line')]},
 {issue:2,theme:'变身',rank:'一等奖',prize:'judy',works:[real('执豆为杖 予你醇香','魔法使','week02-winner',{entryId:'c14d65aa5fc59a9269078b73a8d4ddf5d374d273ecbd4391a5058e4780587125',confirmedOn:'2026-11-22'})]},
 {issue:2,theme:'变身',rank:'二等奖',prize:'tote',works:[ai('折光新生','风铃','week02-refraction'),ai('破茧时刻','青禾','week02-butterfly')]},
 {issue:2,theme:'变身',rank:'三等奖',prize:'coffee',works:[ai('风雨之后','栗子云','week02-storm'),ai('醒成一束光','橘子汽水','week02-cyanotype'),ai('一杯新世界','一朵慢云','week02-origami')]},
];
// Some original slides mixed participant entries with AI art. Partition each
// work and merge the selection by issue so prizes cannot bleed across groups.
export const awardGroups=[];
for (const group of archive) {
 const winners=group.works.filter(work=>work.selection==='organizer' && !work.ai);
 if (winners.length) awardGroups.push({...group,works:winners});
 const selected=group.works.filter(work=>work.selection==='organizer-display');
 if (selected.length) {
  let exhibit=awardGroups.find(item=>item.issue===group.issue && !item.rank);
  if (!exhibit) {
   exhibit={issue:group.issue,theme:group.theme,works:[]};
   awardGroups.push(exhibit);
  }
  exhibit.works.push(...selected);
 }
}
export function workCaption(group,work) {
 const source=work.selection==='organizer-display' ? '主办选展 · AI 创作' : group.rank+' · 主办方确认获奖';
 return '第'+group.issue+'期 · '+group.theme+' · '+source+' · '+work.author;
}
export function tickerDuration(width,viewportWidth){return Math.max(45,width/Math.max(48,viewportWidth*.012))}
