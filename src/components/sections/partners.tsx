'use client';

import React from 'react';
import Image from 'next/image';

const partners = [
  { name: 'Global Energy', hint: 'energy company logo' },
  { name: 'Tech Solutions', hint: 'tech company logo' },
  { name: 'InfraBuild', hint: 'construction company logo' },
  { name: 'PetroMax', hint: 'oil company logo' },
  { name: 'EcoPower', hint: 'renewable energy logo' },
  { name: 'SteelWorks', hint: 'industrial logo' },
  { name: 'QuantumLeap', hint: 'quantum computing logo' },
  { name: 'HydroVenture', hint: 'water company logo' },
];

const PartnersSection: React.FC = () => {
  const extendedPartners = [...partners, ...partners];

  return (
    <section id="partners" className="bg-background">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Valued Partners</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra collaborates with leading technology providers, equipment manufacturers, and financial institutions to deliver integrated solutions and drive innovation in the EPC sector.
          </p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-scroll" style={{ animation: 'scroll 40s linear infinite' }}>
            {extendedPartners.map((partner, index) => (
              <div key={index} className="flex-shrink-0 mx-8 w-40 flex items-center justify-center">
                <Image
                  src="https://placehold.co/160x80.png"
                  alt={`${partner.name} logo`}
                  width={160}
                  height={80}
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                  data-ai-hint={partner.hint}
                />
              </div>
            ))}
          </div>
          <style jsx>{`
            @keyframes scroll {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
