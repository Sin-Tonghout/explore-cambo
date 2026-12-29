"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { demoPlaces, homeText } from "./home-content";

// Khmer is written as \u codes so PowerShell cannot garble it
const words = {
  en: { cost: "Cost for this day (USD)", total: "Trip total (USD)", title: "My trip", back: "Home", day: "Day", add: "Add a place", addDay: "Add day", remove: "Remove", removeDay: "Remove day", note: "Saved in this browser only." },
  km: { cost: "\u1790\u17D2\u179B\u17C3\u1785\u17C6\u178E\u17B6\u1799\u1790\u17D2\u1784\u17C3\u1793\u17C1\u17C7 (USD)", total: "\u179F\u179A\u17BB\u1794\u1780\u17B6\u179A\u1792\u17D2\u179C\u17BE\u178A\u17C6\u178E\u17BE\u179A (USD)", title: "\u178A\u17C6\u178E\u17BE\u179A\u179A\u1794\u179F\u17CB\u1781\u17D2\u1789\u17BB\u17C6", back: "\u1791\u17C6\u1796\u17D0\u179A\u178A\u17BE\u1798", day: "\u1790\u17D2\u1784\u17C3\u1791\u17B8", add: "\u1794\u1793\u17D2\u1790\u17C2\u1798\u1780\u1793\u17D2\u179B\u17C2\u1784", addDay: "\u1794\u1793\u17D2\u1790\u17C2\u1798\u1790\u17D2\u1784\u17C3", remove: "\u179B\u17BB\u1794", removeDay: "\u179B\u17BB\u1794\u1790\u17D2\u1784\u17C3", note: "\u179A\u1780\u17D2\u179F\u17B6\u1791\u17BB\u1780\u178F\u17C2\u1780\u17D2\u1793\u17BB\u1784\u1780\u1798\u17D2\u1798\u179C\u17B7\u1792\u17B8\u179A\u17BB\u1780\u179A\u1780\u1793\u17C1\u17C7\u1794\u17C9\u17BB\u178E\u17D2\u178E\u17C4\u17C7\u17D4" },
};

const storageKey = "explore-cambo-trip";
const budgetKey = "explore-cambo-budget";
const places = demoPlaces.map((place) => ({ ...place, id: place.en.area.toLowerCase().replaceAll(" ", "-") }));

export default function TripPlanner({ language }: { language: "en" | "km" }) {
  const [days, setDays] = useState<string[][]>([[]]);
  const [costs, setCosts] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const text = words[language];

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (Array.isArray(saved) && saved.every(Array.isArray)) setDays(saved);
    } catch {
      // Unreadable saved data: start with an empty trip
    }
    try {
      const savedCosts = JSON.parse(localStorage.getItem(budgetKey) ?? "null");
      if (Array.isArray(savedCosts)) setCosts(savedCosts.map((cost) => (typeof cost === "string" ? cost : "")));
    } catch {
      // Unreadable saved costs: start with none
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(days));
      localStorage.setItem(budgetKey, JSON.stringify(costs));
    } catch {
      // Storage is blocked: the trip still works until the page closes
    }
  }, [days, costs, loaded]);

  const changeDay = (index: number, ids: string[]) => setDays(days.map((day, i) => (i === index ? ids : day)));

  const total = days.reduce((sum, _, index) => sum + (Number(costs[index]) || 0), 0);
  const changeCost = (index: number, value: string) => {
    // Digits only, with up to two decimals
    if (/^\d*\.?\d{0,2}$/.test(value)) setCosts(days.map((_, i) => (i === index ? value : (costs[i] ?? ""))));
  };
  const removeDay = (index: number) => {
    setDays(days.filter((_, i) => i !== index));
    setCosts(days.map((_, i) => costs[i] ?? "").filter((_, i) => i !== index));
  };

  return (
    <main lang={language} className="mx-auto max-w-3xl px-5 py-8">
      <Link className="inline-block py-2 underline" href={`/?lang=${language}`}>{text.back}</Link>
      <Link className="float-right py-2 underline" href={"/plan?lang=" + (language === "en" ? "km" : "en")}>{homeText[language].switchTo}</Link>
      <h1 className="mt-6 text-4xl font-semibold">{text.title}</h1>
      <p className="mt-2">{text.note}</p>

      {loaded && days.map((day, index) => (
        <section key={index} className="mt-8 border-t-4 border-(--stone) pt-4">
          <h2 className="text-2xl font-semibold">{text.day} {index + 1}</h2>
          <ul>
            {day.map((id) => (
              <li key={id} className="mt-3 flex items-center justify-between gap-4">
                <span>{places.find((place) => place.id === id)?.[language].name}</span>
                <button className="rounded border px-3 py-2" onClick={() => changeDay(index, day.filter((item) => item !== id))}>{text.remove}</button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <select aria-label={`${text.add}: ${text.day} ${index + 1}`} value="" onChange={(event) => changeDay(index, [...day, event.target.value])} className="rounded border bg-(--bg) px-3 py-2">
              <option value="" disabled>{text.add}</option>
              {places.filter((place) => !day.includes(place.id)).map((place) => (
                <option key={place.id} value={place.id}>{place[language].name}</option>
              ))}
            </select>
            {days.length > 1 && (
              <button className="rounded border px-3 py-2" onClick={() => removeDay(index)}>{text.removeDay}</button>
            )}
          </div>
        <label className="mt-4 block">
            {text.cost}
            <input inputMode="decimal" value={costs[index] ?? ""} onChange={(event) => changeCost(index, event.target.value)} className="mt-1 block w-40 rounded border bg-(--bg) px-3 py-2" />
          </label>
        </section>
      ))}

      <p className="mt-8 text-2xl font-semibold" aria-live="polite">{text.total}: {total.toFixed(2)}</p>

      <button className="mt-8 rounded border border-(--stone) bg-(--band) px-5 py-3 text-[#f7f3e8]" onClick={() => setDays([...days, []])}>{text.addDay}</button>
    </main>
  );
}