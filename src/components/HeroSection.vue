<template>
  <section id="hero" class="relative h-screen min-h-[600px] overflow-hidden bg-gradient-to-b from-[#C5D5C5] via-[#DCE4D0] to-tea-cream">
    <!-- SVG Landscape -->
    <svg
      class="absolute inset-0 w-full h-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C5D5C5" />
          <stop offset="60%" stop-color="#E0E8D5" />
          <stop offset="100%" stop-color="#F5F0E8" />
        </linearGradient>
        <!-- Mountains gradients -->
        <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9BB89E" stop-opacity="0.5" />
          <stop offset="100%" stop-color="#7BA07E" stop-opacity="0.7" />
        </linearGradient>
        <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7A9E7D" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#5B8B5E" stop-opacity="0.85" />
        </linearGradient>
        <linearGradient id="m3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5B7B5E" stop-opacity="0.8" />
          <stop offset="100%" stop-color="#3D6A3E" stop-opacity="0.95" />
        </linearGradient>
        <linearGradient id="teaField" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5B7B5E" />
          <stop offset="100%" stop-color="#4A6A4E" />
        </linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F5E6C8" stop-opacity="0.8" />
          <stop offset="100%" stop-color="#D4A76A" stop-opacity="0.3" />
        </linearGradient>
        <!-- Mist filter -->
        <filter id="blur1">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="blur2">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="blur3">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <!-- Sky -->
      <rect width="1440" height="900" fill="url(#sky)" />

      <!-- Sun -->
      <circle cx="1080" cy="180" r="70" fill="url(#sun)" filter="url(#blur3)" />
      <circle cx="1080" cy="180" r="40" fill="#F0E0C0" opacity="0.3" filter="url(#blur1)" />

      <!-- Far mountains -->
      <path
        d="M0,450 Q80,380 160,400 Q240,340 320,370 Q400,300 480,340 Q560,280 640,310 Q720,260 800,290 Q880,240 960,280 Q1040,220 1120,250 Q1200,200 1280,240 Q1360,210 1440,260 L1440,900 L0,900 Z"
        fill="url(#m1)"
        filter="url(#blur1)"
      />

      <!-- Mid mountains -->
      <path
        d="M0,520 Q100,440 200,470 Q300,400 400,440 Q500,370 600,410 Q700,350 800,390 Q900,330 1000,370 Q1100,310 1200,350 Q1300,300 1440,360 L1440,900 L0,900 Z"
        fill="url(#m2)"
        filter="url(#blur2)"
      />

      <!-- Near mountains -->
      <path
        d="M0,600 Q80,540 160,560 Q240,500 340,530 Q440,480 540,510 Q640,460 740,490 Q840,440 940,470 Q1040,420 1140,460 Q1240,420 1340,450 Q1440,410 1440,480 L1440,900 L0,900 Z"
        fill="url(#m3)"
      />

      <!-- Mist layer 1 -->
      <ellipse cx="300" cy="560" rx="350" ry="40" fill="#E8F0E0" opacity="0.15" filter="url(#blur3)" />
      <ellipse cx="1000" cy="520" rx="400" ry="35" fill="#E8F0E0" opacity="0.12" filter="url(#blur3)" />

      <!-- Tea field terraces -->
      <path
        d="M0,760 Q200,740 400,750 Q600,735 800,745 Q1000,730 1200,740 Q1320,735 1440,745 L1440,900 L0,900 Z"
        fill="url(#teaField)"
      />
      <!-- Tea terrace lines -->
      <path
        d="M0,790 Q400,770 800,780 Q1200,770 1440,785"
        fill="none" stroke="#4A6A4E" stroke-width="1" opacity="0.3"
      />
      <path
        d="M0,820 Q400,805 800,812 Q1200,800 1440,818"
        fill="none" stroke="#4A6A4E" stroke-width="1" opacity="0.25"
      />
      <path
        d="M0,850 Q400,838 800,845 Q1200,835 1440,850"
        fill="none" stroke="#4A6A4E" stroke-width="1" opacity="0.2"
      />

      <!-- Mist layer 2 -->
      <ellipse cx="720" cy="700" rx="500" ry="50" fill="#F0F5EA" opacity="0.2" filter="url(#blur3)" />
    </svg>

    <!-- Overlay gradient for readability -->
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-tea-cream/40" />

    <!-- Flying tea leaves -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <span
        v-for="(leaf, i) in leaves"
        :key="i"
        class="leaf"
        :style="{
          left: leaf.left + '%',
          top: leaf.top + '%',
          width: leaf.size + 'px',
          height: leaf.size * 0.6 + 'px',
          animationDelay: leaf.delay + 's',
          animationDuration: leaf.duration + 's',
        }"
      />
    </div>

    <!-- Content -->
    <div
      class="absolute inset-0 flex flex-col items-center justify-center
             px-6 text-center z-10"
    >
      <!-- Brand name -->
      <h1
        class="hero-title font-display text-7xl md:text-9xl lg:text-[10rem]
               text-tea-green-dark/90 leading-none mb-4 select-none"
      >
        C<span class="text-tea-gold">9</span>
      </h1>

      <!-- Subtitle -->
      <p
        class="text-lg md:text-2xl font-serif text-tea-brown tracking-[0.3em]
               mb-3 md:mb-4"
      >
        山水之间 · 一茶一世界
      </p>

      <!-- Tagline -->
      <p
        class="text-sm md:text-base text-tea-ink-light/70 tracking-widest
               mb-10 md:mb-14"
      >
        以茶为媒，回归自然本真
      </p>

      <!-- CTA -->
      <a
        href="#products"
        class="group inline-flex items-center gap-2 px-8 py-3 rounded-full
               border border-tea-green/40 text-tea-green text-sm tracking-widest
               hover:bg-tea-green hover:text-white transition-all duration-500"
      >
        探索茶品
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 group-hover:translate-y-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14m0 0l-6-6m6 6l6-6" />
        </svg>
      </a>

      <!-- Scroll indicator -->
      <div class="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
        <span class="text-xs tracking-widest text-tea-ink-light/50">SCROLL</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-tea-ink-light/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 5v14m0 0l-4-4m4 4l4-4" />
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup>
const leaves = Array.from({ length: 8 }, (_, i) => ({
  left: 10 + Math.random() * 80,
  top: 10 + Math.random() * 70,
  size: 14 + Math.random() * 18,
  delay: i * 1.2 + Math.random() * 0.5,
  duration: 8 + Math.random() * 6,
}))
</script>

<style scoped>
.leaf {
  position: absolute;
  border-radius: 50% 0 50% 0;
  background: linear-gradient(135deg, #7A9E7D, #5B7B5E);
  opacity: 0.25;
  animation: float-leaf linear infinite;
  pointer-events: none;
}

@keyframes float-leaf {
  0% {
    transform: translateY(0) rotate(0deg) scale(1);
    opacity: 0;
  }
  10% {
    opacity: 0.25;
  }
  90% {
    opacity: 0.2;
  }
  100% {
    transform: translateY(-400px) rotate(360deg) scale(0.5);
    opacity: 0;
  }
}

.hero-title {
  text-shadow: 0 2px 30px rgba(61, 90, 62, 0.1);
  animation: fade-in-down 1.2s ease-out;
}

@keyframes fade-in-down {
  0% {
    opacity: 0;
    transform: translateY(-30px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
