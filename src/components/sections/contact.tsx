import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="bg-background bg-dot-primary/10">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
            <div className="space-y-4">
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Get in Touch</h2>
                <p className="text-lg text-primary max-w-2xl">
                    Let's build the future together. Tripatra is ready to listen to your needs and explore how our expertise can bring your projects to life.
                </p>
                <p className="text-muted-foreground">
                    Have a project in mind or want to learn more about our services? We'd love to hear from you.
                </p>
            </div>
          <Card className="shadow-2xl bg-card/90 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-300">
            <CardContent className="pt-6">
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your Name" className="bg-background/80 focus:bg-background transition-colors duration-300"/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" className="bg-background/80 focus:bg-background transition-colors duration-300" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Project Inquiry" className="bg-background/80 focus:bg-background transition-colors duration-300" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Tell us about your project..." className="bg-background/80 focus:bg-background transition-colors duration-300" />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 transform hover:scale-105 transition-transform shadow-lg hover:shadow-primary/50 shadow-primary/30">Send Message</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-4 text-muted-foreground">
            <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>Indy Bintaro Office Park, Jl. Boulevard Bintaro Jaya, Bintaro, South Tangerang, Indonesia</span>
            </div>
            <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary" />
                <span>General Inquiries: contact@tripatra.com</span>
            </div>
            <div className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-primary" />
                <span>Sales: +62 21 1234 5678</span>
            </div>
             <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary" />
                <span>Media: media.relations@tripatra.com</span>
            </div>
          </div>
        </div>
        <div className="relative h-[500px] w-full hidden lg:block group perspective-1000">
            <Image
                src="https://placehold.co/600x800.png"
                alt="3D model of Tripatra office building"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-2xl transition-transform duration-500 group-hover:rotate-y-3 group-hover:scale-110"
                data-ai-hint="modern office building"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-lg group-hover:from-black/60 transition-colors duration-300"></div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
