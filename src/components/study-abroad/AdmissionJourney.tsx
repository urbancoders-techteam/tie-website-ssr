"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { FiArrowUpRight, FiCheck, FiHome } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import ModalTrigger from "@/components/ModalTrigger";
import styles from "./AdmissionJourney.module.css";

/**
 * Shared "Flight to campus" admission journey.
 * Used on MBBS country + university pages and study-abroad country + university pages.
 */

export type AdmissionScene =
  | "talk"
  | "check"
  | "plan"
  | "docs"
  | "submit"
  | "offer"
  | "pay"
  | "visa"
  | "travel"
  | "arrive"
  | "campus";

export type AdmissionStep = {
  title: string;
  description: string;
  /** Illustration; picked from the step text when omitted. */
  scene?: AdmissionScene;
  tags?: readonly string[];
};

// Order matters: the first rule a title matches wins.
const sceneRules: [AdmissionScene, RegExp][] = [
  ["pay", /\bfees?\b|payment|\bpay\b|tuition/i],
  ["visa", /visa/i],
  ["offer", /offer|letter|interview|confirmation|accept/i],
  ["docs", /document|apostille|paperwork|transcript/i],
  ["travel", /departure|briefing|orientation|travel|flight/i],
  ["arrive", /arriv|pickup|airport|registration/i],
  ["campus", /classes|begin|enrol|campus|semester/i],
  ["talk", /counsel|consult|session|guidance/i],
  ["check", /eligib|requirement|assessment|check/i],
  ["plan", /shortlist|research|select|plan|choose|compare/i],
  ["submit", /appl|submit/i],
];
const fallbackScenes: AdmissionScene[] = ["plan", "docs", "submit", "offer"];

const matchScenes = (text: string) =>
  sceneRules.filter(([, rule]) => rule.test(text)).map(([scene]) => scene);

/** Pick an illustration per step, avoiding the same scene twice in a row. */
function pickScenes(steps: readonly AdmissionStep[]) {
  let prev: AdmissionScene | undefined;
  return steps.map((step, index) => {
    const options = step.scene
      ? [step.scene]
      : [...matchScenes(step.title), ...matchScenes(step.description)];
    const scene =
      options.find((option) => option !== prev) ??
      options[0] ??
      fallbackScenes[index % fallbackScenes.length];
    prev = scene;
    return scene;
  });
}

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Illustrated scenes (decorative) ---------- */

function PlanScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <g className={styles.map}>
        <path d="M40 40 90 28v82l-50 12Z" fill="#fff" />
        <path d="M90 28l50 12v82l-50-12Z" fill="#eef8f6" />
        <path d="M140 40l50-12v82l-50 12Z" fill="#fff" />
        <path
          d="M40 40 90 28l50 12 50-12v82l-50 12-50-12-50 12Z"
          fill="none"
          stroke="var(--deep)"
          strokeOpacity=".18"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M100 56q10-6 20 0t14 10M54 70q8-4 18 2M150 92q10-6 24-2"
          stroke="var(--deep)"
          strokeOpacity=".12"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <path
        className={styles.routePath}
        d="M60 102C82 72 108 106 128 76S160 58 168 58"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
      <circle cx="60" cy="102" r="5" fill="var(--accent)" />
      <circle
        cx="60"
        cy="102"
        r="9"
        fill="var(--accent)"
        opacity=".2"
        className={styles.pulse}
      />
      <g className={styles.pin}>
        <path
          d="M168 58c-7-8-11-13-11-19a11 11 0 0 1 22 0c0 6-4 11-11 19Z"
          fill="var(--deep)"
        />
        <circle cx="168" cy="39" r="4.5" fill="#fff" />
      </g>
      <g transform="translate(30 30)">
        <circle
          cx="16"
          cy="16"
          r="17"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".25"
          strokeWidth="2"
        />
        <g className={styles.needle}>
          <path d="M16 3l4 13h-8Z" fill="var(--accent)" />
          <path d="M16 29l4-13h-8Z" fill="var(--deep)" opacity=".55" />
        </g>
        <circle cx="16" cy="16" r="2" fill="#fff" />
      </g>
    </svg>
  );
}

