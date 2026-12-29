import HomePage from "../components/home-page";

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <HomePage initialLanguage={lang === "km" ? "km" : "en"} />;
}