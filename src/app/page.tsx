import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { Experience } from "@/components/Experience";
import { About } from "@/components/About";
import { TechnicalToolkit } from "@/components/TechnicalToolkit";
import { Recognition } from "@/components/Recognition";
import { Contact } from "@/components/Contact";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.person.name,
    jobTitle: "Software Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: portfolioData.about.education.institution,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <div className="md:pl-[76px]">
        <main id="main-content">
          <Hero />
          <SelectedWork />
          <Experience />
          <About />
          <TechnicalToolkit />
          <Recognition />
        </main>
        <Contact />
      </div>
    </>
  );
}
