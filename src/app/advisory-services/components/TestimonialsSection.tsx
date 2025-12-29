import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  name: string;
  position: string;
  company: string;
  image: string;
  alt: string;
  quote: string;
  rating: number;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    position: 'CEO & Founder',
    company: 'TechVision Solutions',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a891c21d-1763296710025.png",
    alt: 'Professional Indian businessman in navy blue suit with confident smile',
    quote: 'The IPO Tracker Pro advisory team made our listing journey seamless. Their expertise in regulatory compliance and investor relations was invaluable. We successfully raised ₹450 crores and listed at a 35% premium.',
    rating: 5
  },
  {
    name: 'Priya Sharma',
    position: 'CFO',
    company: 'GreenEnergy Innovations',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_150f92757-1763295812976.png",
    alt: 'Professional Indian businesswoman in formal attire with warm smile',
    quote: 'Outstanding support throughout our IPO process. The team\'s attention to detail and strategic guidance helped us achieve optimal valuation. Their post-listing support has been equally impressive.',
    rating: 5
  },
  {
    name: 'Amit Patel',
    position: 'Managing Director',
    company: 'HealthCare Plus',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12ea075c2-1763300507102.png",
    alt: 'Professional Indian executive in grey suit with confident expression',
    quote: 'From documentation to listing day, every aspect was handled professionally. The roadshow coordination and investor engagement strategies exceeded our expectations. Highly recommend their services.',
    rating: 5
  }];


  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-success/10 rounded-full mb-4">
            <Icon name="StarIcon" size={20} className="text-success" variant="solid" />
            <span className="text-sm font-mono text-success font-medium">Client Success Stories</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Real experiences from companies we've helped achieve their IPO goals
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) =>
          <div
            key={index}
            className="bg-card rounded-xl p-6 shadow-minimal hover:shadow-premium transition-all duration-300 border border-border">

              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) =>
              <Icon key={i} name="StarIcon" size={18} className="text-warning" variant="solid" />
              )}
              </div>
              
              <p className="text-sm text-text-secondary leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center space-x-3 pt-4 border-t border-border">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <AppImage
                  src={testimonial.image}
                  alt={testimonial.alt}
                  className="w-full h-full object-cover" />

                </div>
                
                <div>
                  <div className="text-sm font-heading font-semibold text-text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {testimonial.position}
                  </div>
                  <div className="text-xs text-primary font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;