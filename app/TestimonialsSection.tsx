import React from "react";

const testimonials = [
  {
    avatar: "/review1.png",
    imageBg: "bg-[#d6d3f8]",
    reviewBg: "bg-[#f8d3d3]",
    text: "No stress, no targets — I just enjoy content, like what I love, and earn. Viberr changed how I use social apps.",
    name: "Ravi K.",
    stars: 5,
  },
  {
    avatar: "/review2.png",
    imageBg: "bg-[#d6d3f8]",
    reviewBg: "bg-[#ffffff]",
    text: "Finally, a platform where small brands can grow without wasting money. Viberr gives transparent and organic reach.",
    name: "Ayesha N.",
    stars: 5,
  },
  {
    avatar: "/review3.png",
    imageBg: "bg-[#f8d3e6]",
    reviewBg: "bg-[#ffffff]",
    text: "Viberr gives me what other platforms never did — visibility, support, and real earnings.",
    name: "Rahul D.",
    stars: 5,
  },
  {
    avatar: "/review2.png",
    imageBg: "bg-[#d3e6f8]",
    reviewBg: "bg-[#ffffff]",
    text: "The idea of earning for real content? Viberr is the only app that makes it real for creators like me!",
    name: "Natasha S.",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-2">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">★</span>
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
            <div
              className="text-xs text-gray-800 mb-2 font-medium"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 400,
                fontSize: "14.05px",
                lineHeight: "20.7px",
                letterSpacing: "0%",
              }}
            >
              {testimonial.text}
            </div>
            <div
              className="text-xs text-gray-700 text-right"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
              }}
            >
              {testimonial.name}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={`rounded-t-2xl ${testimonial.reviewBg} h-28 flex flex-col justify-center px-4 py-2 shadow-md`}> 
            <Stars count={testimonial.stars} />
            <div
              className="text-xs text-gray-800 mb-2"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 400,
                fontSize: "14.05px",
                lineHeight: "20.7px",
                letterSpacing: "0%",
              }}
            >
              {testimonial.text}
            </div>
            <div
              className="text-xs text-gray-700 text-right"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
              }}
            >
              {testimonial.name}
            </div>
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
    <section className="py-8 px-2 flex flex-col items-center max-w-6xl mx-auto">
      <div className="mb-3">
        <span className="px-4 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-semibold">Reviews</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-black text-center mb-2">Real Stories from Real Viberr Users</h2>
      <p className="text-gray-600 text-center max-w-2xl mb-8 text-sm md:text-base">
        Whether you&apos;re watching, promoting, or creating — Viberr gives you the tools to grow, earn, and connect. Here&apos;s what our users have to say.
      </p>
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