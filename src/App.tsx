import { MotionConfig } from 'framer-motion';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import HomePage from '@/pages/HomePage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-navy-950">
        <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_18%_5%,rgba(217,154,80,0.09),transparent_34%),radial-gradient(ellipse_at_82%_20%,rgba(120,69,47,0.045),transparent_32%)]" aria-hidden="true" />
        <div className="relative z-10">
          <Navbar />
          <HomePage />
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
