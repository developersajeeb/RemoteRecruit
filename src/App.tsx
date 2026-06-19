import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/sections/Hero';
import FeatureGlobalReach from './components/sections/FeatureGlobalReach';
import FeatureFeeFree from './components/sections/FeatureFeeFree';
import FeatureShowcase from './components/sections/FeatureShowcase';
import HelpCta from './components/sections/HelpCta';
import CommonQuestions from './components/sections/CommonQuestions';
import Pricing from './components/sections/Pricing';
import Footer from './components/layout/Footer';
import ScrollToTopButton from './components/ui/ScrollToTopButton';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

function LandingPage() {
  return (
    <>
      <Hero />
      <main>
        <FeatureGlobalReach />
        <FeatureFeeFree />
        <FeatureShowcase />
        <HelpCta />
        <CommonQuestions />
        <Pricing />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}
