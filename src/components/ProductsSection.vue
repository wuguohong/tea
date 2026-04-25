<template>
  <section id="products" class="relative py-24 md:py-32 bg-gradient-to-b from-tea-cream to-tea-paper">
    <!-- Decorative top wave -->
    <div class="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-tea-paper to-transparent opacity-50" />

    <div class="section-container">
      <!-- Section header -->
      <div ref="titleRef" class="reveal text-center mb-16 md:mb-20">
        <h2 class="section-title">茶品雅鉴</h2>
        <div class="divider">
          <span class="divider-icon">🍃</span>
        </div>
        <p class="mt-6 text-sm md:text-base text-tea-ink-light/60 tracking-widest">
          每一杯茶，都是自然与时间的馈赠
        </p>
      </div>

      <!-- Product grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <article
          v-for="(item, i) in products"
          :key="item.name"
          :ref="el => setCardRef(el, i)"
          class="product-card group relative bg-white/60 backdrop-blur-sm rounded-2xl
                 border border-tea-green/10 p-8 md:p-10
                 hover:border-tea-green/30 hover:bg-white/80
                 transition-all duration-500 cursor-default"
          :style="{ transitionDelay: i * 0.05 + 's' }"
        >
          <!-- Decorative corner -->
          <span class="corner top-left" />
          <span class="corner top-right" />
          <span class="corner bottom-left" />
          <span class="corner bottom-right" />

          <!-- Icon -->
          <div class="text-4xl md:text-5xl mb-6 transform group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">
            {{ item.icon }}
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="text-[10px] tracking-widest px-3 py-1 rounded-full"
              :class="tag === 'hot' ? 'bg-tea-gold/15 text-tea-gold' : 'bg-tea-green/10 text-tea-green'"
            >
              {{ tag === 'hot' ? '热销' : tag === 'new' ? '新品' : tag === 'classic' ? '经典' : '' }}
            </span>
          </div>

          <!-- Name & price -->
          <div class="flex items-end justify-between mb-3">
            <h3 class="text-xl md:text-2xl font-serif font-bold text-tea-ink">
              {{ item.name }}
            </h3>
            <span class="text-lg font-serif text-tea-gold font-bold">¥{{ item.price }}</span>
          </div>

          <!-- English name -->
          <p class="text-xs text-tea-ink-light/40 tracking-wider mb-4">
            {{ item.english }}
          </p>

          <!-- Description -->
          <p class="text-sm text-tea-ink-light/70 leading-relaxed">
            {{ item.desc }}
          </p>

          <!-- Hover shine effect -->
          <div class="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <div class="shine" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const products = [
  {
    icon: '🍵',
    name: '龙井春雪',
    english: 'Longjing Spring Snow',
    price: 38,
    desc: '明前龙井，清冽甘甜，仿佛初春第一场雪。',
    tags: ['classic'],
  },
  {
    icon: '🍂',
    name: '桂花乌龙',
    english: 'Osmanthus Oolong',
    price: 42,
    desc: '桂花馥郁，乌龙醇厚，秋日午后的一抹暖阳。',
    tags: ['hot'],
  },
  {
    icon: '🍑',
    name: '蜜桃冰茶',
    english: 'Peach Iced Tea',
    price: 35,
    desc: '鲜甜水蜜桃与清爽茶汤的完美邂逅。',
    tags: ['new'],
  },
  {
    icon: '🥛',
    name: '茉莉奶绿',
    english: 'Jasmine Milk Green',
    price: 36,
    desc: '茉莉花茶与鲜奶的温柔相拥。',
    tags: ['hot'],
  },
  {
    icon: '🍊',
    name: '陈皮普洱',
    english: 'Tangerine Pu\'er',
    price: 45,
    desc: '新会陈皮与云南普洱的岁月之约。',
    tags: ['classic'],
  },
  {
    icon: '🎋',
    name: '竹叶青露',
    english: 'Bamboo Leaf Green',
    price: 32,
    desc: '竹林清风，一叶知春，至简至真。',
    tags: ['new'],
  },
]

const titleRef = ref(null)
const cardRefs = ref([])

function setCardRef(el, i) {
  if (el) cardRefs.value[i] = el
}

onMounted(() => {
  const elements = [titleRef.value, ...cardRefs.value].filter(Boolean)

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
.product-card {
  position: relative;
  transform: translateY(40px);
  opacity: 0;
  animation: none;
}

.product-card.reveal-visible {
  animation: card-enter 0.7s ease forwards;
}

@keyframes card-enter {
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Corner decorations */
.corner {
  position: absolute;
  width: 16px;
  height: 16px;
  border-color: #5B7B5E;
  border-style: solid;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.product-card:hover .corner {
  opacity: 0.5;
}

.corner.top-left {
  top: 12px;
  left: 12px;
  border-width: 1px 0 0 1px;
}
.corner.top-right {
  top: 12px;
  right: 12px;
  border-width: 1px 1px 0 0;
}
.corner.bottom-left {
  bottom: 12px;
  left: 12px;
  border-width: 0 0 1px 1px;
}
.corner.bottom-right {
  bottom: 12px;
  right: 12px;
  border-width: 0 1px 1px 0;
}

/* Shine effect */
.shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 70%
  );
  transform: translateX(-100%) rotate(25deg);
  transition: transform 0.8s ease;
}

.product-card:hover .shine {
  transform: translateX(100%) rotate(25deg);
}
</style>
