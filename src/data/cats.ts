export type CatRelation = {
  targetId: string;
  type: string;
  description?: string;
};

export type Cat = {
  id: string;
  name: string;
  englishLabel?: string;
  alias?: string;
  nickname: string;
  nicknameEnglish?: string;
  description?: string;
  group: string;
  appearance: string;
  size: "小" | "中" | "大" | "未知";
  color: string;
  archetype: string;
  status: string;
  rarity: string;
  oneLiner: string;
  personality: string[];
  locations: string[];
  activeTime: string;
  closeness: number;
  feedingEase: number;
  pettingRisk: number;
  territory: number;
  distanceTip: string;
  doTips: string[];
  dontTips: string[];
  todayDrama: string;
  evidenceNotes: string[];
  quotes: string[];
  relations: CatRelation[];
};

export const cats: Cat[] = [
  { id:"black-boss",name:"黑老板",nickname:"爪爪执法官",group:"黑猫组",appearance:"一只大一点的全黑猫猫。",size:"大",color:"全黑",archetype:"不怕人的主动型黑猫",status:"已确认：不怕人靠近",rarity:"常见度待观察",oneLiner:"不怕人靠近，但会用爪子提醒你保持礼貌距离。",personality:["全黑","大猫","不怕人","爪爪执法","主动型"],locations:["待确认"],activeTime:"待观察",closeness:4,feedingEase:3,pettingRisk:4,territory:3,distanceTip:"可以靠近，但不要默认可以摸。注意它可能会伸爪拍人。",doTips:["慢慢靠近","观察尾巴和耳朵","给它保留主动离开的空间"],dontTips:["不要突然伸手","不要逗弄爪子","不要强行摸"],todayDrama:"黑老板今日继续执行爪爪执法，靠近需申请许可。",evidenceNotes:["Vic 观察：全黑大猫会拿爪子拍人，不怕人靠近。"],quotes:["靠近可以，礼貌要有。","本猫负责今日爪爪执法。","你可以路过，但不能乱摸。"],relations:[] },
  { id:"little-black",name:"小黑煤球",nickname:"黑猫小分队成员",group:"黑猫组",appearance:"一只小小的全黑猫猫。",size:"小",color:"全黑",archetype:"情报不足的神秘小黑猫",status:"待观察",rarity:"待观察",oneLiner:"黑猫组的小型影子，还没有交出完整情报。",personality:["全黑","小猫","神秘","待观察"],locations:["待确认"],activeTime:"待观察",closeness:2,feedingEase:2,pettingRisk:2,territory:2,distanceTip:"目前缺少互动记录，建议保持距离观察。",doTips:["先远观","记录出没位置","观察是否和其他黑猫同行"],dontTips:["不要追","不要突然靠近","不要用食物逼近"],todayDrama:"小黑煤球今日仍处于情报加密状态。",evidenceNotes:["Vic 观察：有一只小小的全黑猫猫。"],quotes:["情报不足，暂不营业。","我是黑猫小分队的影子。","今天也在低调路过。"],relations:[{targetId:"white-gloves",type:"黑猫小分队",description:"同属小型黑猫观察对象。"}] },
  { id:"white-gloves",name:"白手套",nickname:"穿白袜的小黑猫",group:"黑猫组",appearance:"一只小小的黑色猫猫，但是有白爪子。",size:"小",color:"黑色白爪",archetype:"视觉辨识度很高的小黑猫",status:"待观察",rarity:"待观察",oneLiner:"黑色小猫，脚上自带白手套，是目前最适合做像素头像的一位。",personality:["黑猫","白爪子","小猫","白手套","待观察"],locations:["待确认"],activeTime:"待观察",closeness:2,feedingEase:2,pettingRisk:2,territory:2,distanceTip:"目前缺少互动记录，建议先观察它是否怕人。",doTips:["记录白爪特征","观察是否和小黑煤球一起出现","慢慢建立熟悉度"],dontTips:["不要追着确认爪子","不要突然伸手","不要挡住去路"],todayDrama:"白手套今日还没有公开自己的完整角色卡。",evidenceNotes:["Vic 观察：有一只小小的黑色但是白爪子猫猫。"],quotes:["请注意我的白手套。","今天也保持神秘。","我不是小黑煤球，我有袜子。"],relations:[{targetId:"little-black",type:"黑猫小分队",description:"同属小型黑猫观察对象。"}] },
  { id:"cow-patrol",name:"奶牛巡逻员",nickname:"谨慎饭搭子",group:"黑猫组",appearance:"一只大一点的奶牛猫猫。",size:"大",color:"黑白奶牛",archetype:"谨慎但会吃饭的观察型猫猫",status:"已确认：人离开一点会来吃",rarity:"常见度待观察",oneLiner:"保持一点距离，它就会假装不是很想吃但其实马上过来。",personality:["奶牛猫","大猫","谨慎","可投喂","观察型"],locations:["待确认"],activeTime:"待观察",closeness:3,feedingEase:4,pettingRisk:3,territory:3,distanceTip:"放下食物后稍微离开一点，它就比较愿意靠近。",doTips:["放下食物后后退","保持安静","不要盯着它吃饭"],dontTips:["不要站太近","不要催它靠近","不要突然回头靠近"],todayDrama:"奶牛巡逻员今日仍坚持谨慎营业：人类后退一步，饭碗前进一步。",evidenceNotes:["Vic 观察：奶牛猫比较谨慎，但放下食物稍微离开一点它就会来吃。"],quotes:["你退后一点，我就考虑一下。","饭可以吃，人类需要保持距离。","谨慎不是胆小，是巡逻员的基本素养。"],relations:[] },
  { id:"white-voice",name:"饭碗接管者",englishLabel:"Food Bowl Takeover",alias:"Long-distance Dining Specialist",nickname:"远距离吃饭选手",nicknameEnglish:"Long-distance Dining Specialist",description:"A loud white cat who confidently takes over available food bowls.",group:"白猫组",appearance:"一只大一点的白色猫猫。",size:"大",color:"白色",archetype:"A loud white cat who confidently takes over available food bowls.",status:"已确认：不怕人靠近，喜欢哇哇叫",rarity:"常见度待观察",oneLiner:"A loud white cat who confidently takes over available food bowls.",personality:["white cat","vocal","human-friendly","food takeover"],locations:["待确认"],activeTime:"待观察",closeness:4,feedingEase:5,pettingRisk:2,territory:4,distanceTip:"可以靠近，但要注意它可能会抢其他猫的饭。",doTips:["分开放饭","观察它是否影响橘白进食","必要时给橘白留更远的位置"],dontTips:["不要让它独占所有食物","不要因为它叫就只喂它","不要忽略旁边谨慎的猫"],todayDrama:"黄色碗原本是给橘白的，白嗓门哇哇叫了一阵以后，决定亲自接管这份饭。",evidenceNotes:["Often meows loudly before approaching food.","Once took over the yellow bowl originally prepared for the orange-white cat."],quotes:["MEOW MEOW. This bowl is mine now."],relations:[{targetId:"orange-white",type:"饭碗纠纷",description:"饭碗接管者会抢橘白警戒员的饭。"}] },
  { id:"little-white-1",name:"小白一号",nickname:"白猫小分队 A",group:"白猫组",appearance:"至少两只小小的白色猫猫之一。",size:"小",color:"白色",archetype:"编号管理中的白色小猫",status:"待区分",rarity:"待观察",oneLiner:"白猫小分队成员之一，目前编号管理中。",personality:["白猫","小猫","待区分","待观察"],locations:["待确认"],activeTime:"待观察",closeness:2,feedingEase:2,pettingRisk:2,territory:2,distanceTip:"目前缺少互动记录，建议先通过体型、尾巴、耳朵或出没位置区分。",doTips:["记录外观细节","观察是否和小白二号同行","记录出没时间"],dontTips:["不要强行靠近","不要误认为所有小白猫都是同一只","不要追着拍照"],todayDrama:"小白一号今日仍处于编号观察阶段。",evidenceNotes:["Vic 观察：至少两只小小的白色猫猫。"],quotes:["我是小白一号，暂时。","等你认出我再说。","白猫小分队正在加载。"],relations:[{targetId:"little-white-2",type:"白猫小分队",description:"至少两只小白猫之一，后续需要继续区分。"}] },
  { id:"little-white-2",name:"小白二号",nickname:"白猫小分队 B",group:"白猫组",appearance:"至少两只小小的白色猫猫之一。",size:"小",color:"白色",archetype:"还没解锁专属剧情的小白猫",status:"待区分",rarity:"待观察",oneLiner:"白猫小分队第二位，目前还没有解锁专属剧情。",personality:["白猫","小猫","待区分","待观察"],locations:["待确认"],activeTime:"待观察",closeness:2,feedingEase:2,pettingRisk:2,territory:2,distanceTip:"目前缺少互动记录，建议继续观察它和小白一号的区别。",doTips:["记录体型差异","观察眼睛或尾巴特征","记录是否和大白猫同行"],dontTips:["不要强行靠近","不要把它和小白一号混成同一只","不要打扰进食"],todayDrama:"小白二号今日仍在等待自己的专属情报。",evidenceNotes:["Vic 观察：至少两只小小的白色猫猫。"],quotes:["我是小白二号，也可能不是。","专属剧情待解锁。","请继续观察，不要乱认。"],relations:[{targetId:"little-white-1",type:"白猫小分队",description:"至少两只小白猫之一，后续需要继续区分。"}] },
  { id:"orange-white",name:"橘白警戒员",nickname:"远距离吃饭选手",group:"白猫组",appearance:"一只比较怕人的橘白猫猫。",size:"未知",color:"橘白",archetype:"非常谨慎的远距离观察型猫猫",status:"已确认：非常谨慎",rarity:"常见度待观察",oneLiner:"它会来吃，但前提是你退到它觉得世界重新安全的距离。",personality:["橘白","非常谨慎","怕人","远距离投喂","饭碗被抢"],locations:["待确认"],activeTime:"待观察",closeness:1,feedingEase:2,pettingRisk:5,territory:2,distanceTip:"放下食物后要离开很远，不要盯着它看，也不要试图靠近确认它有没有吃。",doTips:["把食物放在更远且安静的位置","离开足够远","给它单独进食空间"],dontTips:["不要靠近等待","不要直视","不要让白嗓门抢走它的饭"],todayDrama:"橘白警戒员的黄色碗今日被白嗓门接管，进食安全等级需要提高。",evidenceNotes:["Vic 观察：橘白非常谨慎，放下食物要离开很远它才会来吃。","Vic 观察：白色大猫喜欢抢橘白的饭。","Vic 观察：黄色碗本来是给橘白的。"],quotes:["你再退远一点。","饭我会吃，但你不能看。","黄色碗本来是我的。"],relations:[{targetId:"white-voice",type:"饭碗纠纷",description:"橘白警戒员的饭容易被白嗓门抢走。"}] }
];

export function getCatById(id: string) {
  return cats.find((cat) => cat.id === id);
}
