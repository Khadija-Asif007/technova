"use client";
import React from "react";
import Image from "next/image";

const Services = () => {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Service 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/sv.jpg"
            alt="Software Development"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">Custom Software Development</h3>
          <p className="text-gray-600 mt-2">
            Tailored applications designed to meet your business needs.
          </p>
        </div>

        {/* Service 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/sd.jpg"
            alt="Cloud Solutions"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">Cloud Solutions</h3>
          <p className="text-gray-600 mt-2">
            Scalable cloud integration and migration services.
          </p>
        </div>

        {/* Service 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/ic.jpg"
            alt="IT Consulting"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">IT Consulting</h3>
          <p className="text-gray-600 mt-2">
            Expert guidance to optimize your digital transformation journey.
          </p>
        </div>

        {/* Service 4 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/sb.jpg"
            alt="Cybersecurity"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">Cybersecurity</h3>
          <p className="text-gray-600 mt-2">
            Protecting your business with state-of-the-art security measures.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
