import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Card } from '../common/card/card';
import { Slide } from '../common/slide/slide';
import { JedelaFeedbacks } from '../model/jedela-feedback';



@Component({
  selector: 'app-portfolio',
  imports: [Card, Slide],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Portfolio {
  jedelaTestimonials: JedelaFeedbacks[] = [
    {
      name: 'Daniel Carter',
      image: 'p1.webp',
      comment:
        "Jedela's coding bootcamp transformed my son from a casual gamer to a passionate young developer building his own apps!",
      role: 'parent',
    },
    {
      name: 'Aisha Johnson',
      image: 'c1.avif',
      comment:
        'The financial literacy course taught me budgeting skills I actually use. I even helped my parents optimize our household expenses!',
      role: 'child',
    },
    {
      name: 'Dr. Marcus Lee',
      image: 'p2.avif',
      comment:
        "As an educator myself, I'm impressed by Jedela's project-based learning approach. My daughter gained real-world skills, not just theory.",
      role: 'parent',
    },
    {
      name: 'Ryan Park',
      image: 'c2.avif',
      comment:
        "The AI workshop blew my mind! I never thought I could train machine learning models at 16. Now I'm building a chatbot for our school.",
      role: 'child',
    },
    {
      name: 'Priya Patel',
      image: 'p3.avif',
      comment:
        "Jedela's career mentorship program helped my indecisive teen discover his passion for renewable energy technologies.",
      role: 'parent',
    },
    {
      name: 'Sophia Martinez',
      image: 'c3.avif',
      comment:
        "Their public speaking course gave me the confidence to lead our school's debate team. I went from shaking knees to winning tournaments!",
      role: 'child',
    },
    {
      name: 'Thomas Okafor',
      image: 'p4.avif',
      comment:
        'The entrepreneurship track equipped my daughter with practical business skills. She launched a successful jewelry Etsy store at 15!',
      role: 'parent',
    },
    {
      name: 'Ethan Wong',
      image: 'c4.avif',
      comment:
        "Jedela's UX design program helped me land an internship. I'm creating real app interfaces while my peers are still doing textbook exercises.",
      role: 'child',
    },
    {
      name: 'Nadia Hassan',
      image: 'p5.avif',
      comment:
        'The emotional intelligence workshop made a noticeable difference in how my son handles stress and communicates with our family.',
      role: 'parent',
    },
    {
      name: 'Lila Cohen',
      image: 'p6.avif',
      comment:
        "Through Jedela's biotech program, I got to extract DNA in a professional lab! This experience confirmed I want to study molecular biology.",
      role: 'parent',
    },
  ];
}
