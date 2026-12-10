"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { GroupsSection } from "@/components/GroupsSection";
import { FoodSection } from "@/components/FoodSection";
import { SpeechTherapistSection } from "@/components/SpeechTherapistSection";
import { GallerySection } from "@/components/GallerySection";
import { DocumentsSection } from "@/components/DocumentsSection";
import { ContactsSection } from "@/components/ContactsSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <GroupsSection />
          <FoodSection />
          <SpeechTherapistSection />
          <GallerySection />
          <DocumentsSection />
          <ContactsSection />
        </main>
        <Footer />
        <WhatsAppButton />
      </MotionConfig>
    </LanguageProvider>
  );
}
