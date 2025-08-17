import React from 'react';
import Image from 'next/image';
import { Award, Target, Users, Lightbulb, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AboutSection: React.FC = () => {
  const values = [
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Excellence',
      description: 'Delivering the highest quality services to meet and exceed client expectations.',
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: 'Integrity',
      description: 'Upholding the highest ethical standards in all of our business practices.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Teamwork',
      description: 'Fostering collaboration to leverage the collective genius of our people.',
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
      title: 'Innovation',
      description: 'Driving progress by embracing new technologies and creative solutions.',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-primary" />,
        title: 'Safety',
        description: 'Committing to the highest safety standards to protect our people and projects.',
    }
  ];

  return (
    <section id="about" className="bg-secondary bg-dot-primary/10">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">About Tripatra</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra has one of the longest service histories among engineering, procurement & construction (EPC) companies in Indonesia since 1973.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500 group perspective-1000">
             <Image
                src="https://placehold.co/600x400.png"
                alt="Engineering team meeting"
                layout="fill"
                objectFit="cover"
                data-ai-hint="engineering team meeting"
                className="transition-all duration-500 group-hover:blur-sm group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent transition-all duration-500"></div>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline text-2xl font-semibold">Nearly 50 Years of Engineering Innovation</h3>
            <p className="text-muted-foreground">
              Since 1973, Tripatra has been at the forefront of the engineering, procurement, and construction (EPC) industry in Indonesia. Our legacy is built on a foundation of robust engineering capabilities, a highly-skilled workforce, and a commitment to providing comprehensive technical and project management services. We empower clients worldwide to develop groundbreaking projects across diverse sectors, from traditional oil &amp; gas to pioneering renewable energy solutions.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="group text-center transform hover:-translate-y-3 transition-transform duration-300 shadow-2xl hover:shadow-primary/40 bg-card/80 backdrop-blur-md border-2 border-primary/20 hover:border-primary/50">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit group-hover:bg-primary/20 transition-colors duration-300 ring-4 ring-primary/10 group-hover:ring-primary/20">
                    {value.icon}
                </div>
                <CardTitle className="font-headline pt-4">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
