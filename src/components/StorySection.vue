<template>
  <section id="story" class="relative py-24 md:py-32 overflow-hidden">
    <!-- Decorative background -->
    <div class="absolute inset-0 bg-gradient-to-b from-tea-paper via-white/50 to-tea-cream/50" />

    <!-- Bamboo decoration left -->
    <div class="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
      <div v-for="i in 5" :key="i" class="bamboo-stalk" :style="{ height: 120 + i * 40 + 'px', marginTop: i * 20 + 'px' }" />
    </div>

    <!-- Bamboo decoration right -->
    <div class="hidden lg:block absolute right-8 top-1/3 opacity-[0.04] pointer-events-none">
      <div v-for="i in 4" :key="i" class="bamboo-stalk" :style="{ height: 100 + i * 50 + 'px', marginTop: i * 25 + 'px' }" />
    </div>

    <div ref="sectionRef" class="section-container relative z-10">
      <!-- Section header -->
      <div class="reveal text-center mb-16 md:mb-20">
        <h2 class="section-title">品牌故事</h2>
        <div class="divider">
          <span class="divider-icon">🎋</span>
        </div>
      </div>

      <!-- Content -->
      <div class="max-w-4xl mx-auto reveal" style="transition-delay: 0.15s">
        <div class="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
          <!-- Decorative illustration -->
          <div class="hidden md:block md:w-72 lg:w-80 flex-shrink-0">
            <div class="story-illustration sticky top-28">
              <!-- Teapot SVG -->
              <svg viewBox="0 0 200 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="pot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#7A9E7D" />
                    <stop offset="100%" stop-color="#3D5A3E" />
                  </linearGradient>
                </defs>
                <!-- Steam -->
                <path d="M80,10 Q85,-5 90,5 Q95,15 100,5 Q105,-5 110,10" fill="none" stroke="#D4A76A" stroke-width="1.5" opacity="0.3">
                  <animate attributeName="opacity" values="0.1;0.4;0.1" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M95,5 Q100,-8 105,2 Q110,12 115,2" fill="none" stroke="#D4A76A" stroke-width="1.5" opacity="0.2">
                  <animate attributeName="opacity" values="0.1;0.35;0.1" dur="4s" repeatCount="indefinite" />
                </path>
                <!-- Lid -->
                <ellipse cx="100" cy="55" rx="40" ry="8" fill="#5B7B5E" />
                <ellipse cx="100" cy="52" rx="35" ry="6" fill="#7A9E7D" />
                <circle cx="100" cy="45" r="4" fill="#8B6F47" />
                <!-- Body -->
                <path d="M60,55 Q55,110 65,160 Q75,195 100,200 Q125,195 135,160 Q145,110 140,55 Z" fill="url(#pot)" />
                <!-- Highlight -->
                <path d="M75,65 Q70,110 78,155 Q82,175 95,185" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="3" />
                <!-- Spout -->
                <path d="M140,100 Q165,95 175,75 Q180,65 178,60" fill="none" stroke="#5B7B5E" stroke-width="8" stroke-linecap="round" />
                <path d="M140,100 Q165,95 175,75 Q180,65 178,60" fill="none" stroke="#7A9E7D" stroke-width="4" stroke-linecap="round" />
                <!-- Handle -->
                <path d="M60,80 Q30,90 28,120 Q26,155 55,160" fill="none" stroke="#5B7B5E" stroke-width="7" stroke-linecap="round" />
                <path d="M60,80 Q32,90 30,120 Q28,153 55,158" fill="none" stroke="#7A9E7D" stroke-width="3" stroke-linecap="round" />
                <!-- Cup -->
                <path d="M80,210 L85,230 L115,230 L120,210 Z" fill="#7A9E7D" opacity="0.6" />
                <ellipse cx="100" cy="210" rx="20" ry="5" fill="#5B7B5E" opacity="0.6" />
                <!-- Tea liquid -->
                <ellipse cx="100" cy="212" rx="16" ry="3" fill="#D4A76A" opacity="0.4" />
                <!-- Base -->
                <rect x="65" y="198" width="70" height="6" rx="3" fill="#3D5A3E" opacity="0.3" />
                <!-- Aroma circle -->
                <circle cx="195" cy="50" r="4" fill="#D4A76A" opacity="0.15">
                  <animate attributeName="r" values="3;8;3" dur="4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.15;0;0.15" dur="4s" repeatCount="indefinite" />
                </circle>
                <circle cx="198" cy="35" r="3" fill="#D4A76A" opacity="0.1">
                  <animate attributeName="r" values="2;6;2" dur="5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.1;0;0.1" dur="5s" repeatCount="indefinite" />
                </circle>
                <!-- Mountains in tea -->
                <path d="M70,185 Q80,170 90,180 Q100,168 110,178 Q120,170 130,185 Z" fill="#3D5A3E" opacity="0.15" />
              </svg>
            </div>
          </div>

          <!-- Text -->
          <div class="flex-1 space-y-6 text-base md:text-lg leading-loose text-tea-ink-light/85">
            <p class="text-lg md:text-xl font-serif text-tea-ink font-bold leading-relaxed tracking-wide">
              C9 茶饮，源自对千年茶文化的深情致敬。
            </p>

            <p>
              我们行走于中国最好的茶产区——从西湖龙井的烟雨江南，
              到云南古茶山的云雾深处，每一片茶叶都承载着自然与时间的馈赠。
            </p>

            <div class="my-10 flex items-center gap-4 text-tea-green/40">
              <span class="flex-1 h-px bg-gradient-to-r from-transparent to-current" />
              <span class="text-xs tracking-[0.3em] select-none">山 · 水 · 茶</span>
              <span class="flex-1 h-px bg-gradient-to-l from-transparent to-current" />
            </div>

            <p>
              C9 的名字，取自 <em class="font-serif text-tea-green not-italic">China</em> 与 <em class="font-serif text-tea-green not-italic">9</em> 的结合。
              9，在中国文化中代表着长长久久与圆满。我们相信，一杯好茶，
              能让匆忙的都市人找回内心的宁静与平衡。
            </p>

            <p>
              以现代工艺还原传统韵味，以自然本真打动都市味蕾。
              C9 茶饮，让每一杯茶都成为一场与自然的对话。
            </p>

            <!-- Signature -->
            <div class="pt-6 flex items-center gap-4">
              <div class="w-12 h-px bg-tea-green/40" />
              <span class="font-display text-xl text-tea-green tracking-wider">C9 · 自然本真</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const sectionRef = ref(null)

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal').forEach((el) => {
            el.classList.add('reveal-visible')
          })
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  if (sectionRef.value) {
    const rect = sectionRef.value.getBoundingClientRect()
    if (rect.top < window.innerHeight - 60) {
      sectionRef.value.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('reveal-visible')
      })
    } else {
      observer.observe(sectionRef.value)
    }
  }
})
</script>

<style scoped>
.bamboo-stalk {
  width: 8px;
  background: linear-gradient(to right, #5B7B5E, #7A9E7D, #5B7B5E);
  border-radius: 4px;
  position: relative;
}

.bamboo-stalk::after {
  content: '';
  position: absolute;
  top: 30%;
  left: -3px;
  width: 14px;
  height: 2px;
  background: #3D5A3E;
  border-radius: 1px;
  box-shadow: 0 20px 0 #3D5A3E, 0 40px 0 #3D5A3E, 0 60px 0 #3D5A3E;
}

.bamboo-stalk:nth-child(2n)::after {
  top: 25%;
}

.story-illustration {
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

:deep(.reveal) {
  transition-delay: inherit;
}
</style>
