import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "../components/navbar/navbar";
import { Hero } from "../components/hero/hero";
import { About } from "../components/about/about";
import { PracticeAreas } from "../components/practice-areas/practice-areas";
import { Contact } from "../components/contact/contact";
import { Footer } from "../components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Hero, About, PracticeAreas, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
}
