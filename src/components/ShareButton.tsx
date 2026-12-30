"use client";

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import {
  LuCheck,
  LuFileText,
  LuHash,
  LuLink,
  LuMail,
  LuShare2,
  LuSmartphone,
  LuX,
} from "react-icons/lu";
import styles from "./ShareButton.module.css";

type Spot = { id: string; label: string };

/** Elements a shared link can point to, in page order. */
function candidates(): Spot[] {
  // Pages with a section nav: use its tabs (they carry readable labels).
  const tabs = [
    ...document.querySelectorAll<HTMLAnchorElement>("[data-section-tab]"),
  ];
  if (tabs.length) {
    return tabs.flatMap((tab) => {
      const id = decodeURIComponent(
        tab.getAttribute("href")?.split("#")[1] ?? "",
      );
      const label = (tab.textContent ?? "").replace(/^\s*\d+\s*/, "").trim();
      return id && document.getElementById(id) ? [{ id, label }] : [];
    });
  }
  // Otherwise: any section with an id and a heading.
  return [
    ...document.querySelectorAll<HTMLElement>("main section[id], section[id]"),
  ].flatMap((section) => {
    const heading = section.querySelector("h1, h2");
    const label = heading?.textContent?.replace(/\s+/g, " ").trim();
    return label ? [{ id: section.id, label }] : [];
  });
}

/** The section the reader is currently looking at (top third of the screen). */
function currentSpot(): Spot | null {
  if (window.scrollY < 200) return null;
  const line = window.innerHeight * 0.35;
  let found: Spot | null = null;
  for (const spot of candidates()) {
    const el = document.getElementById(spot.id);
    if (el && el.getBoundingClientRect().top <= line) found = spot;
  }
  return found;
}

/**
 * Opening a shared link: content on many pages renders after hydration or
 * data loading, so keep bringing the target section into view for a moment,
 * unless the visitor starts scrolling themselves.
 */
function useScrollToSharedSection() {
  const pathname = usePathname();
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    const events = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    events.forEach((name) =>
      window.addEventListener(name, stop, { passive: true, once: true }),
    );
    const timers = [150, 600, 1200, 2200, 3500].map((delay) =>
      window.setTimeout(() => {
        if (stopped) return;
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        // Only correct when the section is clearly off its resting position.
        if (
          Math.abs(
            top - parseFloat(getComputedStyle(el).scrollMarginTop || "0"),
          ) > 24
        ) {
          el.scrollIntoView({ block: "start" });
        }
      }, delay),
    );
    return () => {
      timers.forEach(window.clearTimeout);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [pathname]);
}

export default function ShareButton() {
  useScrollToSharedSection();
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [scope, setScope] = useState<"section" | "page">("section");
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  const toggle = () => {
    if (!open) {
      const found = currentSpot();
      setSpot(found);
      setScope(found ? "section" : "page");
      setCopied(false);
    }
    setOpen((value) => !value);
  };

  const close = useCallback((focusTrigger = false) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const base =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}${window.location.pathname}${window.location.search}`;
  const url =
    scope === "section" && spot
      ? `${base}#${encodeURIComponent(spot.id)}`
      : base;
  const pageTitle =
    typeof document === "undefined" ? "Taksheela" : document.title;
  const message =
    scope === "section" && spot ? `${spot.label} | ${pageTitle}` : pageTitle;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(message);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const field = document.getElementById(
        `${uid}-url`,
      ) as HTMLInputElement | null;
      field?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: message, url });
      close();
    } catch {
      /* cancelled */
    }
  };

  const channels = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      tone: "#25d366",
      href: `https://wa.me/?text=${encodeURIComponent(`${message}\n${url}`)}`,
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      tone: "#0a66c2",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      tone: "#1877f2",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "X",
      icon: FaXTwitter,
      tone: "#111111",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      name: "Email",
      icon: LuMail,
      tone: "#00999e",
      href: `mailto:?subject=${encodedText}&body=${encodeURIComponent(`${message}\n\n${url}`)}`,
    },
  ];

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Share this page"
        aria-expanded={open}
        aria-controls={`${uid}-panel`}
        onClick={toggle}
        className={styles.trigger}
        data-open={open || undefined}
      >
        <span aria-hidden className={styles.ripple} />
        {open ? <LuX aria-hidden /> : <LuShare2 aria-hidden />}
      </button>

      {open && (
        <div
          id={`${uid}-panel`}
          role="dialog"
          aria-labelledby={`${uid}-title`}
          className={styles.panel}
        >
          <div className={styles.head}>
            <p id={`${uid}-title`} className={styles.title}>
              <LuShare2 aria-hidden /> Share
            </p>
            <button
              type="button"
              className={styles.close}
              aria-label="Close share options"
              onClick={() => close(true)}
            >
              <LuX aria-hidden />
            </button>
          </div>

          {spot && (
            <div
              className={styles.scope}
              role="radiogroup"
              aria-label="What to share"
            >
              <span aria-hidden className={styles.pill} data-scope={scope} />
              <button
                type="button"
                role="radio"
                aria-checked={scope === "section"}
                onClick={() => setScope("section")}
              >
                <LuHash aria-hidden /> This section
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={scope === "page"}
                onClick={() => setScope("page")}
              >
                <LuFileText aria-hidden /> Whole page
              </button>
            </div>
          )}

          <div className={styles.preview} key={scope}>
            <span className={styles.previewLabel}>
              {scope === "section" && spot ? "Opens at section" : "Opens page"}
            </span>
            <strong>
              {scope === "section" && spot ? spot.label : pageTitle}
            </strong>
          </div>

          <div className={styles.linkRow}>
            <LuLink aria-hidden className={styles.linkIcon} />
            <input
              id={`${uid}-url`}
              readOnly
              value={url}
              aria-label="Link to share"
              onFocus={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              onClick={copy}
              className={styles.copy}
              data-copied={copied || undefined}
            >
              {copied ? (
                <>
                  <LuCheck aria-hidden /> Copied
                </>
              ) : (
                "Copy"
              )}
            </button>
          </div>
          <p role="status" className="sr-only">
            {copied ? "Link copied" : ""}
          </p>

          <ul className={styles.channels}>
            {channels.map(({ name, icon: Icon, tone, href }, index) => (
              <li
                key={name}
                style={{ "--i": index, "--tone": tone } as CSSProperties}
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${name}`}
                  onClick={() => close()}
                >
                  <span aria-hidden className={styles.channelIcon}>
                    <Icon />
                  </span>
                  <span>{name}</span>
                </a>
              </li>
            ))}
            {canNativeShare && (
              <li
                style={
                  {
                    "--i": channels.length,
                    "--tone": "#102941",
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  onClick={nativeShare}
                  aria-label="More share options"
                >
                  <span aria-hidden className={styles.channelIcon}>
                    <LuSmartphone />
                  </span>
                  <span>More</span>
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
