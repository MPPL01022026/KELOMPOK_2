<!--
  Karcis sewa bergambar sepeda. Satu-satunya animasi di beranda:
  roda berputar sekali saat halaman dibuka.
-->
<template>
  <div class="ticket relative mx-auto w-full max-w-md rounded-3xl bg-signal text-ink">
    <div class="px-7 pb-2 pt-7 sm:px-9 sm:pt-9">
      <svg viewBox="0 0 520 300" class="w-full" role="img" aria-label="Gambar sepeda">
        <g fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
          <!-- roda -->
          <g class="wheel" style="transform-origin: 120px 212px">
            <circle cx="120" cy="212" r="78" />
            <path d="M120 140v144M48 212h144M69 161l102 102M69 263l102-102" stroke-width="3" />
          </g>
          <g class="wheel" style="transform-origin: 400px 212px">
            <circle cx="400" cy="212" r="78" />
            <path d="M400 140v144M328 212h144M349 161l102 102M349 263l102-102" stroke-width="3" />
          </g>
          <!-- rangka -->
          <path d="M120 212L222 212L188 98L352 98L400 212" />
          <path d="M120 212L188 98M222 212L352 98" />
          <!-- sadel & stang -->
          <path d="M188 98L176 62M150 58h50" />
          <path d="M352 98L338 52M322 46c18-4 34 0 46 10" />
          <!-- pedal -->
          <circle cx="222" cy="212" r="14" stroke-width="6" />
        </g>
      </svg>
    </div>

    <div class="tear relative mx-7 border-t-2 border-dashed border-ink/25 sm:mx-9"></div>

    <div class="flex items-end justify-between gap-4 px-7 pb-7 pt-5 sm:px-9 sm:pb-9">
      <div>
        <p class="text-sm font-medium text-ink/70">Tarif sewa</p>
        <p class="font-display text-[2.6rem] font-bold leading-none tracking-tight sm:text-5xl">Rp30.000</p>
      </div>
      <p class="pb-1 text-right font-display text-2xl font-semibold leading-tight">
        6 jam<br /><span class="whitespace-nowrap text-base font-medium text-ink/70">semua sepeda</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Lubang karcis di kiri-kanan garis sobek */
.tear::before,
.tear::after {
  content: '';
  position: absolute;
  top: -15px;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: #fff;
}
.tear::before {
  left: calc(-1.75rem - 14px);
}
.tear::after {
  right: calc(-1.75rem - 14px);
}
@media (min-width: 640px) {
  .tear::before {
    left: calc(-2.25rem - 14px);
  }
  .tear::after {
    right: calc(-2.25rem - 14px);
  }
}

.wheel {
  animation: roll 1.4s cubic-bezier(0.22, 0.8, 0.3, 1) both;
}

@keyframes roll {
  from {
    transform: rotate(-200deg);
  }
  to {
    transform: rotate(0);
  }
}

.ticket {
  animation: arrive 1.4s cubic-bezier(0.22, 0.8, 0.3, 1) both;
}

@keyframes arrive {
  from {
    transform: translateX(-28px);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
  }
}
</style>