function DocsScene() {
  const lines = (x: number, y: number) => (
    <path
      d={`M${x + 10} ${y + 16}h30M${x + 10} ${y + 26}h42M${x + 10} ${y + 36}h36M${x + 10} ${y + 46}h40M${x + 10} ${y + 56}h24`}
      stroke="var(--deep)"
      strokeOpacity=".18"
      strokeWidth="3"
      strokeLinecap="round"
    />
  );
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <ellipse
        cx="124"
        cy="124"
        rx="70"
        ry="6"
        fill="var(--deep)"
        opacity=".08"
      />
      <g className={styles.sheetBack}>
        <rect
          x="74"
          y="34"
          width="62"
          height="82"
          rx="7"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".15"
          strokeWidth="1.5"
        />
        {lines(74, 34)}
      </g>
      <g className={styles.sheetMid}>
        <rect
          x="92"
          y="28"
          width="62"
          height="84"
          rx="7"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".15"
          strokeWidth="1.5"
        />
        <rect
          x="102"
          y="38"
          width="20"
          height="5"
          rx="2.5"
          fill="var(--accent)"
        />
        {lines(92, 34)}
      </g>
      <g className={styles.passport}>
        <rect x="140" y="56" width="46" height="60" rx="6" fill="var(--deep)" />
        <circle
          cx="163"
          cy="80"
          r="10"
          fill="none"
          stroke="#ffd98a"
          strokeWidth="2"
        />
        <path
          d="M153 80h20M163 70c-5 6-5 14 0 20 5-6 5-14 0-20"
          fill="none"
          stroke="#ffd98a"
          strokeWidth="1.5"
        />
        <rect
          x="151"
          y="98"
          width="24"
          height="3"
          rx="1.5"
          fill="#ffd98a"
          opacity=".7"
        />
      </g>
      <g className={styles.badge}>
        <circle cx="146" cy="32" r="12" fill="var(--accent)" />
        <path
          d="m140 32 4.5 4.5 8-9"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function SubmitScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <ellipse
        cx="112"
        cy="122"
        rx="70"
        ry="6"
        fill="var(--deep)"
        opacity=".08"
      />
      <rect x="58" y="36" width="104" height="70" rx="8" fill="var(--deep)" />
      <rect x="65" y="43" width="90" height="56" rx="4" fill="#fff" />
      <rect
        x="73"
        y="52"
        width="40"
        height="5"
        rx="2.5"
        fill="var(--deep)"
        opacity=".25"
      />
      <rect x="73" y="62" width="74" height="7" rx="3.5" fill="var(--tint)" />
      <rect x="73" y="73" width="74" height="7" rx="3.5" fill="var(--tint)" />
      <rect
        x="73"
        y="86"
        width="74"
        height="5"
        rx="2.5"
        fill="var(--deep)"
        opacity=".1"
      />
      <rect
        className={styles.progress}
        x="73"
        y="86"
        width="74"
        height="5"
        rx="2.5"
        fill="var(--accent)"
      />
      <path d="M46 106h128l-9 11H55Z" fill="var(--deep)" opacity=".35" />
      <path
        className={styles.trail}
        d="M150 66q20-6 30-20"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <g className={styles.paperPlane}>
        <path
          d="M176 44l34-16-10 34-9-10Z"
          fill="#fff"
          stroke="var(--deep)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M191 52l19-24-24 18" fill="var(--accent)" opacity=".35" />
      </g>
    </svg>
  );
}

