"use client";

export function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#content"
      onClick={(event) => {
        event.preventDefault();
        const mains = [...document.querySelectorAll("main")];
        const visible = mains.find((node) => node.getClientRects().length > 0);
        if (!visible) return;
        visible.setAttribute("tabindex", "-1");
        visible.focus();
      }}
    >
      Skip to content
    </a>
  );
}
