import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, MapPin } from 'lucide-react';

const events = [
  {
    title: 'Global Energy Summit 2024',
    date: 'October 15-17, 2024',
    location: 'Virtual Event',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'conference stage'
  },
  {
    title: 'Future of Renewable Tech Expo',
    date: 'November 5, 2024',
    location: 'Singapore',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'modern expo hall'
  },
  {
    title: 'EPC Project Management Webinar',
    date: 'December 1, 2024',
    location: 'Online',
    imageSrc: 'https://placehold.co/600x400.png',
    aiHint: 'webinar screen'
  },
];

const EventsSection: React.FC = () => {
  return (
    <section id="events" className="bg-secondary bg-dot-primary/10">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Industry Events</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra actively participates in and hosts industry events to share knowledge, showcase innovation, and connect with partners and clients from around the world.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <Card key={index} className="overflow-hidden group transform hover:-translate-y-3 transition-transform duration-300 shadow-2xl hover:shadow-primary/40 border-2 border-primary/20 bg-card/80 backdrop-blur-md hover:border-primary/50">
              <CardHeader className="p-0">
                <div className="relative h-60 w-full perspective-1000">
                  <Image
                    src={event.imageSrc}
                    alt={event.title}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={event.aiHint}
                    className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-y-3"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/60 transition-colors duration-300"></div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-2">
                <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                 <div className="flex items-center text-sm text-muted-foreground gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
              <CardFooter>
                 <Button variant="link" className="p-0 text-primary group/link">Learn More <span className="transition-transform duration-300 group-hover/link:translate-x-1">&rarr;</span></Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center bg-background/80 backdrop-blur-md border-2 border-primary/20 rounded-lg p-8 shadow-2xl hover:shadow-primary/40 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2">
            <h3 className="font-headline text-2xl font-bold mb-2">Stay Ahead of the Curve</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">Be the first to know about our upcoming events, webinars, and industry insights. Subscribe to our newsletter and never miss an opportunity to connect with Tripatra.</p>
            <form className="flex max-w-lg mx-auto gap-4">
                <Input type="email" placeholder="Enter your email" className="bg-background/80 focus:bg-background transition-colors duration-300" />
                <Button type="submit" className="bg-primary hover:bg-primary/90 transform hover:scale-105 transition-transform shadow-lg hover:shadow-primary/50 shadow-primary/30">Subscribe</Button>
            </form>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