function OfferScene() {
  const confetti: {
    x: number;
    y: number;
    dx: string;
    dy: string;
    c: string;
    r?: boolean;
  }[] = [
    { x: 120, y: 40, dx: "-46px", dy: "-18px", c: "#ffce67" },
    { x: 120, y: 40, dx: "44px", dy: "-22px", c: "var(--accent)", r: true },
    { x: 120, y: 40, dx: "-30px", dy: "-34px", c: "#00999e", r: true },
    { x: 120, y: 40, dx: "28px", dy: "-36px", c: "#3d7be0" },
    { x: 120, y: 40, dx: "-58px", dy: "4px", c: "#00999e" },
    { x: 120, y: 40, dx: "58px", dy: "0px", c: "#ffce67", r: true },
  ];
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <ellipse
        cx="120"
        cy="124"
        rx="62"
        ry="6"
        fill="var(--deep)"
        opacity=".08"
      />
      <path d="M78 64 120 36l42 28Z" fill="var(--deep)" opacity=".8" />
      <rect x="78" y="64" width="84" height="56" rx="4" fill="var(--deep)" />
      <g className={styles.letter}>
        <rect x="88" y="44" width="64" height="62" rx="4" fill="#fff" />
        <rect
          x="97"
          y="53"
          width="30"
          height="5"
          rx="2.5"
          fill="var(--accent)"
        />
        <path
          d="M97 65h46M97 73h40M97 81h30"
          stroke="var(--deep)"
          strokeOpacity=".2"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className={styles.seal}>
          <circle cx="138" cy="92" r="8" fill="#ffce67" />
          <path
            d="m138 87 1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5Z"
            fill="#b7791f"
          />
        </g>
      </g>
      <path
        d="M78 74l42 26 42-26v42a4 4 0 0 1-4 4H82a4 4 0 0 1-4-4Z"
        fill="var(--accent)"
      />
      <path
        d="M78 120l34-28M162 120l-34-28"
        stroke="#fff"
        strokeOpacity=".25"
        strokeWidth="2"
      />
      {confetti.map((p, i) =>
        p.r ? (
          <rect
            key={i}
            className={styles.confetti}
            x={p.x - 3}
            y={p.y - 3}
            width="6"
            height="6"
            rx="1"
            fill={p.c}
            style={
              {
                "--dx": p.dx,
                "--dy": p.dy,
                "--d": `${i * 40}ms`,
              } as CSSProperties
            }
          />
        ) : (
          <circle
            key={i}
            className={styles.confetti}
            cx={p.x}
            cy={p.y}
            r="3.5"
            fill={p.c}
            style={
              {
                "--dx": p.dx,
                "--dy": p.dy,
                "--d": `${i * 40}ms`,
              } as CSSProperties
            }
          />
        ),
      )}
    </svg>
  );
}

function Shadow({ cx = 120, rx = 66 }: { cx?: number; rx?: number }) {
  return (
    <ellipse cx={cx} cy="124" rx={rx} ry="6" fill="var(--deep)" opacity=".08" />
  );
}

function TalkScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <Shadow />
      <g className={styles.bubbleA}>
        <rect
          x="46"
          y="30"
          width="96"
          height="48"
          rx="16"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".15"
          strokeWidth="1.5"
        />
        <path d="M66 77l-8 15 22-15Z" fill="#fff" />
        <path
          d="M62 47h52M62 60h34"
          stroke="var(--deep)"
          strokeOpacity=".18"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <g className={styles.bubbleB}>
        <rect
          x="102"
          y="64"
          width="92"
          height="44"
          rx="16"
          fill="var(--accent)"
        />
        <path d="M176 107l10 14-24-14Z" fill="var(--accent)" />
        {[128, 148, 168].map((cx, i) => (
          <circle
            key={cx}
            className={styles.dot}
            cx={cx}
            cy="86"
            r="5"
            fill="#fff"
            style={{ "--d": `${i * 140}ms` } as CSSProperties}
          />
        ))}
      </g>
      <circle cx="34" cy="106" r="13" fill="var(--deep)" opacity=".85" />
      <circle cx="34" cy="102" r="4.5" fill="#fff" opacity=".9" />
      <path d="M26 114a8 6 0 0 1 16 0" fill="#fff" opacity=".9" />
      <circle
        cx="208"
        cy="44"
        r="13"
        fill="#fff"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <circle cx="208" cy="40" r="4.5" fill="var(--accent)" />
      <path d="M200 52a8 6 0 0 1 16 0" fill="var(--accent)" />
    </svg>
  );
}

