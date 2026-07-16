export type CatMapSpot = {
  id: string;
  catId: string;
  label: string;
  x: number;
  y: number;
  zoneId: string;
  note: string;
  status: string;
};

export const mapSpots: CatMapSpot[] = [
  { id: "black-boss-area", catId: "black-boss", label: "黑老板观察记录", x: 30, y: 45, zoneId: "black-cat-area", status: "爪爪执法", note: "黑老板不怕人靠近，但可能会伸爪拍人。" },
  { id: "cow-patrol-area", catId: "cow-patrol", label: "奶牛巡逻员观察记录", x: 38, y: 48, zoneId: "black-cat-area", status: "谨慎进食", note: "放下食物并稍微离开一点，它就会来吃。" },
  { id: "white-voice-yellow-bowl", catId: "white-voice", label: "黄色碗案发现场", x: 58, y: 52, zoneId: "feeding-conflict-zone", status: "饭碗接管", note: "黄色碗原本是给橘白的，白嗓门哇哇叫后自己去吃了。" },
  { id: "orange-white-safe-distance", catId: "orange-white", label: "橘白观察记录", x: 62, y: 57, zoneId: "feeding-conflict-zone", status: "非常谨慎", note: "橘白需要人类离开很远才会来吃。" },
  { id: "little-white-zone", catId: "little-white-1", label: "白猫小分队观察记录", x: 66, y: 46, zoneId: "white-cat-area", status: "待区分", note: "小白一号和小白二号仍在编号识别中。" },
  { id: "white-gloves-zone", catId: "white-gloves", label: "白手套观察点", x: 34, y: 54, zoneId: "black-cat-area", status: "待观察", note: "小黑猫但有白爪，视觉辨识度很高。" },
];
