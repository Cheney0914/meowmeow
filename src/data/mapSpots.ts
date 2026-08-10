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
  { id: "black-boss-area", catId: "black-boss", label: "Black Boss Record", x: 30, y: 45, zoneId: "black-cat-area", status: "Paw Patrol", note: "Black Boss is comfortable with people nearby, but may swat with a paw." },
  { id: "cow-patrol-area", catId: "cow-patrol", label: "Cow Patrol Record", x: 38, y: 48, zoneId: "black-cat-area", status: "Cautious Dining", note: "Leave the food and step back a little; it will come over to eat." },
  { id: "white-voice-yellow-bowl", catId: "white-voice", label: "Yellow Bowl Record", x: 58, y: 52, zoneId: "feeding-conflict-zone", status: "Bowl Takeover", note: "The yellow bowl was prepared for Orange-White before White Voice claimed it." },
  { id: "orange-white-safe-distance", catId: "orange-white", label: "Orange-White Record", x: 62, y: 57, zoneId: "feeding-conflict-zone", status: "Very Cautious", note: "Orange-White will only approach once people have moved far away." },
  { id: "little-white-zone", catId: "little-white-1", label: "Little White Team Record", x: 66, y: 46, zoneId: "white-cat-area", status: "Still Identifying", note: "Little White One and Two are still being distinguished in the field." },
  { id: "white-gloves-zone", catId: "white-gloves", label: "White Gloves Record", x: 34, y: 54, zoneId: "black-cat-area", status: "Under Observation", note: "A small black cat with white paws and a highly distinctive look." },
];