function CheckScene() {
  const widths = [34, 26, 38];
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <Shadow rx={56} />
      <g className={styles.board}>
        <rect
          x="80"
          y="24"
          width="80"
          height="98"
          rx="9"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".18"
          strokeWidth="1.5"
        />
        <rect x="102" y="17" width="36" height="14" rx="5" fill="var(--deep)" />
        {widths.map((w, i) => {
          const y = 44 + i * 24;
          return (
            <g key={y}>
              <rect
                x="92"
                y={y}
                width="15"
                height="15"
                rx="4"
                fill="var(--tint)"
                stroke="var(--accent)"
                strokeWidth="1.5"
              />
              <path
                className={styles.tick}
                d={`M95.5 ${y + 7.5}l3.5 3.5 5.5-7`}
                pathLength={1}
                fill="none"
                stroke="var(--deep)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ "--d": `${i * 160}ms` } as CSSProperties}
              />
              <rect
                x="115"
                y={y + 5}
                width={w}
                height="5"
                rx="2.5"
                fill="var(--deep)"
                opacity=".18"
              />
            </g>
          );
        })}
      </g>
      <g className={styles.lens}>
        <circle
          cx="172"
          cy="92"
          r="15"
          fill="#ffffffaa"
          stroke="var(--deep)"
          strokeWidth="4"
        />
        <path
          d="M183 103l13 13"
          stroke="var(--deep)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function PayScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <Shadow />
      <g className={styles.receipt}>
        <path
          d="M76 22h56v58l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5Z"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".15"
          strokeWidth="1.5"
        />
        <path
          d="M86 36h34M86 46h26M86 56h30"
          stroke="var(--deep)"
          strokeOpacity=".2"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g className={styles.bankCard}>
        <rect
          x="50"
          y="52"
          width="104"
          height="66"
          rx="11"
          fill="var(--deep)"
        />
        <rect x="50" y="66" width="104" height="12" fill="#00000033" />
        <rect x="62" y="88" width="20" height="15" rx="3" fill="#ffd98a" />
        <path
          d="M92 96h48"
          stroke="#fff"
          strokeOpacity=".45"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="132" cy="106" r="6" fill="var(--accent)" />
        <circle cx="141" cy="106" r="6" fill="#ffce67" opacity=".85" />
      </g>
      {[0, 1, 2].map((j) => (
        <ellipse
          key={j}
          cx="186"
          cy={114 - j * 9}
          rx="20"
          ry="6.5"
          fill="#ffce67"
          stroke="#b7791f"
          strokeWidth="1.5"
        />
      ))}
      <g className={styles.coin}>
        <ellipse
          cx="186"
          cy="87"
          rx="20"
          ry="6.5"
          fill="#ffd98a"
          stroke="#b7791f"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

function VisaScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <Shadow />
      <rect x="54" y="36" width="66" height="84" rx="7" fill="#fff" />
      <rect x="120" y="36" width="66" height="84" rx="7" fill="#fbfaf5" />
      <path
        d="M61 36h118a7 7 0 0 1 7 7v70a7 7 0 0 1-7 7H61a7 7 0 0 1-7-7V43a7 7 0 0 1 7-7ZM120 36v84"
        fill="none"
        stroke="var(--deep)"
        strokeOpacity=".18"
        strokeWidth="1.5"
      />
      <rect x="64" y="48" width="26" height="30" rx="4" fill="var(--tint)" />
      <circle cx="77" cy="59" r="6" fill="var(--accent)" opacity=".6" />
      <path d="M68 76a9 7 0 0 1 18 0" fill="var(--accent)" opacity=".6" />
      <path
        d="M64 90h44M64 100h34M64 110h40"
        stroke="var(--deep)"
        strokeOpacity=".18"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className={styles.stamp}>
        <circle
          cx="153"
          cy="80"
          r="21"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
        />
        <circle
          cx="153"
          cy="80"
          r="15"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeDasharray="2 3"
        />
        <text
          x="153"
          y="84"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          letterSpacing="1"
          fill="var(--accent)"
        >
          VISA
        </text>
      </g>
      <g className={styles.stamper}>
        <rect x="140" y="2" width="26" height="22" rx="6" fill="var(--deep)" />
        <rect
          x="136"
          y="22"
          width="34"
          height="8"
          rx="3"
          fill="var(--accent)"
        />
      </g>
    </svg>
  );
}

