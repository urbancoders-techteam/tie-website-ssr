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

const VALUE_CLASS = "fx-stat-value";

export default function HomeCounter() {
  return (
    <section
      className="fx-stats"
      aria-label="Taksheela Institute at a glance"
    >
      <ContainerWrapper>
        <dl className="fx-stats-grid">
          <div className="fx-stat" style={{ ["--i" as string]: 0 }}>
            <dt className="sr-only">Google rating</dt>
            <dd>
              <a
                href="https://www.google.com/search?q=taksheela+kolkata+google+rating&sca_esv=b76b8173a451aa58&sxsrf=AKL5yDj_4Tsk6-kuKwA7mIIz37IeZVrjVg%3A1796028396506&ei=7DcNa_qmHsuF4-EPoM2MmAw&biw=1470&bih=835&oq=taksheela+kolkata+google+ra&gs_lp=Egxnd3Mtd2l6LXNlcnAiG3Rha3NoZWVsYSBrb2xrYXRhIGdvb2dsZSByYSoHCAAYChigATIHECEYChigATIHECEYChigATIFECEYnwUyBRAhGJ8FMgUQIRifBTIFECEYnwVIwThQ3QNY3i5wBngBkAECmAHWA6ABmB-qAQkxLjUuNi4zLjK4AQHIAQD4AQGYAhWgAu8ZwgIKEAAYRxjWBBiwA8ICBhAAGBYYHsICCxAAGIAEGIoFGIYDwgIFEAAY7wXCAgYQIRgNGBXCAgQQIRgVmAMAiAYBkAYGkgcJNy41LjYuMi4xoAeTaLIHCTEuNS42LjIuMbgH1RnCBwYwLjE2LjXIBzaACAE&sclient=gws-wiz-serp#sv=CAwSxQMKBmxjbF9wdhKlAgoEbXN0axKcAkFVdEV4ZkJTQ2lGY0ZCLWRPWHgtWlFhVl9KZjBVeWZVSVhrZDN6NFBIdGlmLTRfTEg0TDZfUk5maF8xS3BMQjMxUkVtQXdqSlJFUjQ2SFoySmVPXzdtSGhWMHhackZqVWhEU0pOYXpxUUpqNUJkU01VdWg2RVd0Nzc4ekRuVkpoVzlMcTZHWk43T0YwdlhqbFVVbFFhMzV5VnNJSjNhM29SVGNlYVBKMW15VXFpVkpjRkpWR1p3WnNqVUNiOE9XX0tsSktBcUxKR3dYWTNjVksyRlNKeUI4OUdWRjZwWWRybV9BN3M0SHF5X3JYbjJFSl84bWpGVk0zQmZSN2dvS19YT2RuNEYyXzZreDNqZ1ZYSkROeFNMN1l6VG43EiQKAXESH3Rha3NoZWVsYSBrb2xrYXRhIGdvb2dsZSByYXRpbmcSCAoCaGwSAmVuEk8KA3B2cRJIQ2cwdlp5OHhNV0ozYUdKa2FqVjJTaDkwWVd0emFHVmxiR0VnYTI5c2EyRjBZU0JuYjI5bmJHVWdjbUYwYVc1bmdBRUJrQUVCGhJsb2NhbC1wbGFjZS12aWV3ZXIYCiDW-862BQ:~:text=Education%20in%20Ballygunge-,%2C,-Kolkata%20has%20a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="4.7 out of 5 on Google. View Taksheela Institute of Education reviews on Google (opens in a new tab)"
                className="fx-stat-link"
              >
                <span className="fx-stat-rating">
                  <span className={VALUE_CLASS}>4.7</span>
                  <span
                    aria-hidden="true"
                    className="fx-stars"
                  >
                    <span className="fx-stars-base">★★★★★</span>
                    <span data-stars-fill className="fx-stars-fill">
                      ★★★★★
                    </span>
                  </span>
                </span>
                <span className="fx-stat-label fx-stat-label--link">
                  Google reviews
                </span>
              </a>
            </dd>
          </div>
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="fx-stat"
              style={{ ["--i" as string]: i + 1 }}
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
              <p className="fx-stat-label">
                {stat.label}
              </p>
            </div>
          ))}
        </dl>
      </ContainerWrapper>
    </section>
  );
}
