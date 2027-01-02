"use client";

import { useMemo } from "react";
import countries from "@/constants/countries.json";

const iso: Record<string, string> = {
  USA: "USA",
  UK: "GBR",
  Ireland: "IRL",
  Canada: "CAN",
  Germany: "DEU",
  Australia: "AUS",
  Singapore: "SGP",
  Italy: "ITA",
  France: "FRA",
  Dubai: "ARE",
  "New-Zealand": "NZL",
};

type Coordinates = number[][][][];
function pathFromCoordinates(coordinates: Coordinates) {
  return coordinates
    .map((polygon) =>
      polygon
        .map(
          (ring) =>
            ring
              .map(
                ([longitude, latitude], index) =>
                  `${index ? "L" : "M"}${((longitude + 180) * 2).toFixed(1)},${((90 - latitude) * 2).toFixed(1)}`,
              )
              .join(" ") + " Z",
        )
        .join(" "),
    )
    .join(" ");
}

export default function DestinationMap({
  selected,
  excluded,
  onSelect,
}: {
  selected: string;
  excluded: string;
  onSelect: (slug: string) => void;
}) {
  const features = useMemo(
    () =>
      countries.features
        .filter((feature) => feature.properties.ADMIN !== "Antarctica")
        .map((feature) => {
          const geometry = feature.geometry;
          const polygons = (
            geometry.type === "Polygon"
              ? [geometry.coordinates]
              : geometry.coordinates
          ) as Coordinates;
          return {
            name: feature.properties.ADMIN,
            code: feature.properties.ISO_A3,
            path: pathFromCoordinates(polygons),
          };
        }),
    [],
  );
  return (
    <svg
      viewBox="0 0 720 300"
      width="100%"
      height="100%"
      role="group"
      aria-label="Select a study destination on the map"
      preserveAspectRatio="xMidYMid meet"
    >
      {features.map((feature) => {
        const slug = Object.keys(iso).find((key) => iso[key] === feature.code && key.toLowerCase() !== excluded.toLowerCase());
        return (
          <path
            key={feature.name}
            d={feature.path}
            fill={
              feature.code === iso[selected]
                ? "#00999e"
                : slug ? "#8ebfb5" : feature.code === "IND"
                  ? "#125467"
                  : "#dde3e4"
            }
            stroke="#fff"
            strokeWidth=".5"
            fillRule="evenodd"
            role={slug ? "button" : undefined}
            tabIndex={slug ? 0 : undefined}
            aria-label={slug ? feature.name : undefined}
            onClick={slug ? () => onSelect(slug) : undefined}
            onKeyDown={
              slug
                ? (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(slug);
                    }
                  }
                : undefined
            }
            style={slug ? { cursor: "pointer" } : undefined}
          >
            <title>{feature.name}</title>
          </path>
        );
      })}
    </svg>
  );
}
