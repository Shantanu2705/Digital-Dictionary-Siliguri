import Image from "next/image";
import { DynamicTextColor } from "@/components/DynamicTextColor";
import { CLIENT_LOGOS } from "@/data/clients";

export function ClientsSection() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden mt-12">
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center relative z-10 overflow-hidden">
        <DynamicTextColor as="h2" className="text-sm uppercase tracking-[0.2em] font-bold mb-4 border-b-2 border-luxury-gold inline-block pb-2">
          OUR CLIENTS
        </DynamicTextColor>
        <DynamicTextColor as="h3" className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-12 uppercase drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
          Trusted by ambitious brands.
        </DynamicTextColor>
      </div>
        
      {/* Static Grid Container */}
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 py-8 justify-items-center">
          {CLIENT_LOGOS.map((client, index) => (
            <div 
              key={client.id}
              className="w-full aspect-[3/2] bg-white border border-luxury-gold/30 flex items-center justify-center p-4 md:p-6 hover:-translate-y-2 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)] duration-300 rounded-2xl md:rounded-[2rem]"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={`/clients/${client.image}`}
                  alt={client.title}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-contain mix-blend-multiply p-2"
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
