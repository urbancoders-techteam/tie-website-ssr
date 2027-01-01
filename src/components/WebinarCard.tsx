"use client";

import { Icon } from "@iconify/react";
import moment from "moment";
import React, { useEffect, useId, useRef, useState } from "react";
import SafeImage from "@/components/SafeImage";

interface WebinarCardProps {
  data: {
    title: string;
    description: string;
    image: string;
    date: string;
    content?: string;
    url?: string;
  };
  imageheight?: number;
  imagewidth?: number;
  /**
   * default: the original card.
   * reel: fixed-height card for horizontal shelves (homepage events). Read More
   * flips it over to a back face that holds the whole description.
   */
  variant?: "default" | "reel";
}

const WebinarCard: React.FC<WebinarCardProps> = ({
  data,
  variant = "default",
}) => {
  const [expanded, setExpanded] = useState(false);
  const textId = useId();
  const frontBtn = useRef<HTMLButtonElement>(null);
  const backBtn = useRef<HTMLButtonElement>(null);
  const mounted = useRef(false);

  // Reel: after a flip, keep keyboard focus on the face that is now showing.
  useEffect(() => {
    if (variant !== "reel") return;
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    (expanded ? backBtn : frontBtn).current?.focus({ preventScroll: true });
  }, [expanded, variant]);

  const handleReadMoreClick = () => {
    setExpanded(true);
  };

  const handleShowLessClick = () => {
    setExpanded(false);
  };

  const changeHTMLToText = (htmlString: string): string => {
    if (!htmlString) return "";
    const stripped = htmlString.replace(/<[^>]*>?/gm, "");
    return stripped.trim();
  };
  

  useEffect(() => {
    if (data?.description) changeHTMLToText(data.description);
  }, [data]);

  if (variant === "reel") {
    const when = data?.date ? moment(data.date, ["DD MMM YYYY", moment.ISO_8601]) : null;
    const valid = Boolean(when?.isValid());
    const text = data?.description ? changeHTMLToText(data.description) : "";
    const face = "absolute inset-0 flex flex-col overflow-hidden rounded-[26px] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
    const dateTile = (filled: boolean) =>
      data?.date ? (
        valid ? (
          <time
            dateTime={when!.format("YYYY-MM-DD")}
            className={`flex w-[3.5rem] shrink-0 flex-col items-center rounded-2xl border py-2 leading-none transition-colors duration-300 ${
              filled
                ? "border-[#00999e] bg-[#00999e] text-white"
                : "border-[#00999e]/25 bg-[#00999e]/[0.07] text-[#007c80] group-hover/ev:border-[#00999e] group-hover/ev:bg-[#00999e] group-hover/ev:text-white"
            }`}
          >
            <span className="text-[1.45rem] font-black tracking-tight">{when!.format("DD")}</span>
            <span className="mt-1 text-[0.66rem] font-black uppercase tracking-[0.16em]">{when!.format("MMM")}</span>
            <span className="mt-0.5 text-[0.62rem] font-bold opacity-75">{when!.format("YYYY")}</span>
          </time>
        ) : (
          <p className={`shrink-0 text-xs font-semibold ${filled ? "text-[#8ce3d9]" : "text-[#00999E]"}`}>{data.date}</p>
        )
      ) : null;

    return (
      <article
        data-open={expanded ? "1" : undefined}
        className="group/ev relative h-[500px] w-[min(84vw,340px)] transition-[translate] duration-500 [perspective:1600px] [transition-timing-function:cubic-bezier(0.3,1.4,0.5,1)] hover:-translate-y-1.5 lg:h-[520px] lg:w-[clamp(320px,25vw,380px)]"
      >
        <div
          className={`relative h-full w-full transition-transform duration-[950ms] [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(0.65,-0.1,0.25,1.2)] ${
            expanded ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front: photo, date, title and a four-line preview. */}
          <div
            inert={expanded}
            className={`${face} border border-[#0a0f16]/[0.08] bg-white p-2.5 shadow-[0_18px_40px_-34px_rgba(11,31,51,0.45)] transition-[box-shadow,border-color] duration-500 group-hover/ev:border-[#00999e]/40 group-hover/ev:shadow-[0_32px_54px_-32px_rgba(0,153,158,0.6)]`}
          >
            <div className="relative h-[190px] shrink-0 overflow-hidden rounded-[20px] bg-[#e6f4ef] lg:h-[210px]">
              {/* Wider than its frame so the shelf can slide it (parallax) via --px. */}
              <div className="absolute inset-y-0 -inset-x-[10%] [translate:calc(var(--px,0)*1%)_0]">
                <SafeImage
                  src={data?.image}
                  alt={data?.title || "Event"}
                  fill
                  draggable={false}
                  className="object-cover transition-[scale] duration-[900ms] ease-out group-hover/ev:scale-[1.06]"
                  sizes="(max-width: 1023px) 92vw, 420px"
                />
              </div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1f33]/35 via-transparent to-transparent" />
            </div>

            <div className="flex min-h-0 flex-1 flex-col px-3 pb-2 pt-5">
              <div className="flex items-start gap-4">
                {dateTile(false)}
                <h3 className="pt-0.5 text-[1.08rem] font-black leading-snug tracking-tight text-[#0a0f16] lg:text-[1.15rem]">{data?.title}</h3>
              </div>
              <div className="mt-3 min-h-0 flex-1 overflow-hidden text-[0.93rem] leading-relaxed text-[#26333f]">
                <p className="line-clamp-4">{text}</p>
              </div>
              <div className="mt-4 flex items-center border-t border-[#0a0f16]/[0.07] pt-4">
                <button
                  ref={frontBtn}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={textId}
                  onClick={handleReadMoreClick}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#00999e]/40 px-5 text-sm font-bold text-[#007c80] transition-colors hover:bg-[#00999e] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00999e] group-hover/ev:border-[#00999e]"
                >
                  Read More <Icon icon="fluent:arrow-right-28-regular" className="transition-[translate] duration-300 group-hover/ev:translate-x-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Back: the whole description on navy. */}
          <div
            inert={!expanded}
            className={`${face} bg-[#0b1f33] p-6 text-white shadow-[0_32px_60px_-34px_rgba(11,31,51,0.9)] [transform:rotateY(180deg)]`}
          >
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <SafeImage src={data?.image} alt="" fill className="scale-110 object-cover opacity-[0.13] blur-[2px]" sizes="(max-width: 1023px) 92vw, 420px" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_100%_0%,rgba(0,153,158,0.42),transparent_65%)]" />
              {valid ? (
                <span className="absolute -bottom-6 -right-3 text-[9.5rem] font-black leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(140,227,217,0.16)]">
                  {when!.format("DD")}
                </span>
              ) : null}
            </div>

            <div className="relative flex items-start gap-4">
              {dateTile(true)}
              <h3 className="pt-0.5 text-[1.08rem] font-black leading-snug tracking-tight text-white lg:text-[1.15rem]">{data?.title}</h3>
            </div>
            <div
              id={textId}
              data-lenis-prevent
              className="relative mt-5 min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6 pr-2 text-[0.95rem] leading-relaxed text-white/85 [mask-image:linear-gradient(180deg,#000_calc(100%-1.75rem),transparent)] [scrollbar-color:rgba(140,227,217,0.45)_transparent] [scrollbar-width:thin]"
            >
              <p>{text}</p>
              {expanded && !data?.url && data?.content ? <p className="mt-2">{data.content}</p> : null}
            </div>
            <div className="relative mt-4 flex items-center border-t border-white/10 pt-4">
              {!data?.url && (
                <button
                  ref={backBtn}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={textId}
                  onClick={handleShowLessClick}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#0b1f33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ce3d9]"
                >
                  Show Less <Icon icon="fluent:arrow-right-28-regular" className="-rotate-90" />
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div
      className={`flex flex-col justify-between bg-white rounded-lg shadow-md mb-6 w-[320px] md:w-[360px] overflow-hidden ${
        expanded ? "h-auto" : "h-[500px]"
      }`}
    >
      <div>
        <div className="relative w-full h-60">
          <SafeImage
            src={data?.image}
            alt={data?.title || "Event"}
            fill
            className="object-cover rounded-t-lg"
            sizes="360px"
          />
        </div>

        <div className="p-4 mt-1">
          <h3 className="text-[16px] font-semibold mb-1 text-start">
            {data?.title}
          </h3>
          <p className="text-xs text-[#00999E] font-semibold text-start mb-1">
            {data?.date && moment(data?.date, ["DD MMM YYYY", moment.ISO_8601]).format("DD MMM YYYY")}
          </p>
          <p
            className={`text-sm text-justify ${
              !expanded ? "line-clamp-5" : ""
            }`}
          >
            {data?.description && changeHTMLToText(data.description)}
          </p>

          {expanded && !data?.url && (
            <p className="text-sm text-justify mt-2">{data?.content}</p>
          )}
        </div>
      </div>

      <div className="flex justify-center pb-4 mt-auto">
        {!expanded && (
          <button
            onClick={handleReadMoreClick}
            className="px-5 py-2 text-sm font-semibold flex items-center gap-2 bg-[#00999E] text-white rounded-full hover:bg-[#007e86] transition"
          >
            Read More <Icon icon="fluent:arrow-right-28-regular" />
          </button>
        )}
        {expanded && !data?.url && (
          <button
            onClick={handleShowLessClick}
            className="px-5 py-2 text-sm font-semibold flex items-center gap-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
          >
            Show Less <Icon icon="fluent:arrow-right-28-regular" />
          </button>
        )}
      </div>
    </div>
  );
};

export default WebinarCard;