const PLANE =
  "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z";

function TravelScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <path
        d="M24 120h192"
        stroke="var(--deep)"
        strokeOpacity=".15"
        strokeWidth="2"
      />
      <path
        className={styles.runway}
        d="M118 114h150"
        stroke="var(--deep)"
        strokeOpacity=".22"
        strokeWidth="3"
        strokeDasharray="12 10"
      />
      <path
        className={styles.trail}
        d="M112 112q46-4 72-38"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <g className={styles.suitcase}>
        <path
          d="M70 62v-6a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v6"
          fill="none"
          stroke="var(--deep)"
          strokeWidth="4"
        />
        <rect
          x="52"
          y="62"
          width="60"
          height="50"
          rx="9"
          fill="var(--accent)"
        />
        <path
          d="M68 62v50M96 62v50"
          stroke="#fff"
          strokeOpacity=".35"
          strokeWidth="5"
        />
        <circle cx="62" cy="116" r="4.5" fill="var(--deep)" />
        <circle cx="102" cy="116" r="4.5" fill="var(--deep)" />
        <rect x="100" y="70" width="16" height="11" rx="2" fill="#ffce67" />
      </g>
      <g className={styles.takeoff}>
        <g transform="translate(168 44) rotate(60) scale(2.1)">
          <path d={PLANE} fill="var(--deep)" />
        </g>
      </g>
    </svg>
  );
}

function ArriveScene() {
  const towers: [number, number, number][] = [
    [40, 26, 38],
    [68, 18, 60],
    [88, 28, 32],
    [150, 22, 50],
    [174, 28, 30],
    [204, 16, 44],
  ];
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <circle
        className={styles.sun}
        cx="186"
        cy="40"
        r="15"
        fill="#ffce67"
        opacity=".85"
      />
      {towers.map(([x, w, h], i) => (
        <rect
          key={x}
          x={x}
          y={120 - h}
          width={w}
          height={h}
          rx="3"
          fill="var(--deep)"
          opacity={i % 2 ? 0.2 : 0.12}
        />
      ))}
      <path
        d="M24 120h192"
        stroke="var(--deep)"
        strokeOpacity=".2"
        strokeWidth="2"
      />
      <g className={styles.landing}>
        <g transform="translate(92 44) rotate(112) scale(1.6)">
          <path d={PLANE} fill="var(--deep)" />
        </g>
      </g>
      <g className={styles.pin}>
        <path
          d="M128 104c-9-10-14-16-14-24a14 14 0 0 1 28 0c0 8-5 14-14 24Z"
          fill="var(--accent)"
        />
        <circle cx="128" cy="80" r="5.5" fill="#fff" />
      </g>
      <ellipse
        className={styles.pulse}
        cx="128"
        cy="110"
        rx="10"
        ry="3"
        fill="var(--accent)"
        opacity=".35"
      />
    </svg>
  );
}

