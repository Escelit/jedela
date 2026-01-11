import { AfterViewInit, Component, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements AfterViewInit {
  canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  ctx = this.canvas()?.nativeElement.getContext('2d');

  draw() {
    if (this.ctx) {
      this.ctx.fillStyle = 'red';
      this.ctx.fillRect(0, 0, 450, 450);
    }
  }
  ngOnInit(): void {
    // this.draw();
  }
  ngAfterViewInit(): void {
    this.draw();
  }
}
