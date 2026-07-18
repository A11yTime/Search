import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

interface Product {
  id: number;
  name: string;
}

@Component({
  selector: 'app-search-dropdown',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search-dropdown.component.html',
  styleUrl: './search-dropdown.component.css',
})
export class SearchDropdownComponent {
  searchControl = new FormControl('');

  products: Product[] = [
    { id: 1, name: 'Laptop' },
    { id: 2, name: 'Phone' },
    { id: 3, name: 'Keyboard' },
    { id: 4, name: 'Monitor' },
    { id: 5, name: 'Mouse' },
    { id: 6, name: 'Tablet' },
    { id: 7, name: 'Headphones' },
    { id: 8, name: 'Webcam' },
    { id: 9, name: 'Printer' },
    { id: 10, name: 'Scanner' },
    { id: 11, name: 'Smart Watch' },
    { id: 12, name: 'External Hard Drive' },
    { id: 13, name: 'USB Cable' },
    { id: 14, name: 'Wireless Charger' },
    { id: 15, name: 'Bluetooth Speaker' },
    { id: 16, name: 'Graphics Card' },
    { id: 17, name: 'RAM Memory' },
    { id: 18, name: 'SSD Drive' },
    { id: 19, name: 'Gaming Controller' },
    { id: 20, name: 'Microphone' },
  ];

  suggestions: Product[] = [];
  showDropdown = false;
  activeIndex = -1;
  selectedValue = '';
  searchStatus = '';

  constructor() {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.filterProducts(value ?? '');
      });
  }

  filterProducts(value: string) {
    const text = value.toLowerCase().trim();

    this.activeIndex = -1;

    if (!text) {
      this.suggestions = [];
      this.showDropdown = false;
      this.searchStatus = '';
      this.selectedValue = '';
      return;
    }

    this.suggestions = this.products.filter((product) =>
      product.name.toLowerCase().includes(text),
    );

    this.showDropdown = true;
    this.activeIndex = this.suggestions.length > 0 ? 0 : -1;
  }

  selectedProduct(product: Product) {
    this.searchControl.setValue(product.name, {
      emitEvent: false,
    });

    this.showDropdown = false;
    this.activeIndex = -1;
    this.selectedValue = product.name;
    this.searchStatus = `You selected: ${product.name}`;
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.showDropdown = false;
      this.activeIndex = -1;
      return;
    }

    if (this.suggestions.length === 0) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.showDropdown = true;
        this.activeIndex =
          this.activeIndex < this.suggestions.length - 1
            ? this.activeIndex + 1
            : 0;
        break;

      case 'ArrowUp':
        event.preventDefault();
        this.showDropdown = true;
        this.activeIndex =
          this.activeIndex > 0
            ? this.activeIndex - 1
            : this.suggestions.length - 1;
        break;

      case 'Enter':
        if (this.activeIndex >= 0) {
          event.preventDefault();
          this.selectedProduct(this.suggestions[this.activeIndex]);
        }
        break;

      case 'Escape':
        this.showDropdown = false;
        this.activeIndex = -1;
        this.selectedValue = '';
        break;
    }
  }

  closeDropdown() {
    setTimeout(() => {
      this.showDropdown = false;
      this.activeIndex = -1;
    }, 200);
  }

  clearSearch() {
    this.searchControl.setValue('');
    this.suggestions = [];
    this.showDropdown = false;
    this.activeIndex = -1;
    this.selectedValue = '';
    this.searchStatus = '';

    document.getElementById('search-input')?.focus();
  }
}
