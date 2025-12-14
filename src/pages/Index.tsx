import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import SplashScreen from '@/components/SplashScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Impact from '@/components/Impact';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import Products from '@/components/Products';
import Workshops from '@/components/Workshops';
import Testimonials from '@/components/Testimonials';
import CTAStrip from '@/components/CTAStrip';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

/*
 * ============================================
 * BACKEND API ENDPOINTS (Frontend-only placeholders)
 * ============================================
 * 
 * Partner Signup:
 * POST /api/partners
 * Body: { name, email, phone, businessType, address }
 * 
 * Contact Form Submission:
 * POST /api/contact
 * Body: { name, email, phone, subject, message }
 * 
 * Get Products:
 * GET /api/products
 * Response: [{ id, name, category, price, image, description }]
 * 
 * Cart Actions:
 * POST /api/cart/add
 * Body: { productId, quantity }
 * 
 * GET /api/cart
 * Response: { items: [], total }
 * 
 * DELETE /api/cart/:itemId
 * 
 * ============================================
 */

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <Helmet>
        <title>GreenCycle: Smart Waste Collection, Upcycling & Eco-Product Marketplace Platform</title>
        <meta name="description" content="GreenCycle transforms waste into valuable eco-friendly products. We partner with hotels, restaurants, and schools to collect waste and create sustainable planters, pavers, compost, and more. LG-10 CSE 3A, Aurora University." />
        <meta name="keywords" content="waste management, recycling, eco-friendly products, sustainability, compost, planters, Aurora University" />
        <meta property="og:title" content="GreenCycle: Smart Waste Collection, Upcycling & Eco-Product Marketplace Platform" />
        <meta property="og:description" content="Sustainable waste-to-value initiative creating eco-friendly products from collected waste." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://greencycle.in" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "GreenCycle",
            "description": "Waste-to-Value Initiative - We collect plastic, food, paper and mixed waste from hotels, restaurants, schools and colleges, then segregate and transform it into high-quality eco-friendly products.",
            "url": "https://greencycle.in",
            "sameAs": []
          })}
        </script>
      </Helmet>

      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <div className={showSplash ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Impact />
          <Services />
          <HowItWorks />
          <Products />
          <Workshops />
          <Testimonials />
          <CTAStrip />
          <Contact />
        </main>
        <Footer />
        <FloatingCTA />
      </div>
    </>
  );
};

export default Index;
