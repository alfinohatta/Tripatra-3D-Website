'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    { title: 'Senior Process Engineer', location: 'Jakarta, Indonesia' },
    { title: 'Project Manager - Renewables', location: 'Remote' },
    { title: 'Construction Superintendent', location: 'Field - National' },
    { title: 'Lead Structural Designer', location: 'Jakarta, Indonesia' },
    { title: 'HSE Coordinator', location: 'Field - National' },
];

const CareersSection: React.FC = () => {
  return (
    <section id="careers" className="bg-secondary bg-dot-primary/10">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
            <div className="space-y-4">
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Build Your Future with Us</h2>
                <p className="text-lg text-primary max-w-2xl">
                    Tripatra is not just about projects; it's about people. We are dedicated to fostering a culture of growth, innovation, and collaboration, making it an ideal place to build a rewarding career.
                </p>
                <p className="text-muted-foreground">
                    Join a team of innovators and leaders dedicated to engineering a better world. At Tripatra, we invest in our people, fostering a culture of growth, collaboration, and excellence.
                </p>
            </div>
            <div className="space-y-4">
                <h3 className="font-headline text-2xl font-bold">Current Openings</h3>
                <div className="space-y-4">
                    {jobOpenings.map(job => (
                         <Card key={job.title} className="flex items-center justify-between p-4 transform hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-primary/30 bg-card/90 backdrop-blur-sm border-primary/20 border-2 hover:border-primary/50">
                            <div>
                                <p className="font-semibold">{job.title}</p>
                                <p className="text-sm text-muted-foreground">{job.location}</p>
                            </div>
                            <Button variant="ghost" size="icon" className="group">
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>

        </div>
        <div className="relative h-[500px] w-full hidden lg:block group perspective-1000">
            <Image 
                src="https://placehold.co/600x800.png"
                alt="Diverse team of engineers"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-2xl transition-transform duration-500 group-hover:rotate-y-3 group-hover:scale-110"
                data-ai-hint="diverse professionals team"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-lg group-hover:from-black/60 transition-colors duration-300"></div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;