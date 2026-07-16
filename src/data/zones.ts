export type Zone = { id: string; name: string; description: string; cats: string[]; bestTime: string; note: string };

export const zones: Zone[] = [
  { id:"black-cat-area",name:"黑猫组出没区",description:"目前观察到多只黑色系猫猫，包括大黑猫、小黑猫和白爪小黑猫。",cats:["black-boss","little-black","white-gloves","cow-patrol"],bestTime:"待观察",note:"黑老板不怕人靠近，但可能会伸爪拍人。" },
  { id:"white-cat-area",name:"白猫组出没区",description:"目前观察到大白猫、至少两只小白猫，以及一只非常谨慎的橘白猫。",cats:["white-voice","little-white-1","little-white-2","orange-white"],bestTime:"待观察",note:"白嗓门会抢橘白警戒员的饭，建议分开放食。" },
  { id:"feeding-conflict-zone",name:"黄色碗案发现场",description:"原本给橘白警戒员的黄色碗，被白嗓门哇哇叫后接管。",cats:["white-voice","orange-white"],bestTime:"待观察",note:"橘白需要更远、更安静、更不容易被抢的位置。" },
  { id:"unknown-observation-zone",name:"待观察区域",description:"小白一号、小白二号、小黑煤球、白手套的具体出没规律仍需补充。",cats:["little-black","white-gloves","little-white-1","little-white-2"],bestTime:"待观察",note:"继续记录外观差异、出现时间和同行关系。" }
];