function CampusScene() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.scene}>
      <Shadow rx={60} />
      <path d="M68 60 120 34l52 26Z" fill="var(--deep)" />
      <rect
        x="72"
        y="60"
        width="96"
        height="8"
        fill="var(--deep)"
        opacity=".85"
      />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          className={styles.column}
          x={80 + i * 22}
          y="70"
          width="12"
          height="42"
          rx="2"
          fill="#fff"
          stroke="var(--deep)"
          strokeOpacity=".2"
          style={{ "--d": `${i * 60}ms` } as CSSProperties}
        />
      ))}
      <rect
        x="66"
        y="112"
        width="108"
        height="9"
        rx="2"
        fill="var(--deep)"
        opacity=".85"
      />
      <circle cx="120" cy="50" r="5" fill="#ffce67" />
      <g className={styles.cap}>
        <path d="M180 22l26 10-26 10-26-10Z" fill="var(--accent)" />
        <path d="M166 37v9c9 6 19 6 28 0v-9l-14 5Z" fill="var(--deep)" />
        <path
          d="M204 33v14"
          stroke="#ffce67"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="204" cy="49" r="3" fill="#ffce67" />
      </g>
    </svg>
  );
}

const scenes: Record<AdmissionScene, () => ReactElement> = {
  talk: TalkScene,
  check: CheckScene,
  plan: PlanScene,
  docs: DocsScene,
  submit: SubmitScene,
  offer: OfferScene,
  pay: PayScene,
  visa: VisaScene,
  travel: TravelScene,
  arrive: ArriveScene,
  campus: CampusScene,
};

function Sparkles() {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className={styles.sparkles}>
      {[
        [26, 22, 0],
        [212, 30, 0.6],
        [204, 108, 1.2],
      ].map(([x, y, d]) => (
        <path
          key={`${x}-${y}`}
          style={{ animationDelay: `${d}s` }}
          d={`M${x} ${y - 6}q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z`}
          fill="var(--accent)"
        />
      ))}
    </svg>
  );
}

/* ---------- Section ---------- */

