import React from "react";

const testimonials = [
  {
    name: "Sarah Chen",
    text: "Finally, a platform where small brands can grow without wasting money. Viberr gives transparent and organic reach.",
    avatar: "/review1.png",
    stars: 5,
    imageBg: "bg-[#f8e3e3]",
    reviewBg: "bg-white",
  },
  {
    name: "Mike Rodriguez",
    text: "As a creator, I&apos;ve never felt more supported. The community is real, and the rewards are even better.",
    avatar: "/review2.png",
    stars: 5,
    imageBg: "bg-[#e3f1fa]",
    reviewBg: "bg-white",
  },
  {
    name: "Emma Thompson",
    text: "I love earning while watching content I actually enjoy. No more mindless scrolling - every view counts.",
    avatar: "/review3.png",
    stars: 5,
    imageBg: "bg-[#fff3d9]",
    reviewBg: "bg-white",
  },
  {
    name: "David Kim",
    text: "The transparency is incredible. I can see exactly where my promotion budget goes and the real results.",
    avatar: "/review4.png",
    stars: 5,
    imageBg: "bg-[#f8e3e3]",
    reviewBg: "bg-white",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-1">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-yellow-400 text-xs">★</span>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const isImageTop = index % 2 === 0;
  return (
    <div className="flex flex-col w-64 min-w-[16rem] max-w-xs mx-2">
      {isImageTop ? (
        <>
          <div className={`flex items-end justify-center rounded-t-2xl ${testimonial.imageBg} h-56 p-0`} style={{ position: 'relative' }}>
            <img 
              src={testimonial.avatar} 
              alt={testimonial.name} 
              className="w-36 h-36 rounded-2xl object-cover mb-0" 
              style={{ position: 'absolute', bottom: 0 }}
            />
          </div>
          <div className="h-3" />
          <div className={`rounded-b-2xl ${testimonial.reviewBg} h-28 flex flex-col justify-center px-4 py-2 shadow-md`}> 
            <Stars count={testimonial.stars} />
            <div className="text-xs text-gray-800 mb-2 font-normal">{testimonial.text}</div>
            <div className="text-xs font-semibold text-gray-700 text-right">{testimonial.name}</div>
          </div>
        </>
      ) : (
        <>
          <div className={`rounded-t-2xl ${testimonial.reviewBg} h-28 flex flex-col justify-center px-4 py-2 shadow-md`}> 
            <Stars count={testimonial.stars} />
            <div className="text-xs text-gray-800 mb-2 font-normal">{testimonial.text}</div>
            <div className="text-xs font-semibold text-gray-700 text-right">{testimonial.name}</div>
          </div>
          <div className="h-3" />
          <div className={`flex items-end justify-center rounded-b-2xl ${testimonial.imageBg} h-56 p-0`} style={{ position: 'relative' }}>
            <img 
              src={testimonial.avatar} 
              alt={testimonial.name} 
              className="w-36 h-36 rounded-2xl object-cover mb-0" 
              style={{ position: 'absolute', bottom: 0 }}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-16 px-4 flex flex-col items-center justify-center max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">What Our Users Say</h2>
        <p className="text-gray-600 max-w-2xl mx-auto font-normal">
          Whether you&apos;re watching, promoting, or creating — Viberr gives you the tools to grow, earn, and connect. Here&apos;s what our users have to say.
        </p>
      </div>
      <div className="w-full overflow-x-hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div
          className="flex gap-4 animate-marquee hover:[animation-play-state:paused] hide-scrollbar"
          style={{
            animation: "marquee 32s linear infinite",
          }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard testimonial={t} index={i} key={i} />
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .w-full::-webkit-scrollbar, .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .w-full, .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
} 