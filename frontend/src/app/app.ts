import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product, ProductService } from './product-service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Docker Lab');
  products = signal<Product[]>([]);
  private readonly productService = inject(ProductService);

   ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.productService.getProducts()
      .subscribe(products => {
        this.products.set(products);
      });
  }

}
