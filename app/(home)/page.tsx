"use client";

import HeroComponent from "@/app/ui/home/hero";
import HowItWorksComponent from "@/app/ui/home/how-it-works";
import FAQSection from "@/app/ui/home/faq-section";
import LatestArticles from "@/app/ui/home/latest-articles";
import LatestJobPosts from "@/app/ui/home/latest-jobs";
import Brands from "@/app/ui/home/brands";

export default function Page() {
  return (
    <>
      <HeroComponent />
      <HowItWorksComponent />
      <FAQSection />
      <LatestJobPosts />
      <Brands />
      <LatestArticles />
    </>
  );
}
