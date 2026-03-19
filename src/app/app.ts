import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, ShellComponent],
  templateUrl: './app.html',
})
export class App {}
