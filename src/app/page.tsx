'use client'

import { useState, useEffect } from 'react'
import Preloader from '@/components/Preloader'
import HeroSection from '@/components/HeroSection'
import LifestyleMarquee from '@/components/LifestyleMarquee'
import OffersSection from '@/components/OffersSection'
import PropertyListingsSection from '@/components/PropertyListingsSection'
import WhyChooseSection from '@/components/WhyChooseSection'
import LocationAmenitiesSection from '@/components/LocationAmenitiesSection'
import AppExperienceSection from '@/components/AppExperienceSection'
import PricingSection from '@/components/PricingSection'
import GoogleReviews from '@/components/GoogleReviews'
import { LEAD_BY_PAGE, GOOGLE_RATING } from '@/lib/reviews'
import FAQSection from '@/components/FAQSection'
import FinalCTASection from '@/components/FinalCTASection'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [scrollY, setScrollY] = useState(0)

  const handlePreloaderComplete = () => {
    setIsLoading(false)
  }

  // Smooth scroll tracking for additional effects
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)

    if (!isLoading) {
      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [isLoading])

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      <div
        className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000 ease-out'}
        style={{
          filter: `blur(${isLoading ? '5px' : '0px'})`,
          transform: `translateY(${isLoading ? '20px' : '0px'})`,
          transition: 'all 1s ease-out'
        }}
      >
        <HeroSection />
        <OffersSection />
        <LifestyleMarquee />
        <PropertyListingsSection />
        <WhyChooseSection />
        <LocationAmenitiesSection />
        <AppExperienceSection />
        {/* <PricingSection /> */}
        <GoogleReviews
          lead={LEAD_BY_PAGE.hub}
          heading={<>{GOOGLE_RATING.value} Stars from<span className="text-accent"> {GOOGLE_RATING.count} Google Reviews</span></>}
          intro="Not testimonials we wrote — real reviews published on Google by people who live in our buildings, under their own names. Every one is clickable, so you can verify it yourself."
        />
        <FAQSection />
        {/* Owner cross-link: crawlable contextual link to the property management page */}
        <section className="bg-white pb-16 md:pb-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="rounded-2xl border border-gray-200 bg-[#FBFAF7] p-8 md:p-10 text-center">
              <p className="text-lg md:text-xl font-medium text-gray-900">Own a flat in Pune?</p>
              <p className="mt-2 text-[15px] md:text-base text-gray-600 leading-relaxed">
                We look after homes for owners too: the right tenant, rent on time and upkeep handled, even if
                you live abroad. See our{' '}
                <a
                  href="/property-management-pune"
                  className="text-gray-900 underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  property management in Pune
                </a>
                .
              </p>
            </div>
          </div>
        </section>
        <FinalCTASection />
      </div>

      {/* Scroll Progress Indicator */}
      {/* <div className="fixed top-0 left-0 w-full h-1 bg-black/10 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-accent to-orange-400 transition-all duration-300 ease-out"
          style={{
            width: `${Math.min(100, (scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%`
          }}
        />
      </div> */}
    </main>
  )
}