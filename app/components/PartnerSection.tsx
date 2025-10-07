'use client';
import Image from 'next/image';

const partnerLogos = [
  '1pavllrXC4IyUnpQEq5igGwD0.avif',
  'AFbLsMQ3vjGnivTnS620kTuL36s.avif',
  'DaWqwGm5DetfvWhM4EBqaZNsI.avif',
  'G3LHNImkWvm7dbq9xig3OGhwhs.avif',
  'H1AR4YL1QXXqcV88ScavdQvotTM.avif',
  'KsSOyfs50lPfwy8AcGcbFTqO3k.avif',
  'nAVSPrNnBDHRckwdF4BTmGdAyw.avif',
  'od2PzWLAjVtGVMZqG77izHUuUqk.avif',
  'Z4aMhHwmn5uRzeUSNNuRzHkvoNw.avif'
];

export default function PartnerSection() {
  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="py-32 bg-white/10 backdrop-blur-sm overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
          Đối tác của chúng tôi
        </h2>
        
        {/* Partner logos scrolling container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-left space-x-12 items-center">
            {duplicatedLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex-shrink-0 bg-white/90 rounded-lg p-4 shadow-2xl shadow-[0_4px_24px_0_rgba(0,0,0,0.18),0_-4px_24px_0_rgba(0,0,0,0.12)] hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.25),0_-8px_32px_0_rgba(0,0,0,0.18)] transition-shadow duration-300"
              >
                <Image
                  src={`/partner/${logo}`}
                  alt={`Partner logo ${index + 1}`}
                  width={120}
                  height={60}
                  className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
