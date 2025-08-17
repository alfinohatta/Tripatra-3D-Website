import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "Tripatra's professionalism and technical expertise were instrumental in the success of our refinery project. They delivered on time and exceeded our expectations.",
    name: 'John Doe',
    company: 'CEO, Global Oil Corp',
    avatar: 'JD',
  },
  {
    quote: "The renewable energy team at Tripatra is second to none. Their innovative solutions for our solar farm have set a new standard in the industry.",
    name: 'Jane Smith',
    company: 'Director, Green Energy Solutions',
    avatar: 'JS',
  },
  {
    quote: "From start to finish, the communication and project management were flawless. We always felt like a priority. Highly recommend Tripatra for any large-scale industrial project.",
    name: 'Samuel Lee',
    company: 'COO, Petrochem Inc.',
    avatar: 'SL',
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="bg-secondary bg-dot-primary/10">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Client satisfaction is a cornerstone of Tripatra's philosophy. We pride ourselves on building lasting partnerships based on trust, transparency, and delivering exceptional results.
          </p>
        </div>
        <Carousel
          opts={{ align: 'start', loop: true }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full shadow-xl hover:shadow-primary/30 transition-shadow duration-300 border-2 border-primary/20 bg-card/80 backdrop-blur-md hover:border-primary/50">
                    <CardContent className="flex flex-col items-center text-center justify-center p-6 space-y-4 h-full">
                        <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                        <div className="flex items-center gap-4 pt-4">
                           <Avatar className="ring-2 ring-primary ring-offset-2 ring-offset-background h-12 w-12 hover:ring-4 transition-all duration-300">
                                <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                            </div>
                        </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="transform hover:scale-110 transition-transform bg-background/50 hover:bg-background/90 shadow-xl"/>
          <CarouselNext className="transform hover:scale-110 transition-transform bg-background/50 hover:bg-background/90 shadow-xl"/>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
