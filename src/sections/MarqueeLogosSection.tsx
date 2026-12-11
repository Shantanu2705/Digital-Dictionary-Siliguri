import Image from "next/image";
import { DynamicTextColor } from "@/components/DynamicTextColor";
import { CLIENT_LOGOS } from "@/data/clients";

export function MarqueeLogosSection() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden mt-12">
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center relative z-10 overflow-hidden">
        <DynamicTextColor as="h2" className="text-sm uppercase tracking-[0.2em] font-bold mb-4 border-b-2 border-luxury-gold inline-block pb-2">
          MORE BRANDS
        </DynamicTextColor>
        <DynamicTextColor as="h3" className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-12 uppercase drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
          Partnering for success.
        </DynamicTextColor>
      </div>
        
      {/* Infinite Horizontal Scroll Container */}
      <div className="relative flex overflow-hidden z-10 before:absolute before:left-0 before:top-0 before:w-32 before:h-full before:bg-gradient-to-r before:from-white/50 before:to-transparent before:z-10 after:absolute after:right-0 after:top-0 after:w-32 after:h-full after:bg-gradient-to-l after:from-white/50 after:to-transparent after:z-10">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] py-8">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, index) => (
            <div 
              key={`${client.id}-${index}`}
              className="flex-none w-[280px] h-[160px] bg-white border border-luxury-gold/30 flex items-center justify-center p-6 mx-4 opacity-100 hover:-translate-y-2 transition-transform shadow-[0_4px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)] duration-300 rounded-[2rem]"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={`/clients/${client.image}`}
                  alt={client.title}
                  fill
                  sizes="280px"
                  className="object-contain mix-blend-multiply"
                  priority={index < 10}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
