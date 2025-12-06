"use client";
import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <Navbar />
      {/* HERO SECTION */}
      <section
        className="min-h-screen flex items-center justify-center text-center bg-gradient-to-r from-primary to-secondary text-white"
      >
        <div>
          <h1 className="font-bold">Design Your Perfect Phone Case</h1>
          <p>Stand out with our custom-made, premium-quality phone cases!</p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="p-8 bg-gray">
        <h2 className="text-center text-primary">Why Choose Us</h2>
        <div className="grid grid-cols-3 mt-8">
          <div>
            <h3>High-Quality Materials</h3>
            <p>Durable and stylish cases that protect your phone.</p>
          </div>
          <div>
            <h3>Customizable Designs</h3>
            <p>Create a unique phone case with your personal touch.</p>
          </div>
          <div>
            <h3>Fast Shipping</h3>
            <p>Get your custom case delivered quickly and securely.</p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="p-8 bg-light-gray">
        <h2 className="text-center text-secondary">About Us</h2>
        <p>
          At Custom Phone Cases, we specialize in providing high-quality custom
          designs for your devices. Our mission is to help you showcase your
          personality through premium cases.
        </p>
      </section>

      {/* TESTIMONIALS */}
      <section className="p-8 bg-white">
        <h2 className="text-center">What Our Customers Say</h2>
        <div className="grid grid-cols-2 mt-8">
          <blockquote>"I love my new case!" - Jane D.</blockquote>
          <blockquote>"The quality is amazing!" - John S.</blockquote>
        </div>
      </section>

      {/* FAQ */}
      <section className="p-8 bg-gray">
        <h2 className="text-center">Frequently Asked Questions</h2>
        <details>
          <summary>How long does shipping take?</summary>
          <p>Shipping typically takes 5-7 business days.</p>
        </details>
        <details>
          <summary>Can I return my case?</summary>
          <p>Yes, we offer returns within 30 days of purchase.</p>
        </details>
      </section>

      {/* CONTACT */}
      <section
        className="p-8 text-center bg-gradient-to-r from-secondary to-primary text-white"
      >
        <h2>Get in Touch</h2>
        <form className="mt-8">
          <input
            type="email"
            placeholder="Your email"
            className="block mx-auto mb-4 p-2 rounded"
          />
          <textarea
            placeholder="Your message"
            className="block mx-auto mb-4 p-2 rounded"
          ></textarea>
          <button className="p-2 bg-black text-white rounded">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}