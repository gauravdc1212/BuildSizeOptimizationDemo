import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import PageLoader from "../../components/loders/PageLoader";

const DashboardPage = lazy(() => import("../../pages/Dashboard/DashboardPage"));

const AnalyticsPage = lazy(() => import("../../pages/Analytics/AnalyticsPage"));

const ReportsPage = lazy(() => import("../../pages/Reports/ReportsPage"));

const SettingsPage = lazy(() => import("../../pages/Settings/SettingsPage"));

function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />

          <Route path="/analytics" element={<AnalyticsPage />} />

          <Route path="/reports" element={<ReportsPage />} />

          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRouter;

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import DashboardPage from "../../pages/Dashboard/DashboardPage";
// import AnalyticsPage from "../../pages/Analytics/AnalyticsPage";
// import ReportsPage from "../../pages/Reports/ReportsPage";
// import SettingsPage from "../../pages/Settings/SettingsPage";

// function AppRouter() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<DashboardPage />} />
//         <Route path="/analytics" element={<AnalyticsPage />} />
//         <Route path="/reports" element={<ReportsPage />} />
//         <Route path="/settings" element={<SettingsPage />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default AppRouter;
