import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    title: 'Technical Consultation',
    model: 'Project-Based',
    features: [
      'Feasibility Studies',
      'Front-End Engineering Design (FEED)',
      'Project Scoping & Planning',
      'Technology Assessment',
    ],
    buttonText: 'Request a Quote',
  },
  {
    title: 'Full EPC Partnership',
    model: 'Turnkey Solutions',
    features: [
      'Engineering & Design',
      'Procurement & Logistics',
      'Construction & Installation',
      'Commissioning & Start-up',
    ],
    buttonText: 'Become a Partner',
    isFeatured: true,
  },
  {
    title: 'Operations & Maintenance',
    model: 'Long-Term Contract',
    features: [
      'Ongoing Plant Management',
      'Preventive Maintenance',
      'Asset Optimization',
      'Technical Support',
    ],
    buttonText: 'Discuss a Contract',
  },
  {
    title: 'Specialized Engineering',
    model: 'On-Demand Expertise',
    features: [
        'Advanced Process Simulation',
        'De-bottlenecking Studies',
        'Sustainability & Energy Audits',
        'Custom Technical Training',
    ],
    buttonText: 'Inquire Now',
  },
];

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="bg-background bg-dot-primary/10">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Engagement Models</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra offers flexible engagement models to meet diverse client needs, from initial consultation to full turnkey project delivery and long-term operational support.
          </p>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.title} className={`group transform hover:-translate-y-3 transition-transform duration-300 bg-card/90 backdrop-blur-md ${tier.isFeatured ? 'border-primary shadow-2xl scale-105 border-2 hover:shadow-primary/50' : 'shadow-xl hover:shadow-2xl border-primary/20 border hover:border-primary/50'}`}>
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">{tier.title}</CardTitle>
                <CardDescription>{tier.model}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={`w-full shadow-lg transition-all duration-300 group-hover:scale-105 ${tier.isFeatured ? 'bg-primary hover:bg-primary/90 shadow-primary/40 hover:shadow-primary/60' : 'hover:shadow-primary/40'}`} variant={tier.isFeatured ? 'default' : 'outline'}>
                  {tier.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
