import { Component, input } from '@angular/core';
import { JedelaFeedbacks } from '../../model/jedela-feedback';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-slide',
  imports: [TitleCasePipe],
  templateUrl: './slide.html',
  styleUrl: './slide.css'
})
export class Slide {

  jedelaFeedbacks = input.required<JedelaFeedbacks>();
}
