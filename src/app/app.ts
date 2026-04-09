import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // IMPORTANT
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  itemForm: FormGroup;
  items: any[] = [];

  constructor(private fb: FormBuilder) {
    this.itemForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  addItem() {
    if (this.itemForm.valid) {
      const newItem = this.itemForm.value;

      console.log("Item Added:", newItem); // debug (optional)

      this.items.push(newItem); // 👈 THIS ADDS ITEM

      this.itemForm.reset(); // reset form
    }
  }
}