import Image from "next/image";
import { Heart, Sparkle } from "lucide-react";
import "./pizza.css";

export function SliceArt() {
  return (
    <span className="pizza-art" aria-hidden="true">
      <Image unoptimized loading="eager" src="/art/pizza-left.svg" width={160} height={160} alt="" draggable={false} />
      <Image unoptimized loading="eager" src="/art/pizza-right.svg" width={160} height={160} alt="" draggable={false} />
    </span>
  );
}

// The collector edition has the same twenty points and foil border as TrailRewardSticker.
export function PizzaSeal() {
  return (
    <span className="pizza-seal" aria-hidden="true">
      <span className="foil"><span /></span>
      <span className="seal-medallion">
        <SliceArt />
        <Heart fill="currentColor" />
        <Sparkle fill="currentColor" />
      </span>
      <strong lang="en">For you!</strong>
    </span>
  );
}
