"use client";
import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <section className="p-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-3xl font-bold text-blue-700 mb-4">About Us</h2>
        <p className="text-gray-700 leading-relaxed">
          TechNova is a forward-thinking IT solutions provider specializing in
          software development, cloud integration, and business automation.
          Our mission is to deliver innovative and scalable solutions that help
          clients achieve sustainable growth.
        </p>
      </div>
      <div className="flex justify-center">
        <Image
          src="/about.jpg"
          alt="Our Team"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default About;
