import TripPlanner from "../../components/trip-planner";

export default async function PlanPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <TripPlanner language={lang === "km" ? "km" : "en"} />;
}