export default function AdmissionJourney({
  id,
  eyebrow,
  title,
  intro,
  steps,
  destination,
  ctaLabel = "Start your admission process",
  children,
}: {
  id: string;
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  steps: readonly AdmissionStep[];
  /** Shown on the boarding pass: "From your plans → To {destination}". */
  destination: string;
  ctaLabel?: string;
  /** Extra content shown below the journey, e.g. a document checklist. */
  children?: ReactNode;
}) {
  const total = steps.length;
  const last = total; // "landed" position: past the final checkpoint
  const hopMs = total > 5 ? 520 : 720;
  const cols = total <= 4 ? Math.max(total, 1) : total % 3 === 0 ? 3 : 4;
  const stepScenes = pickScenes(steps);

  const rootRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [phase, setPhase] = useState<"idle" | "wait" | "play">("idle");
  const [active, setActive] = useState(last);

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          // Already on screen at load (e.g. #admission link): show the finished state.
          if (first) return;
          setPhase("play");
          for (let step = 0; step <= last; step++) {
            timers.current.push(
              window.setTimeout(() => setActive(step), 650 + step * hopMs),
            );
          }
          return;
        }
        if (first) {
          setPhase("wait");
          setActive(-1);
        }
        first = false;
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [clearTimers, last, hopMs]);

  const focusStep = (index: number) => {
    clearTimers();
    setActive(index);
  };

  const trackSpot = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  // Plane position along the track: home (0%) → checkpoint centres → campus (100%).
  const position =
    active < 0 ? 0 : active >= last ? 100 : ((active + 0.5) / total) * 100;
  const current = active >= 0 && active < last ? steps[active] : null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={styles.section}
    >
      <div
        ref={rootRef}
        data-phase={phase}
        className={styles.wrap}
        style={{ "--n": total, "--cols": cols } as CSSProperties}
      >
        <header className={styles.head}>
          <div>
            <p className={`${styles.eyebrow} type-eyebrow`}>
              <span aria-hidden className={styles.eyebrowLine} />
              {eyebrow}
            </p>
            <h2 id={`${id}-heading`} className="type-section-title mt-2">
              {title}
            </h2>
            {intro && (
              <p className={`${styles.lede} type-section-copy`}>{intro}</p>
            )}
          </div>
          <div className={styles.status} aria-hidden>
            <span
              className={styles.statusDot}
              data-done={active >= last || undefined}
            />
            {current ? (
              <span key={active} className={styles.statusText}>
                <b>Step {pad(active + 1)}</b> · {current.title}
              </span>
            ) : (
              <span key="all" className={styles.statusText}>
                <b>{active >= last ? "Ready for take-off" : "Boarding"}</b> ·{" "}
                {total} steps to campus
              </span>
            )}
          </div>
        </header>

        {/* Flight track (desktop) */}
        <div
          className={styles.track}
          aria-hidden
          style={{ "--pos": `${position}%` } as CSSProperties}
        >
          <span className={styles.cloud} style={{ left: "18%", top: "-8px" }} />
          <span
            className={styles.cloud}
            style={{ left: "64%", top: "26px", animationDelay: "-9s" }}
          />
          <span className={`${styles.endpoint} ${styles.home}`}>
            <FiHome />
          </span>
          <span className={styles.rail} />
          <span className={styles.railFill} />
          {steps.map((step, index) => (
            <span
              key={step.title}
              className={styles.node}
              style={{ left: `${((index + 0.5) / total) * 100}%` }}
              data-reached={index <= active || undefined}
              data-current={index === active || undefined}
            >
              {index < active ? <FiCheck /> : pad(index + 1)}
            </span>
          ))}
          <span
            className={`${styles.endpoint} ${styles.campus}`}
            data-reached={active >= last || undefined}
          >
            <LuGraduationCap />
          </span>
          <span className={styles.plane}>
            <svg viewBox="0 0 24 24">
              <path d={PLANE} />
            </svg>
          </span>
        </div>

        <ol
          className={styles.grid}
          data-many={total > 4 || undefined}
          onPointerLeave={() => phase !== "wait" && focusStep(last)}
        >
          {steps.map((step, index) => {
            const scene = stepScenes[index];
            const Art = scenes[scene];
            return (
              <li
                key={step.title}
                className={`${styles.cell} ${styles[scene]}`}
                style={{ "--i": index } as CSSProperties}
                onPointerEnter={() => focusStep(index)}
              >
                <article
                  className={styles.card}
                  data-current={index === active || undefined}
                  data-done={index < active || undefined}
                  onPointerMove={trackSpot}
                >
                  <div className={styles.banner}>
                    <Sparkles />
                    <Art />
                    <span className={styles.chip}>
                      Step {pad(index + 1)}
                      <FiCheck aria-hidden className={styles.chipCheck} />
                    </span>
                  </div>
                  <div className={styles.body}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    {!!step.tags?.length && (
                      <ul className={styles.tags} aria-label="Covers">
                        {step.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        {/* Boarding pass CTA */}
        <div className={styles.ticket}>
          <div className={styles.ticketMain}>
            <p className={styles.ticketLabel}>Admission boarding pass</p>
            <div className={styles.route}>
              <div>
                <span>From</span>
                <strong>Your plans</strong>
              </div>
              <div className={styles.flight} aria-hidden>
                <span className={styles.flightLine} />
                <svg viewBox="0 0 24 24" className={styles.flightPlane}>
                  <path d={PLANE} />
                </svg>
              </div>
              <div className={styles.dest}>
                <span>To</span>
                <strong>{destination}</strong>
              </div>
            </div>
          </div>
          <div className={styles.stub}>
            <ModalTrigger
              variant="custom"
              aria-label={ctaLabel}
              className={styles.cta}
            >
              <span>{ctaLabel}</span>
              <span aria-hidden className={styles.ctaIcon}>
                <FiArrowUpRight />
              </span>
            </ModalTrigger>
            <p>Free consultation with a counsellor</p>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
