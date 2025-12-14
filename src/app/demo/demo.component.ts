import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { GridModule } from '@progress/kendo-angular-grid';
import { LayoutModule } from '@progress/kendo-angular-layout';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

@Component({
  selector: 'mhr-demo',
  imports: [ButtonsModule, InputsModule, GridModule, LayoutModule],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoComponent {
  protected readonly name = signal('');
  protected readonly email = signal('');

  protected readonly products = signal<Product[]>([
    { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299.99, inStock: true },
    { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: 29.99, inStock: true },
    { id: 3, name: 'USB-C Hub', category: 'Accessories', price: 49.99, inStock: false },
    { id: 4, name: 'Monitor 27"', category: 'Electronics', price: 399.99, inStock: true },
    { id: 5, name: 'Mechanical Keyboard', category: 'Accessories', price: 129.99, inStock: true },
  ]);

  protected onSubmit(): void {
    console.log('Form submitted:', {
      name: this.name(),
      email: this.email(),
    });
  }

  protected onNameChange(value: string): void {
    this.name.set(value);
  }

  protected onEmailChange(value: string): void {
    this.email.set(value);
  }
}