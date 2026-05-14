/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingLayout from "./components/layout/LandingLayout";
import LandingPage from "./pages/LandingPage";
import FeaturesPage from "./pages/FeaturesPage";
import PricingPage from "./pages/PricingPage";
import TechStackPage from "./pages/TechStackPage";
import FaqPage from "./pages/FaqPage";

import DashboardWrapper from "./components/dashboard/DashboardWrapper";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import EmployeeManagement from "./pages/dashboard/EmployeeManagement";
import PayrollCalculator from "./pages/dashboard/PayrollCalculator";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/tech" element={<TechStackPage />} />
          <Route path="/faq" element={<FaqPage />} />
        </Route>
        
        <Route path="/dashboard" element={<DashboardWrapper />}>
          <Route index element={<DashboardOverview />} />
          <Route path="employees" element={<EmployeeManagement />} />
          <Route path="payroll" element={<PayrollCalculator />} />
        </Route>
      </Routes>
    </Router>
  );
}

