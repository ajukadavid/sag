import { Flagship } from "@/components/Flagship";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InquiryForm } from "@/components/InquiryForm";
import { Procurement } from "@/components/Procurement";
import { Sourcing } from "@/components/Sourcing";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <Flagship />
        <Procurement />
        <Sourcing />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
}
