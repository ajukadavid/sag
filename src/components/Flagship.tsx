"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./Icon";

const models = {
  "18": {
    title: '18" Rechargeable Fan with Mosquito Repellant',
    desc: "Engineered for Nigerian and Sub-Saharan African homes facing power instability. Delivers strong airflow, emergency illumination, and mosquito protection in a single solar-ready unit.",
    sales: "SOLAR + AC DUAL CHARGING • 1-YEAR WARRANTY",
  },
  "16": {
    title: '16" Rechargeable Solar Fan',
    desc: "Compact everyday solar-rechargeable standing fan ideal for bedrooms, small offices, and off-grid spaces. Built with dual AC/solar charging and long-life battery backup.",
    sales: "SOLAR + AC DUAL CHARGING • COMPACT STAND",
  },
} as const;

type ModelKey = keyof typeof models;

const benefits = [
  {
    icon: "solar_power",
    title: "Dual Charging",
    body: "Solar panel + AC electric for uninterrupted cooling.",
  },
  {
    icon: "shield",
    title: "Mosquito Repellant",
    body: "Built-in health protection for malaria-prone regions.",
  },
  {
    icon: "lightbulb",
    title: "Built-in LED Light",
    body: "Reliable room illumination during grid outages.",
  },
  {
    icon: "settings_remote",
    title: "Remote & Warranty",
    body: "Wireless remote control backed by a 1-year warranty.",
  },
] as const;

export function Flagship() {
  const [model, setModel] = useState<ModelKey>("18");
  const active = models[model];

  return (
    <section
      id="flagship"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Flagship Product
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Comfort, light &amp; protection in one device
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Fan model selector"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {(["18", "16"] as const).map((key) => {
              const selected = model === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setModel(key)}
                  className={
                    selected
                      ? "px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change"
                      : "px-gutter-md py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
                  }
                >
                  {key === "18" ? '18" Solar Fan (Flagship)' : '16" Solar Fan'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <Image
                src="/images/flagship-left.jpg"
                alt="SunnyAxis Global 18-inch Rechargeable Solar Fan with solar panel and remote"
                width={800}
                height={1000}
                className="w-full h-80 object-cover object-center"
              />
            </div>
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <Image
                src="/images/flag-right.JPG"
                alt="SunnyAxis Global solar fan lifestyle product shot"
                width={800}
                height={1000}
                className="w-full h-80 object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {active.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {active.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {benefits.map((item) => (
                <div
                  key={item.title}
                  className="p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-gutter-sm"
                >
                  <Icon
                    name={item.icon}
                    className="text-light-primary mt-0.5 shrink-0"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {item.body}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {active.sales}
              </span>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Icon name="local_shipping" className="text-title-md" />
                Order retail or bulk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
