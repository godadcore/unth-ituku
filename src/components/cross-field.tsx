import Image from "next/image";

export function CrossField() {
  return (
    <div className="cross-field">
      <span className="cross-ripples" aria-hidden="true">
        <span />
        <span />
        <span />
        <span className="cross-micro" />
      </span>
      <Image src="/art/hero-cross.png" alt="" width={764} height={745} priority unoptimized />
      <span className="sr-only">Glass cross for the hospital concept</span>
    </div>
  );
}
