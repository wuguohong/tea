<template>
  <div class="relative">
    <NavBar />
    <HeroSection />
    <ProductsSection />
    <StorySection />
    <ContactSection />
    <FooterSection />

    <!-- Back to top -->
    <Transition name="fade">
      <button
        v-show="showBackTop"
        @click="scrollToTop"
        class="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-tea-green text-white
               shadow-lg flex items-center justify-center cursor-pointer
               hover:bg-tea-green-dark transition-all duration-300 z-40
               border border-white/20"
        aria-label="返回顶部"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 19V5m0 0l-7 7m7-7l7 7" />
        </svg>
      </button>
    </Transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import StorySection from './components/StorySection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'

const showBackTop = ref(false)

function onScroll() {
  showBackTop.value = window.scrollY > 600
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
