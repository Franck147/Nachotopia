import { Component, signal, OnInit, OnDestroy } from '@angular/core';

interface TimerUnit {
  value: string;
  label: string;
}

@Component({
  selector: 'app-promotion',
  standalone: true,
  template: `
    <section class="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div class="max-w-7xl mx-auto">
        <div
          class="relative rounded-3xl overflow-hidden p-10 md:p-14"
          style="background: linear-gradient(135deg, #7EDEC4 0%, #5BC8A8 50%, #3DB892 100%);"
        >
          <!-- Decorative circles -->
          <div class="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 -translate-y-20 translate-x-20 pointer-events-none"></div>
          <div class="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 translate-y-16 -translate-x-16 pointer-events-none"></div>

          <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            <!-- Left: Content -->
            <div class="text-center md:text-left">
              <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm font-bold mb-5">
                <span class="animate-pulse">🎉</span> Limited Time Offer
              </div>

              <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-3">
                First Visit Perks
              </h2>
              <p class="text-white/80 text-lg mb-2">
                Get <span class="text-white font-bold text-2xl">20% OFF</span> your first grooming session
              </p>
              <p class="text-white/60 text-sm">No code needed — discount applied automatically at checkout</p>

              <!-- Countdown timer — $last declarado correctamente con alias -->
              <div class="flex items-center gap-3 mt-6 justify-center md:justify-start flex-wrap">
                <span class="text-white/80 text-sm font-medium">Offer ends in:</span>
                @for (unit of timer(); track unit.label; let isLast = $last) {
                  <div class="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 text-center min-w-[52px]">
                    <div class="text-white font-bold text-xl leading-none">{{ unit.value }}</div>
                    <div class="text-white/60 text-xs mt-1">{{ unit.label }}</div>
                  </div>
                  @if (!isLast) {
                    <span class="text-white font-bold text-xl">:</span>
                  }
                }
              </div>
            </div>

            <!-- Right: CTA -->
            <div class="flex flex-col items-center gap-4 flex-shrink-0">
              <div class="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-6xl shadow-lg">
                🐾
              </div>
              <button class="px-8 py-4 bg-white text-brand-navy font-bold rounded-full text-base hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap">
                Claim Your Perk →
              </button>
              <p class="text-white/50 text-xs text-center">Valid for new customers only · One per household</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PromotionComponent implements OnInit, OnDestroy {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private targetDate!: Date;

  timer = signal<TimerUnit[]>([
    { value: '02', label: 'Days' },
    { value: '14', label: 'Hrs' },
    { value: '36', label: 'Min' },
    { value: '00', label: 'Sec' },
  ]);

  ngOnInit(): void {
    this.targetDate = new Date(
      Date.now() + 2 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000 + 36 * 60 * 1000
    );
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private tick(): void {
    const diff = Math.max(0, this.targetDate.getTime() - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const min = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const sec = Math.floor((diff % (1000 * 60)) / 1000);

    this.timer.set([
      { value: String(days).padStart(2, '0'), label: 'Days' },
      { value: String(hrs).padStart(2, '0'), label: 'Hrs' },
      { value: String(min).padStart(2, '0'), label: 'Min' },
      { value: String(sec).padStart(2, '0'), label: 'Sec' },
    ]);
  }
}
