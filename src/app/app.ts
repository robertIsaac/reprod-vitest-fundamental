import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FundamentalNgxCoreModule} from '@fundamental-ngx/core';

@Component({
  selector: 'app-root',
  imports: [FundamentalNgxCoreModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reprod-vitest-fundamental');
}
