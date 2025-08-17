import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'Offshore Oil Platform',
    category: 'Oil & Gas',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'offshore oil_rig'
  },
  {
    title: 'Solar Farm Development',
    category: 'Renewable Energy',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'solar panels field'
  },
  {
    title: 'Petrochemical Refinery',
    category: 'Petrochemical',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'petrochemical refinery'
  },
  {
    title: 'Geothermal Power Plant',
    category: 'Renewable Energy',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'geothermal plant'
  },
  {
    title: 'LNG Processing Facility',
    category: 'Oil & Gas',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'LNG facility'
  },
  {
    title: 'Industrial Manufacturing Complex',
    category: 'Industrial',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'industrial complex'
  },
];

const CollectionsSection: React.FC = () => {
  return (
    <section id="collections" className="bg-secondary bg-dot-primary/10">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Project Collections</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra has successfully completed numerous large-scale projects, demonstrating our capability in handling complex engineering challenges and delivering them on time and within budget.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden group transform hover:-translate-y-3 transition-transform duration-300 shadow-2xl hover:shadow-primary/40 border-2 border-primary/20 bg-card/80 backdrop-blur-md hover:border-primary/50">
              <div className="relative h-60 w-full perspective-1000">
                <Image
                  src={project.imageSrc}
                  alt={`3D model of ${project.title}`}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-y-3"
                  data-ai-hint={project.aiHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/60 transition-colors duration-300"></div>
              </div>
              <CardContent className="pt-6 relative z-10">
                <h3 className="font-headline text-xl font-semibold">{project.title}</h3>
              </CardContent>
              <CardFooter>
                 <Badge variant="secondary">{project.category}</Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
