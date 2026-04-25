<template>
  <section id="contact" class="relative py-24 md:py-32 bg-gradient-to-b from-tea-cream/50 to-tea-green-dark/5">
    <div class="section-container">
      <!-- Section header -->
      <div ref="titleRef" class="reveal text-center mb-16 md:mb-20">
        <h2 class="section-title">联系我们</h2>
        <div class="divider">
          <span class="divider-icon">🍵</span>
        </div>
        <p class="mt-6 text-sm md:text-base text-tea-ink-light/60 tracking-widest">
          期待与你在山水之间相遇
        </p>
      </div>

      <div class="max-w-5xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          <!-- Store info card 1 -->
          <div
            v-for="(card, i) in contactCards"
            :key="card.title"
            :ref="el => setCardRef(el, i)"
            class="reveal contact-card bg-white/70 backdrop-blur-sm rounded-2xl
                   border border-tea-green/10 p-8 md:p-10 text-center
                   hover:bg-white/90 hover:border-tea-green/30
                   transition-all duration-500 group"
            :style="{ transitionDelay: i * 0.12 + 's' }"
          >
            <div class="text-3xl mb-5 group-hover:scale-110 transition-transform duration-500">
              {{ card.icon }}
            </div>
            <h3 class="text-base font-serif font-bold text-tea-ink mb-3 tracking-wider">
              {{ card.title }}
            </h3>
            <p class="text-sm text-tea-ink-light/70 leading-relaxed whitespace-pre-line">
              {{ card.content }}
            </p>
          </div>
        </div>

        <!-- Map placeholder -->
        <div ref="mapRef" class="reveal mt-12" style="transition-delay: 0.3s">
          <div
            class="rounded-2xl overflow-hidden border border-tea-green/10
                   bg-gradient-to-br from-tea-green/5 to-tea-paper h-64 md:h-72
                   relative group"
          >
            <!-- Decorative map background -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-center">
                <div class="text-5xl mb-4 opacity-30">🎋</div>
                <p class="text-sm text-tea-ink-light/40 tracking-wider">
                  杭州市西湖区龙井路 88 号
                </p>
                <p class="text-xs text-tea-ink-light/30 tracking-wider mt-1">
                  C9 茶饮 · 旗舰店
                </p>
                <!-- Decorative map lines -->
                <svg class="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 600 300">
                  <g stroke="#5B7B5E" stroke-width="1" fill="none">
                    <path d="M0,150 Q150,100 200,160 Q250,220 400,150 Q550,80 600,120" />
                    <path d="M100,0 Q80,80 120,150 Q160,220 200,300" />
                    <path d="M400,0 Q420,100 380,180 Q340,260 360,300" />
                    <path d="M0,200 Q200,180 300,220 Q400,260 600,200" />
                    <circle cx="300" cy="120" r="3" fill="#5B7B5E" />
                    <circle cx="300" cy="120" r="20" fill="none" />
                    <circle cx="300" cy="120" r="35" fill="none" />
                  </g>
                </svg>
              </div>
            </div>
            <!-- Pine tree decorations -->
            <div class="absolute bottom-4 left-6 text-2xl opacity-15">🌲</div>
            <div class="absolute bottom-4 right-8 text-2xl opacity-15">🌲</div>
            <div class="absolute bottom-8 right-16 text-xl opacity-10">🌲</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom wave -->
    <div class="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-tea-green-dark/10 to-transparent" />
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const contactCards = [
  {
    icon: '📍',
    title: '旗舰店地址',
    content: '杭州市西湖区\n龙井路 88 号',
  },
  {
    icon: '🕐',
    title: '营业时间',
    content: '每日 10:00 - 22:00\n周末及节假日照常营业',
  },
  {
    icon: '📞',
    title: '联系方式',
    content: '0571-8888-9999\nhello@c9tea.com',
  },
]

const titleRef = ref(null)
const cardRefs = ref([])
const mapRef = ref(null)

function setCardRef(el, i) {
  if (el) cardRefs.value[i] = el
}

onMounted(() => {
  const elements = [titleRef.value, mapRef.value, ...cardRefs.value].filter(Boolean)

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  elements.forEach((el) => {
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('reveal-visible')
    } else {
      observer.observe(el)
    }
  })
})
</script>

<style scoped>
.contact-card {
  transform: translateY(40px);
  opacity: 0;
}

.contact-card.reveal-visible {
  animation: card-in 0.7s ease forwards;
}

@keyframes card-in {
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
