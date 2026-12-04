import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProofStrip from './components/ProofStrip.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import ForBrands from './components/ForBrands.jsx';
import FinderExperience from './components/FinderExperience.jsx';
import Formats from './components/Formats.jsx';
import Comparison from './components/Comparison.jsx';
import HowYouBuy from './components/HowYouBuy.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  return (
    <div className="page">
      <Header />
      <Hero />
      <ProofStrip />
      <HowItWorks />
      <ForBrands />
      <FinderExperience />
      <Formats />
      <Comparison />
      <HowYouBuy />
      <Faq />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
