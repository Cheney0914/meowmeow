import clsx from "clsx";

const profileImages: Record<string, string> = {
  "black-boss": "/assets/cats/black-boss.png",
  "little-black": "/assets/cats/little-black.png",
  "white-gloves": "/assets/cats/white-gloves.png",
  "cow-patrol": "/assets/cats/cow-patrol.png",
  "white-voice": "/assets/cats/white-voice.png",
  "little-white-1": "/assets/cats/little-white-1.png",
  "little-white-2": "/assets/cats/little-white-2.png",
  "orange-white": "/assets/cats/orange-white.png",
};

export function PixelCatSprite({ id, name, className }: { id: string; name: string; className?: string }) {
  return <img className={clsx("pixel-cat-sprite", className)} src={profileImages[id] ?? profileImages["little-white-2"]} alt={`${name} pixel cat`} />;
}
