<template>
  <div class="flex min-h-screen flex-col bg-white">
    <Navbar />
    <div class="flex-1">
      <router-view />
    </div>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import Navbar from './widgets/Navbar.vue'
import SiteFooter from './widgets/SiteFooter.vue'
</script>
