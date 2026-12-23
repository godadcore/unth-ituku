"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowMark } from "@/components/arrow-mark";

type Option = { value: string; label: string };

export function ServiceSelect({
  name,
  options,
  placeholder = "Choose a service",
}: {
  name: string;
  options: Option[];
  placeholder?: string;
}) {
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const placeRef = useRef<() => void>(() => {});
  const closeRef = useRef<(restoreFocus?: boolean) => void>(() => {});
  const closeTimer = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<{ top?: number; bottom?: number; left: number; width: number; maxHeight: number; openUp: boolean } | null>(null);
  const [leaving, setLeaving] = useState(false);

  const selected = options.find((option) => option.value === value);

  function place() {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const gap = 8;
    const footer = document.querySelector(".footer-card");
    const floor = footer ? Math.min(window.innerHeight, footer.getBoundingClientRect().top) : window.innerHeight;
    const spaceBelow = floor - rect.bottom - gap - 12;
    const card = button.closest(".board-card");
    let ceiling = 12;
    if (card) {
      for (const heading of card.querySelectorAll("h1, h2")) {
        const headingBox = heading.getBoundingClientRect();
        if (headingBox.bottom < rect.top) ceiling = Math.max(ceiling, headingBox.bottom + 12);
      }
    }
    const spaceAbove = rect.top - gap - ceiling;
    const openUp = spaceBelow < 328 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(148, Math.min(320, openUp ? spaceAbove : spaceBelow));
    setBox({
      left: Math.max(12, Math.min(rect.left, window.innerWidth - Math.min(rect.width, window.innerWidth - 24) - 12)),
      width: Math.min(rect.width, window.innerWidth - 24),
      top: openUp ? undefined : rect.bottom + gap,
      bottom: openUp ? window.innerHeight - rect.top + gap : undefined,
      maxHeight,
      openUp,
    });
  }

  function finishClose(restoreFocus = false) {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setOpen(false);
    setLeaving(false);
    if (restoreFocus) buttonRef.current?.focus();
  }

  function close(restoreFocus = false) {
    if (!open || leaving) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClose(restoreFocus);
      return;
    }
    setLeaving(true);
    closeTimer.current = window.setTimeout(() => finishClose(restoreFocus), 220);
    if (restoreFocus) buttonRef.current?.focus();
  }

  function choose(next: string) {
    setValue(next);
    close(true);
  }

  useLayoutEffect(() => {
    placeRef.current = place;
    closeRef.current = close;
  });

  useLayoutEffect(() => {
    return () => setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const placeMenu = () => placeRef.current();
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (buttonRef.current?.contains(target) || listRef.current?.contains(target)) return;
      closeRef.current();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current(true);
      }
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", placeMenu);
    window.addEventListener("scroll", placeMenu, true);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", placeMenu);
      window.removeEventListener("scroll", placeMenu, true);
    };
  }, [open, options.length]);

  useEffect(() => {
    if (!open) return;
    const item = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    item?.focus();
  }, [open, active]);

  return (
    <div className="service-select">
      <span className="service-select-label" id={`${listId}-label`}>Service</span>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        className="service-select-button"
        aria-haspopup="listbox"
        aria-expanded={open && !leaving}
        aria-controls={listId}
        aria-labelledby={`${listId}-label`}
        onClick={() => {
          setActive(Math.max(0, options.findIndex((option) => option.value === value)));
          if (open && !leaving) {
            close();
            return;
          }
          if (closeTimer.current) window.clearTimeout(closeTimer.current);
          closeTimer.current = null;
          setLeaving(false);
          place();
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setActive(Math.max(0, options.findIndex((option) => option.value === value)));
            place();
            setOpen(true);
          }
        }}
      >
        <span className={selected ? "" : "is-placeholder"}>{selected?.label ?? placeholder}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && box
        ? createPortal(
            <div
              ref={listRef}
              id={listId}
              className={`service-menu${box.openUp ? " is-up" : ""}${leaving ? " is-leaving" : ""}`}
              role="listbox"
              aria-label="Service"
              style={{ top: box.top, bottom: box.bottom, left: box.left, width: box.width, maxHeight: box.maxHeight }}
              onAnimationEnd={(event) => {
                if (event.target !== event.currentTarget || !leaving) return;
                finishClose();
              }}
            >
              {options.map((option, index) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    data-index={index}
                    aria-selected={isSelected}
                    className={index === active ? "is-active" : ""}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(option.value)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        setActive((current) => (current + 1) % options.length);
                      } else if (event.key === "ArrowUp") {
                        event.preventDefault();
                        setActive((current) => (current - 1 + options.length) % options.length);
                      } else if (event.key === "Home") {
                        event.preventDefault();
                        setActive(0);
                      } else if (event.key === "End") {
                        event.preventDefault();
                        setActive(options.length - 1);
                      } else if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        choose(option.value);
                      } else if (event.key === "Tab") {
                        finishClose();
                      }
                    }}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{option.label}</strong>
                    {isSelected ? <em>Selected</em> : <i aria-hidden><ArrowMark /></i>}
                  </button>
                );
              })}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
