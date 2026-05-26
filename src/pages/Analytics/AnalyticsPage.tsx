import { lazy, Suspense } from "react";

const HeavyChart = lazy(
  () => import("../../components/charts/HeavyChart")
);

function AnalyticsPage() {
  return (
    <div>
      <h1>Analytics Page</h1>

      <Suspense fallback={<p>Loading Chart...</p>}>
        <HeavyChart />
      </Suspense>
    </div>
  );
}

export default AnalyticsPage;