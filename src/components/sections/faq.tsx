import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is Tripatra\'s core business?',
    answer: 'Tripatra is a leading Engineering, Procurement, and Construction (EPC) company. We provide a full range of technical and project management services for large-scale projects across various sectors including Oil & Gas, Petrochemical, and Renewable Energy.',
  },
  {
    question: 'Which industries does Tripatra serve?',
    answer: 'We serve a wide range of industries, including upstream and downstream Oil & Gas, petrochemicals, industrial facilities, and renewable energy sectors such as solar, wind, and geothermal.',
  },
  {
    question: 'How does Tripatra ensure project quality and safety?',
    answer: 'Quality and safety are our top priorities. We adhere to stringent international standards and implement a comprehensive Health, Safety, and Environment (HSE) management system on all our projects to ensure the well-being of our employees, clients, and the community.',
  },
  {
    question: 'Can Tripatra handle projects outside of Indonesia?',
    answer: 'Yes. While we have a long and proud history in Indonesia, we have the capabilities and experience to assist clients worldwide in developing new projects, providing our expertise on a global scale.',
  },
  {
    question: 'What makes Tripatra different from other EPC companies?',
    answer: 'Our nearly 50-year history in Indonesia provides us with unparalleled local knowledge and experience, combined with a commitment to world-class, international standards. We offer integrated, end-to-end solutions, from initial concept to long-term operations and maintenance, driven by innovation and a steadfast commitment to safety and quality.',
  },
];

const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="bg-background bg-dot-primary/10">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="text-lg text-primary max-w-2xl mx-auto">
            Tripatra is committed to transparency and providing clear, accessible information to our clients and partners. We aim to address all inquiries with expertise and clarity.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-secondary/50 border-primary/20 border-2 rounded-lg shadow-xl hover:shadow-primary/30 transition-all duration-300 px-6 backdrop-blur-sm hover:border-primary/50 hover:bg-secondary/80">
                <AccordionTrigger className="font-headline text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
