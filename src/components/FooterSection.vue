<template>
  <footer class="relative bg-tea-green-dark text-white/80">
    <!-- Top decoration -->
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-tea-gold/30 to-transparent" />

    <div class="section-container py-14 md:py-18">
      <div class="flex flex-col md:flex-row items-center justify-between gap-8">
        <!-- Brand -->
        <div class="text-center md:text-left">
          <a
            href="#hero"
            class="font-display text-3xl md:text-4xl tracking-wider text-white/90
                   hover:text-tea-gold-light transition-colors duration-300"
          >
            C<span class="text-tea-gold">9</span>
          </a>
          <p class="mt-2 text-xs tracking-[0.3em] text-white/40">
            山水之间 · 一茶一世界
          </p>
        </div>

        <!-- Social links -->
        <div class="flex items-center gap-8 text-sm tracking-widest">
          <span class="text-white/40 hover:text-tea-gold-light cursor-pointer transition-colors duration-300">微信</span>
          <span class="text-white/40 hover:text-tea-gold-light cursor-pointer transition-colors duration-300">微博</span>
          <span class="text-white/40 hover:text-tea-gold-light cursor-pointer transition-colors duration-300">小红书</span>
        </div>
      </div>

      <!-- Separator -->
      <div class="my-8 h-px bg-white/5" />

      <!-- Copyright -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30 tracking-wider">
        <p>© {{ year }} C9 茶饮. All rights reserved.</p>
        <p>以茶为媒，回归自然本真</p>
      </div>
    </div>

    <!-- Bottom bamboo forest silhouette -->
    <div class="h-8 bg-gradient-to-t from-black/10 to-transparent" />
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
