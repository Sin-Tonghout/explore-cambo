"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { demoPlaces, homeText } from "./home-content";

export default function HomePage({ initialLanguage }: { initialLanguage: "en" | "km" }) {
  const [language, setLanguage] = useState(initialLanguage);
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
      <a href="#places" className="sr-only focus:not-sr-only focus:block focus:p-3">{text.skip}</a>
      <div className="on-dark bg-(--band) text-[#f7f3e8]">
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
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                document.getElementById("places")?.scrollIntoView();
              }}
            >
              <label className="mt-8 block">
              {text.search}
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mt-2 block w-full max-w-md rounded bg-[#f7f3e8] px-4 py-3 text-[#252825]"
              />
            </label>
              <button type="submit" className="mt-3 rounded border border-(--stone) px-5 py-2">{text.button}</button>
            </form>
          </div>
          <div className="stack mx-auto w-full max-w-sm">
            <div className="layer">
              {demoPlaces.slice(0, 3).map((place, index) => (
                <a key={place.color} href={`#place-${place.color.slice(1)}`} onClick={() => setQuery("")} className="mx-auto flex h-24 items-end p-4 text-xl shadow-xl" style={{ background: `linear-gradient(transparent 30%, rgb(0 0 0 / .65)), url(${place.photo.src}) center / cover`, width: `${60 + index * 20}%` }}>
                  {place[language].area}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-6xl px-5">
        <section id="places" className="py-16">
          <h2 className="text-3xl font-semibold">{text.places}</h2>
          <p className="mt-1">{text.demo}</p>
          <div aria-live="polite" className="mt-4 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            <p className="col-span-full">{text.shown} {found.length}</p>
            {found.map((place) => (
              <article id={`place-${place.color.slice(1)}`} key={place.color} className="flex flex-col gap-2 border-t-4 pt-4" style={{ borderColor: place.color }}>
                <div className="relative aspect-[4/3]">
                  <Image src={place.photo.src} loading={place.photo.src === "/photos/angkor.jpg" ? "eager" : "lazy"} alt={place[language].name} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="rounded object-cover object-[center_20%]" />
                </div>
                <h3 className="text-2xl font-semibold"><Link className="underline" href={`/places/${place.en.area.toLowerCase().replaceAll(" ", "-")}?lang=${language}`}>{place[language].name}</Link></h3>
                <p>{place[language].area}</p>
                <p>{place[language].text}</p>
              </article>
            ))}
            {found.length === 0 && <p className="col-span-full">{text.none}</p>}
          </div>
        </section>

        <section id="planning" className="py-16">
          <h2 className="text-3xl font-semibold"><Link className="underline" href={`/plan?lang=${language}`}>{text.soon}</Link></h2>
          <ol className="mt-6 grid list-inside list-decimal gap-4 text-xl md:grid-cols-3">
            {text.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="on-dark bg-(--band) px-5 py-8 text-center text-[#f7f3e8]">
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