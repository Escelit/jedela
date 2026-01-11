import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import {
  NavigationStart,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { map, Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: {
    '(window:resize)': 'onResize($event)',
  },
  animations: [],
})
export class Header implements OnInit {
  isMenuOpen = false;
  isMobileView = false;
  subscription!: Subscription;
  router = inject(Router);
  destroyRef = inject(DestroyRef);

  onResize(event: Event) {
    this.checkScreenSize();
  }

  ngOnInit() {
    this.checkScreenSize();
    this.onNavigationEvent();
    this.destroyRef.onDestroy(() => this.subscription.unsubscribe());
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  private checkScreenSize() {
    this.isMobileView = window.innerWidth < 768; // Tailwind's md breakpoint
    if (!this.isMobileView) {
      this.isMenuOpen = false;
    }
  }

  // check if Navigation has started and then toggle the menu Bar
  onNavigationEvent() {
    this.subscription = this.router.events.subscribe({
      next: (event) => {
        if (event instanceof NavigationStart) {
          this.isMenuOpen = false;
        }
      },
    });
  }
}
