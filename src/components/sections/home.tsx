import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HomeSection: React.FC = () => {
  return (
    <section id="home" className="bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-primary/10 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)] -z-10"></div>
      <div className="container grid md:grid-cols-2 gap-8 items-center min-h-[calc(100vh-4rem)]">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
            Engineering the Future,
            <br />
            <span className="text-primary drop-shadow-[0_4px_10px_rgba(255,107,5,0.4)]">Since 1973.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
            Tripatra is a pioneer in Indonesia's EPC industry, delivering world-class project management and engineering solutions across the globe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transform hover:scale-105 transition-transform duration-300 shadow-xl shadow-primary/40 hover:shadow-primary/60 group">
              Explore Our Services
              <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="transform hover:scale-105 transition-transform duration-300 shadow-xl bg-background/80 backdrop-blur-sm hover:shadow-primary/40">
              Contact Us
            </Button>
          </div>
        </div>
        <div className="relative h-96 md:h-[500px] w-full perspective-1000">
          <Image
            src="https://placehold.co/800x800.png"
            alt="3D Engineer Character"
            layout="fill"
            objectFit="contain"
            className="drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)] hover:drop-shadow-[0_45px_45px_rgba(255,107,5,0.25)] transition-all duration-500 transform hover:scale-105"
            data-ai-hint="3d engineer character"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
