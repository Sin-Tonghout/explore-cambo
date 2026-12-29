"use client";

import Image from "next/image";
import { useState } from "react";
import { demoPlaces, homeText } from "./home-content";

export default function HomePage() {
  const [language, setLanguage] = useState<"en" | "km">("en");
  const [query, setQuery] = useState("");
  const text = homeText[language];

  // Search matches both languages
  const found = demoPlaces.filter((place) =>
    [place.en.name, place.en.area, place.km.name, place.km.area]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <div lang={language}>
      <div className="bg-(--band) text-[#f7f3e8]">
        <header className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 px-5 py-4">
          <strong className="mr-auto text-xl">Explore Cambo</strong>
          <nav className="order-last flex w-full gap-5 md:order-none md:w-auto">
            <a href="#places">{text.places}</a>
            <a href="#planning">{text.planning}</a>
          </nav>
          <button className="rounded border border-(--stone) px-3 py-1" onClick={() => setLanguage(language === "en" ? "km" : "en")}>
            {text.switchTo}
          </button>
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold md:text-6xl md:leading-tight">{text.title}</h1>
            <p className="mt-5 max-w-md text-lg">{text.intro}</p>
            <label className="mt-8 block">
              {text.search}
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mt-2 block w-full max-w-md rounded bg-[#f7f3e8] px-4 py-3 text-[#252825]"
              />
            </label>
          </div>
          <div className="stack mx-auto w-full max-w-sm" aria-hidden="true">
            <div className="layer">
              {demoPlaces.map((place, index) => (
                <div key={place.color} className="mx-auto flex h-24 items-end p-4 text-xl shadow-xl" style={{ background: `linear-gradient(transparent 30%, rgb(0 0 0 / .65)), url(${place.photo.src}) center / cover`, width: `${60 + index * 20}%` }}>
                  {place[language].area}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-6xl px-5">
        <section id="places" className="py-16">
          <h2 className="text-3xl font-semibold">{text.places}</h2>
          <p className="mt-1">{text.demo}</p>
          <div aria-live="polite">
            {found.map((place) => (
              <article key={place.color} className="mt-8 grid gap-4 border-t-4 pt-4 md:grid-cols-3" style={{ borderColor: place.color }}>
                <div className="relative h-64 md:col-span-3 md:h-[34rem]">
                  <Image src={place.photo.src} alt={place[language].name} fill sizes="(max-width: 1152px) 100vw, 1152px" className="rounded object-cover object-[center_20%]" />
                </div>
                <h3 className="text-2xl font-semibold">{place[language].name}</h3>
                <p>{place[language].area}</p>
                <p>{place[language].text}</p>
              </article>
            ))}
            {found.length === 0 && <p className="mt-8">{text.none}</p>}
          </div>
        </section>

        <section id="planning" className="py-16">
          <h2 className="text-3xl font-semibold">{text.soon}</h2>
          <ol className="mt-6 grid list-inside list-decimal gap-4 text-xl md:grid-cols-3">
            {text.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="bg-(--band) px-5 py-8 text-center text-[#f7f3e8]">
        <p>{text.footer}</p>
        <ul className="mt-4 text-sm">
          {demoPlaces.map((place) => (
            <li key={place.color}>
              {place.en.area}: <a className="underline" href={place.photo.source}>photo</a> by {place.photo.author},{" "}
              <a className="underline" href={place.photo.licenseUrl}>{place.photo.license}</a>, resized and cropped
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}