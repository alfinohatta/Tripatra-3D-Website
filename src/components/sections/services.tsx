import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, Wind, Droplets, Leaf, Cog } from 'lucide-react';

const services = [
  {
    icon: <Droplets className="h-10 w-10 text-primary" />,
    title: 'Oil & Gas',
    description: 'Comprehensive EPC solutions for upstream, midstream, and downstream sectors.',
  },
  {
    icon: <Factory className="h-10 w-10 text-primary" />,
    title: 'Petrochemical',
    description: 'State-of-the-art facilities for petrochemical production and processing.',
  },
  {
    icon: <Wind className="h-10 w-10 text-primary" />,
    title: 'Renewable Energy',
    description: 'Pioneering sustainable energy projects including solar, wind, and geothermal.',
  },
  {
    icon: <Leaf className="h-10 w-10 text-primary" />,
    title: 'Industrial',
    description: 'Developing robust industrial plants and infrastructure with cutting-edge technology.',
  },
   {
    icon: <Cog className="h-10 w-10 text-primary" />,
    title: 'O&M',
    description: 'Expert operations and maintenance services to ensure project longevity and efficiency.',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="bg-background">
      <div className="absolute inset-0 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,white,transparent_90%)] -z-10"></div>
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Expertise</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra provides a full range of technical and project management services to assist worldwide clients in developing new projects across various sectors: Oil & Gas, upstream, downstream, petrochemical, industrial and renewable energy.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group overflow-hidden text-center hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-3 shadow-xl border-2 border-primary/20 bg-card/80 backdrop-blur-md hover:border-primary/50">
              <CardHeader>
                <div className={`mx-auto h-20 w-20 flex items-center justify-center rounded-full bg-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_30px_10px] group-hover:shadow-primary/30`}>
                  {React.cloneElement(service.icon, { className: 'h-10 w-10 text-primary transition-all duration-300 group-hover:drop-shadow-[0_3px_5px_rgba(255,107,5,0.8)]' })}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
