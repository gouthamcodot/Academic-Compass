import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Newsletter from "@/components/Newsletter";
import AboutUs from "@/components/AboutUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-white overflow-hidden">
            <Navbar />
            <Hero />
            <Services />
            <WhyUs />
            <Newsletter />
            <AboutUs />
            <Contact />
            <Footer />
        </main>
    );
}
