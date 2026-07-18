import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchDropdownComponent } from './search-dropdown.component';

describe('SearchDropdownComponent', () => {
  let component: SearchDropdownComponent;
  let fixture: ComponentFixture<SearchDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchDropdownComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should activate the first suggestion when the dropdown opens', () => {
    component.filterProducts('lap');

    expect(component.showDropdown).toBeTrue();
    expect(component.activeIndex).toBe(0);
  });

  it('should open the dropdown and move to the first suggestion on ArrowDown', () => {
    component.suggestions = component.products.slice(0, 2);
    component.showDropdown = false;
    component.activeIndex = -1;

    const event = new KeyboardEvent('keydown', {
      key: 'ArrowDown',
    });

    spyOn(event, 'preventDefault');

    component.onKeyDown(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(component.showDropdown).toBeTrue();
    expect(component.activeIndex).toBe(0);
  });

  it('should move to the next suggestion on ArrowDown', () => {
    component.suggestions = component.products.slice(0, 3);
    component.showDropdown = true;
    component.activeIndex = 0;

    component.onKeyDown(
      new KeyboardEvent('keydown', {
        key: 'ArrowDown',
      }),
    );

    expect(component.activeIndex).toBe(1);
  });

  it('should wrap to the last suggestion on ArrowUp', () => {
    component.suggestions = component.products.slice(0, 3);
    component.showDropdown = true;
    component.activeIndex = 0;

    component.onKeyDown(
      new KeyboardEvent('keydown', {
        key: 'ArrowUp',
      }),
    );

    expect(component.activeIndex).toBe(2);
  });

  it('should select the active suggestion when Enter is pressed', () => {
    component.suggestions = component.products.slice(0, 2);
    component.activeIndex = 0;

    spyOn(component, 'selectedProduct');

    component.onKeyDown(
      new KeyboardEvent('keydown', {
        key: 'Enter',
      }),
    );

    expect(component.selectedProduct).toHaveBeenCalledWith(
      component.products[0],
    );
  });

  it('should close dropdown when Escape is pressed', () => {
    component.showDropdown = true;
    component.activeIndex = 1;

    component.onKeyDown(
      new KeyboardEvent('keydown', {
        key: 'Escape',
      }),
    );

    expect(component.showDropdown).toBeFalse();
    expect(component.activeIndex).toBe(-1);
  });
});
