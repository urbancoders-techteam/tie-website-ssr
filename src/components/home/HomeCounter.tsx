"use client";

import LikeCounter from "@/components/LikeCounter";
import ContainerWrapper from "../ContainerWrapper";

const STATS = [
  { end: 10, label: "Years of expertise" },
  { end: 3000, label: "Students placed globally" },
  { end: 1000, label: "University partners" },
] as const;

const ITEM_DURATION_MS = 2000;
const STAGGER_MS = 50;

const VALUE_CLASS =
  "min-h-[1.15em] text-3xl font-extrabold tracking-tight tabular-nums antialiased sm:text-4xl md:text-[2.75rem] md:leading-none";

function cellBorderClass(index: number) {
  if (index === 0) return "border-r border-b border-white/15 lg:border-b-0";
  if (index === 1) return "border-b border-white/15 lg:border-b-0 lg:border-r";
  if (index === 2) return "border-r border-white/15";
  return "";
}

export default function HomeCounter() {
  return (
    <section
      className="hx-counter w-full text-white"
      aria-label="Taksheela Institute at a glance"
      style={{
        background:
          "linear-gradient(90deg, rgba(0,169,157,1) 0%, rgba(0,169,157,1) 55%, rgba(0,160,150,1) 100%)",
      }}
    >
      <ContainerWrapper className="px-0">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          <div
            className={`flex flex-col items-center justify-center px-4 py-[25px] text-center sm:px-6 sm:py-[29px] lg:items-start lg:px-0 lg:py-[19px] ${cellBorderClass(0)}`}
          >
            <dt className="sr-only">Google rating</dt>
            <dd>
              <a
                href="https://www.google.com/search?q=taksheela+kolkata+google+rating&sca_esv=b76b8173a451aa58&sxsrf=AKL5yDj_4Tsk6-kuKwA7mIIz37IeZVrjVg%3A1796028396506&ei=7DcNa_qmHsuF4-EPoM2MmAw&biw=1470&bih=835&oq=taksheela+kolkata+google+ra&gs_lp=Egxnd3Mtd2l6LXNlcnAiG3Rha3NoZWVsYSBrb2xrYXRhIGdvb2dsZSByYSoHCAAYChigATIHECEYChigATIHECEYChigATIFECEYnwUyBRAhGJ8FMgUQIRifBTIFECEYnwVIwThQ3QNY3i5wBngBkAECmAHWA6ABmB-qAQkxLjUuNi4zLjK4AQHIAQD4AQGYAhWgAu8ZwgIKEAAYRxjWBBiwA8ICBhAAGBYYHsICCxAAGIAEGIoFGIYDwgIFEAAY7wXCAgYQIRgNGBXCAgQQIRgVmAMAiAYBkAYGkgcJNy41LjYuMi4xoAeTaLIHCTEuNS42LjIuMbgH1RnCBwYwLjE2LjXIBzaACAE&sclient=gws-wiz-serp#sv=CAwSxQMKBmxjbF9wdhKlAgoEbXN0axKcAkFVdEV4ZkJTQ2lGY0ZCLWRPWHgtWlFhVl9KZjBVeWZVSVhrZDN6NFBIdGlmLTRfTEg0TDZfUk5maF8xS3BMQjMxUkVtQXdqSlJFUjQ2SFoySmVPXzdtSGhWMHhackZqVWhEU0pOYXpxUUpqNUJkU01VdWg2RVd0Nzc4ekRuVkpoVzlMcTZHWk43T0YwdlhqbFVVbFFhMzV5VnNJSjNhM29SVGNlYVBKMW15VXFpVkpjRkpWR1p3WnNqVUNiOE9XX0tsSktBcUxKR3dYWTNjVksyRlNKeUI4OUdWRjZwWWRybV9BN3M0SHF5X3JYbjJFSl84bWpGVk0zQmZSN2dvS19YT2RuNEYyXzZreDNqZ1ZYSkROeFNMN1l6VG43EiQKAXESH3Rha3NoZWVsYSBrb2xrYXRhIGdvb2dsZSByYXRpbmcSCAoCaGwSAmVuEk8KA3B2cRJIQ2cwdlp5OHhNV0ozYUdKa2FqVjJTaDkwWVd0emFHVmxiR0VnYTI5c2EyRjBZU0JuYjI5bmJHVWdjbUYwYVc1bmdBRUJrQUVCGhJsb2NhbC1wbGFjZS12aWV3ZXIYCiDW-862BQ:~:text=Education%20in%20Ballygunge-,%2C,-Kolkata%20has%20a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="4.7 out of 5 on Google. View Taksheela Institute of Education reviews on Google (opens in a new tab)"
                className="group flex flex-col items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="flex items-center justify-center gap-2 sm:gap-3">
                  <span className={VALUE_CLASS}>4.7</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-block whitespace-nowrap text-xl leading-none tracking-[0.08em] transition-transform group-hover:scale-105 sm:text-2xl"
                  >
                    <span className="text-white/40">★★★★★</span>
                    <span
                      data-stars-fill
                      className="absolute inset-y-0 left-0 w-[94%] overflow-hidden whitespace-nowrap text-[#ffd76a]"
                    >
                      ★★★★★
                    </span>
                  </span>
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/95 underline decoration-white/60 underline-offset-4 sm:text-xs sm:tracking-[0.14em]">
                  Google reviews
                </span>
              </a>
            </dd>
          </div>
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center px-4 py-[25px] text-center sm:px-6 sm:py-[29px] lg:py-[19px] ${cellBorderClass(
                i + 1,
              )}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className={VALUE_CLASS} aria-live="off">
                <LikeCounter
                  target={stat.end}
                  durationMs={ITEM_DURATION_MS}
                  startDelayMs={i * STAGGER_MS}
                  easing="linear"
                  suffix="+"
                  useGrouping
                  className="text-inherit"
                />
              </dd>
              <p className="mt-2 max-w-[12rem] text-[10px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/95 sm:max-w-none sm:text-xs sm:tracking-[0.14em]">
                {stat.label}
              </p>
            </div>
          ))}
        </dl>
      </ContainerWrapper>
    </section>
  );
}
