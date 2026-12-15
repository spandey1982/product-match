import Image from "next/image";

/** The approved hero picture from /mentis/home (A-01): a guide and a child building a rover, a parent at a laptop behind. */
export function SessionPhoto() {
  return (
    <figure className="ht-photo">
      <Image
        src="/mentis/home/A-01-hero-v2.webp"
        alt="Illustration: in a living room, a child and a creative guide fit a sensor onto a small rover at a low table while a parent works on a laptop in the background."
        width={1200}
        height={750}
        sizes="(max-width: 900px) 100vw, 820px"
      />
      <figcaption>Illustrative image, not a real family or guide.</figcaption>
    </figure>
  );
}
