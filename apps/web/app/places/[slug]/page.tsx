import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demoPlaces, homeText } from "../../../components/home-content";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export default async function PlacePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const language = lang === "km" ? "km" : "en";
  const place = demoPlaces.find((item) => item.en.area.toLowerCase().replaceAll(" ", "-") === slug);
  if (!place) notFound();
  const text = homeText[language];

  return (
    <main lang={language} className="mx-auto max-w-4xl px-5 py-8">
      <nav className="flex justify-between gap-4">
        <Link className="py-2 underline" href={`/?lang=${language}#places`}>{text.places}</Link>
        <Link className="py-2 underline" href={`/places/${slug}?lang=${language === "en" ? "km" : "en"}`}>{text.switchTo}</Link>
      </nav>
      <h1 className="mt-8 text-4xl font-semibold">{place[language].name}</h1>
      <p className="mt-2 text-lg">{place[language].area}</p>
      <div className="relative mt-6 aspect-[3/2]">
        <Image src={place.photo.src} alt={place[language].name} fill loading="eager" sizes="(max-width: 896px) 100vw, 896px" className="rounded object-cover" />
      </div>
      <p className="mt-2 text-sm">
        <a className="underline" href={place.photo.source}>Photo</a> by {place.photo.author},{" "}
        <a className="underline" href={place.photo.licenseUrl}>{place.photo.license}</a>, resized and cropped
      </p>
      <p className="mt-6 text-xl">{place[language].text}</p>
      <p className="mt-6">{text.demo}</p>
    </main>
  );
}