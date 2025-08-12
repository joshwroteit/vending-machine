import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VendingMachineComponent } from "./vending-machine/vending-machine";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VendingMachineComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vending-machine');
}
