import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-brand-dark text-white">
      <!-- Top Wave -->
      <div class="h-1 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange"></div>

      <!-- Main Footer -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          <!-- Brand Column -->
          <div class="lg:col-span-2">
            <a routerLink="/" class="flex items-center gap-3 mb-5 group">
              <div class="w-12 h-12 bg-brand-purple rounded-2xl flex items-center justify-center shadow-brand group-hover:shadow-brand-lg transition-shadow">
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.35 3A3.36 3.36 0 0 0 5 6.36a3.36 3.36 0 0 0 3.35 3.35A3.36 3.36 0 0 0 11.7 6.36 3.36 3.36 0 0 0 8.35 3m7.3 0a3.36 3.36 0 0 0-3.35 3.36 3.36 3.36 0 0 0 3.35 3.35 3.36 3.36 0 0 0 3.35-3.35A3.36 3.36 0 0 0 15.65 3M3 8.7a3.35 3.35 0 0 0-3 3.33 3.35 3.35 0 0 0 3.35 3.35A3.35 3.35 0 0 0 6.7 12.03 3.35 3.35 0 0 0 3.35 8.7H3m17.65 0a3.35 3.35 0 0 0-3.35 3.33 3.35 3.35 0 0 0 3.35 3.35A3.35 3.35 0 0 0 24 12.03a3.35 3.35 0 0 0-3.35-3.33M12 11a5 5 0 0 0-5 5v1a5 5 0 0 0 5 5 5 5 0 0 0 5-5v-1a5 5 0 0 0-5-5z"/>
                </svg>
              </div>
              <div>
                <div class="text-2xl font-bold font-display">Nachotopia</div>
                <div class="text-xs text-gray-400 font-medium tracking-wider">PREMIUM PET SERVICES</div>
              </div>
            </a>

            <p class="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Built by pet people, for pet people. We believe every animal deserves premium care and a loving home.
            </p>

            <!-- Newsletter -->
            <div class="mb-6">
              <p class="text-sm font-semibold text-white mb-3">Get pet care tips & exclusive offers</p>
              <div class="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  class="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-full text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-purple transition-colors"
                />
                <button class="px-4 py-2.5 bg-brand-purple rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all active:scale-95 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>

            <!-- Social Icons -->
            <div class="flex gap-3">
              @for (social of socials; track social.label) {
                <a
                  href="#"
                  class="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-purple flex items-center justify-center transition-all duration-200 hover:scale-110"
                  [attr.aria-label]="social.label"
                >
                  <span class="text-xs font-bold">{{ social.icon }}</span>
                </a>
              }
            </div>
          </div>

          <!-- Links Columns -->
          @for (col of footerColumns; track col.title) {
            <div>
              <h4 class="text-sm font-bold uppercase tracking-wider text-white mb-5">{{ col.title }}</h4>
              <ul class="space-y-3">
                @for (link of col.links; track link.label) {
                  <li>
                    <a href="#" class="text-gray-400 text-sm hover:text-brand-purple transition-colors duration-200">
                      {{ link.label }}
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p class="text-gray-500 text-sm">© 2026 Nachotopia. All rights reserved.</p>
          <div class="flex gap-6">
            @for (link of legalLinks; track link) {
              <a href="#" class="text-gray-500 text-sm hover:text-gray-300 transition-colors">{{ link }}</a>
            }
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  socials = [
    { label: 'Facebook', icon: 'f' },
    { label: 'Twitter', icon: '𝕏' },
    { label: 'Instagram', icon: '◎' },
    { label: 'YouTube', icon: '▶' },
  ];

  footerColumns = [
    {
      title: 'Services',
      links: [
        { label: 'Pet Grooming' },
        { label: 'Vet Checkups' },
        { label: 'Pet Training' },
        { label: 'Boarding' },
        { label: 'Daycare' },
        { label: 'Nutrition Plans' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us' },
        { label: 'Our Team' },
        { label: 'Careers' },
        { label: 'Blog' },
        { label: 'Press' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center' },
        { label: 'Book Appointment' },
        { label: 'Contact Us' },
        { label: 'Adoption Portal' },
        { label: 'Emergency Care' },
      ],
    },
  ];

  legalLinks = ['Privacy Policy', 'Terms of Service', 'Cookie Policy'];
}
