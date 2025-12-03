import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  form!: FormGroup;
  dnaControls = ['dna1', 'dna2', 'dna3', 'dna4', 'dna5', 'dna6'];
  submittedValue: string | null = null;
  result: boolean | null = null;

  constructor(private fb: FormBuilder) {

    this.form = this.fb.group({
      dna1: [ '', [Validators.required, Validators.pattern(/^[ACGTacgt]{6}$/)] ],
      dna2: [ '', [Validators.required, Validators.pattern(/^[ACGTacgt]{6}$/)] ],
      dna3: [ '', [Validators.required, Validators.pattern(/^[ACGTacgt]{6}$/)] ],
      dna4: [ '', [Validators.required, Validators.pattern(/^[ACGTacgt]{6}$/)] ],
      dna5: [ '', [Validators.required, Validators.pattern(/^[ACGTacgt]{6}$/)] ],
      dna6: [ '', [Validators.required, Validators.pattern(/^[ACGTacgt]{6}$/)] ]     

    });
  }

  get dna() {
    return this.form.get('dna');
  }

 onSubmit() {
    if (this.form.invalid) return;

      const dna = this.dnaControls.map(c => this.form.get(c)?.value);
      this.result = this.isMutant(dna);
  }

  clear() {
    this.form.reset();
    this.submittedValue = null;
  }

  clearAll() {
  this.form.reset();
  }

  isMutant(dna: string[]): boolean {

    const N = dna.length;
    let sequences = 0;
    const checkDirection = (x: number, y: number, dx: number, dy: number): boolean => {
      const char = dna[x][y];
      for (let k = 1; k < 4; k++) {
        const nx = x + dx * k;
        const ny = y + dy * k;
        if (nx < 0 || ny < 0 || nx >= N || ny >= N || dna[nx][ny] !== char) {
          return false;
        }
      }
      return true;
    };

   
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {

        const char = dna[i][j];

        if (j + 3 < N && checkDirection(i, j, 0, 1)) sequences++;        
        if (i + 3 < N && checkDirection(i, j, 1, 0)) sequences++;         
        if (i + 3 < N && j + 3 < N && checkDirection(i, j, 1, 1)) sequences++; 
        if (i + 3 < N && j - 3 >= 0 && checkDirection(i, j, 1, -1)) sequences++; 

        
        if (sequences > 1) return true;
      }
    }

    return false;
  }
  
}
