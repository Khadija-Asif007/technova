"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <section className="p-10 text-center">
      <h2 className="text-4xl font-bold text-blue-700 mb-6">
        Welcome to TechNova
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Empowering businesses with cutting-edge software solutions and IT services.
      </p>
      <div className="mt-8 flex justify-center">
        <Image
          src="/home.jpg"
          alt="Tech"
          width={800}
          height={400}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
};

export default Home;
