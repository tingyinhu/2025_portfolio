import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  useLocation,
} from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import Sidebar from "./Components/global/Sidebar";
import Footer from "./Components/global/Footer";
import HomePage from "./Pages/HomePage";
const AboutPage = lazy(() => import("./Pages/AboutPage"));
const PortfolioPage = lazy(() => import("./Pages/PortfolioPage"));
const CasscycleProject = lazy(() => import("./Pages/ProjectPages/CasscycleProject"));
const MobinDonutProject = lazy(() => import("./Pages/ProjectPages/MobinDonutProject"));
const EateryProject = lazy(() => import("./Pages/ProjectPages/EateryProject"));
const KaviProject = lazy(() => import("./Pages/ProjectPages/KaviProject"));
const LmsProject = lazy(() => import("./Pages/ProjectPages/LmsProject"));
const TiannliProject = lazy(() => import("./Pages/ProjectPages/TiannliProject"));
const ToliCuliPaliProject = lazy(() => import("./Pages/ProjectPages/ToliCuliPaliProject"));
const ViidaProject = lazy(() => import("./Pages/ProjectPages/ViidaProject"));
const UiuProject = lazy(() => import("./Pages/ProjectPages/UiuProject"));
const PetronewProject = lazy(() => import("./Pages/ProjectPages/PetronewProject"));
const CanadacaProject = lazy(() => import("./Pages/ProjectPages/CanadacaProject"));
const FoodLoopProject = lazy(() => import("./Pages/ProjectPages/FoodLoopProject"));
const NotFoundPage = lazy(() => import("./Pages/NotFoundPage"));
const KindbridgeProject = lazy(() => import("./Pages/ProjectPages/KindbridgeProject"));

const Layout = () => {
  const location = useLocation();

  // Scroll to top while reloading a page
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  return (
    <div className="relative grid grid-cols-4 gap-4 md:grid-cols-12 md:gap-5 min-h-screen">
      {/* Empty column for spacing on the left (1 column) */}
      <div className="hidden md:block md:col-span-1"></div>

      {/* Sidebar: 1 col desktop, hidden on mobile */}
      <div className="md:col-span-1">
        <Sidebar />
      </div>

      {/* Main Content - 4 cols mobile, 9 cols desktop */}
      <div className="col-span-4 md:col-span-9 m-4">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </div>

      {/* Empty column for spacing on the right (1 column) */}
      <div className="hidden md:block md:col-span-1"></div>

      {/* Footer - full width */}
      <div className="col-span-4 md:col-span-12">
        <Footer />
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/Casscycle-Project" element={<CasscycleProject />} />
          <Route path="/Mobin-Donut-Project" element={<MobinDonutProject />} />
          <Route path="/Eatery-Project" element={<EateryProject />} />
          <Route path="/Kavi-Project" element={<KaviProject />} />
          <Route path="/Lms-Project" element={<LmsProject />} />
          <Route path="/Tiannli-Project" element={<TiannliProject />} />
          <Route
            path="/ToliCuliPali-Project"
            element={<ToliCuliPaliProject />}
          />
          <Route path="/Viida-Project" element={<ViidaProject />} />
          <Route path="/Uiu-Project" element={<UiuProject />} />
          <Route path="/Petronew-Project" element={<PetronewProject />} />
          <Route path="/Canadaca-Project" element={<CanadacaProject />} />
          <Route path="/Foodloop-Project" element={<FoodLoopProject />} />
          <Route path="/Kindbridge-Project" element={<KindbridgeProject />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
