import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GoogleSheetService } from '../../services/sheet';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.scss'
})
export class Form {
  form;
  submitting = false;
  message = '';
  gridCells = Array(16);

  constructor(
    private fb: FormBuilder,
    private gs: GoogleSheetService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      husband_father_name: [''],
      mother_name: [''],
      birth_date: [''],
      time: [''],
      place_of_birth: [''],
      native_place: [''],
      address: [''],
      gender: [''],
      occupation: [''],
      notes: [''],
      grakaNilai: [''],
      amsam: ['']
    });
  }

  submit() {
    if (this.form.invalid) {
      this.message = 'பூர்த்தி செய்யவும்: பெயர் الزرूरी';
      return;
    }
    this.submitting = true;
    this.gs.submitForm(this.form.value).subscribe({
      next: (res: { status: string }) => {
        console.log(res)
        this.submitting = false;
        if (res?.status === 'success') {
          this.message = 'Saved successfully';
          this.form.reset();
        } else {
          this.message = 'Saved (response unknown)';
        }
      },
      error: (err: any) => {
        console.error(err);
        this.submitting = false;
        this.message = 'Error saving data. Check Apps Script deployment and URL.';
      }
    });
  }
  goToList() {
  this.router.navigate(['/list']);
}
}

