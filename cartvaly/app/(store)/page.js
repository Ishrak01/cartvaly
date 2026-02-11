'use client';

import Header from '@/components/store/Header';
import Hero from '@/components/store/Hero';
import FeaturedProducts from '@/components/store/FeaturedProducts';
import Categories from '@/components/store/Categories';
import PromoSection from '@/components/store/PromoSection';
import Testimonials from '@/components/store/Testimonials';
import Footer from '@/components/store/Footer';

export default function StorePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <PromoSection />
      <Testimonials />
      <Footer />
    </div>
  );
}
