<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      scrolled
        ? 'bg-white/85 backdrop-blur-md shadow-sm'
        : 'bg-transparent'
    ]"
  >
    <div class="section-container flex items-center justify-between h-16 md:h-20">
      <!-- Logo -->
      <a
        href="#hero"
        class="font-display text-3xl md:text-4xl tracking-wider text-tea-green
               hover:text-tea-green-dark transition-colors duration-300"
      >
        C9
      </a>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-10">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="nav-link relative text-sm tracking-widest text-tea-ink-light
                 hover:text-tea-green transition-colors duration-300"
        >
          {{ link.label }}
        </a>
      </div>

      <!-- Mobile hamburger -->
      <button
        @click="menuOpen = !menuOpen"
        class="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5
               text-tea-ink hover:text-tea-green transition-colors"
        aria-label="切换菜单"
      >
        <span
          :class="[
            'block w-6 h-0.5 bg-current rounded transition-all duration-300',
            menuOpen && 'translate-y-2 rotate-45'
          ]"
        />
        <span
          :class="[
            'block w-6 h-0.5 bg-current rounded transition-all duration-300',
            menuOpen && 'opacity-0'
          ]"
        />
        <span
          :class="[
            'block w-6 h-0.5 bg-current rounded transition-all duration-300',
            menuOpen && '-translate-y-2 -rotate-45'
          ]"
        />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="slide">
      <div
        v-show="menuOpen"
        class="md:hidden bg-white/95 backdrop-blur-md border-t border-tea-cream"
      >
        <div class="section-container py-6 flex flex-col gap-5">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            @click="menuOpen = false"
            class="text-base tracking-widest text-tea-ink-light hover:text-tea-green
                   transition-colors duration-300 py-2"
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const navLinks = [
  { label: '首页', href: '#hero' },
  { label: '茶品', href: '#products' },
  { label: '故事', href: '#story' },
  { label: '联系', href: '#contact' },
]

const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 60
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 50%;
  width: 0;
  height: 1.5px;
  background: currentColor;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after {
  width: 100%;
}

/* Mobile menu transition */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
