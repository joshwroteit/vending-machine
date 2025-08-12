import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: string;
  name: string;
  price: number;
  src: string;
  stock: number;
}

interface MoneyDenomination {
  value: number;
  label: string;
  count: number;
}

@Component({
  selector: 'app-vending-machine',
  imports: [CommonModule],
  templateUrl: './vending-machine.html',
  styles: [`
    .vending-machine {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      font-family: 'Arial', sans-serif;
    }

    .machine-header {
      text-align: center;
      margin-bottom: 20px;
    }

    .machine-header h1 {
      color: white;
      margin: 0 0 15px 0;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }

    .display {
      background: #1a1a1a;
      color: #00ff00;
      padding: 15px;
      border-radius: 8px;
      font-family: 'Courier New', monospace;
      font-size: 16px;
      min-height: 60px;
    }

    .balance {
      font-weight: bold;
      margin-bottom: 5px;
    }

    .message {
      font-size: 14px;
    }

    .message.success {
      color: #00ff00;
    }

    .message.error {
      color: #ff4444;
    }

    .message.warning {
      color: #ffaa00;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }

    .product-slot {
      background: white;
      border-radius: 10px;
      padding: 15px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 3px solid transparent;
      position: relative;
    }

    .product-slot:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .product-slot.selected {
      border-color: #4CAF50;
      background: #f0f8f0;
    }

    .product-slot.out-of-stock {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .product-slot.out-of-stock::after {
      content: 'OUT OF STOCK';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 0, 0, 0.9);
      color: white;
      padding: 5px 10px;
      border-radius: 5px;
      font-weight: bold;
      font-size: 12px;
    }

    .product-image {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: 5px;
      margin-bottom: 10px;
    }

    .product-info {
      margin-bottom: 10px;
    }

    .product-name {
      font-weight: bold;
      margin-bottom: 5px;
      color: #333;
    }

    .product-price {
      color: #2196F3;
      font-weight: bold;
      font-size: 18px;
    }

    .stock-info {
      font-size: 12px;
      color: #666;
      margin-top: 5px;
    }

    .product-code {
      background: #333;
      color: white;
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 12px;
      display: inline-block;
    }

    .controls-section {
      background: rgba(255,255,255,0.1);
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 20px;
    }

    .money-insertion {
      margin-bottom: 20px;
    }

    .money-insertion h3 {
      color: white;
      margin-bottom: 15px;
    }

    .money-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .money-btn {
      background: #4CAF50;
      color: white;
      border: none;
      padding: 10px 15px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      transition: background 0.3s ease;
    }

    .money-btn:hover {
      background: #45a049;
    }

    .action-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .purchase-btn, .return-btn, .restock-btn {
      padding: 12px 20px;
      border: none;
      border-radius: 8px;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .purchase-btn {
      background: #2196F3;
      color: white;
      flex-grow: 1;
    }

    .purchase-btn:hover:not(:disabled) {
      background: #1976D2;
    }

    .purchase-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .return-btn {
      background: #FF9800;
      color: white;
    }

    .return-btn:hover:not(:disabled) {
      background: #F57C00;
    }

    .return-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .restock-btn {
      background: #9C27B0;
      color: white;
    }

    .restock-btn:hover {
      background: #7B1FA2;
    }

    .dispensed-area, .change-return {
      background: rgba(255,255,255,0.95);
      border-radius: 10px;
      padding: 15px;
      margin-bottom: 15px;
    }

    .dispensed-area h3, .change-return h3 {
      margin-top: 0;
      color: #333;
    }

    .dispensed-items, .change-items {
      margin-bottom: 10px;
    }

    .dispensed-item, .change-item {
      background: #f0f0f0;
      padding: 5px 10px;
      margin: 5px 0;
      border-radius: 5px;
    }

    .collect-btn, .collect-change-btn {
      background: #4CAF50;
      color: white;
      border: none;
      padding: 8px 15px;
      border-radius: 5px;
      cursor: pointer;
    }

    .collect-btn:hover, .collect-change-btn:hover {
      background: #45a049;
    }

    @media (max-width: 600px) {
      .vending-machine {
        padding: 15px;
      }

      .products-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .action-buttons {
        flex-direction: column;
      }

      .money-buttons {
        justify-content: center;
      }
    }
  `]
})
export class VendingMachineComponent {
  products: Product[] = [
    { id: 'A1', name: 'Coca Cola', price: 1.50, src: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 5 },
    { id: 'A2', name: 'Pepsi', price: 1.50, src:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=1229&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 3 },
    { id: 'A3', name: 'Water', price: 1.00, src: 'https://images.unsplash.com/photo-1638688569176-5b6db19f9d2a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 8 },
    { id: 'B1', name: 'Chips', price: 2.00, src: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 4 },
    { id: 'B2', name: 'Chocolate', price: 2.50, src: 'https://images.unsplash.com/photo-1620693691447-c2c3430da220?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 6 },
    { id: 'B3', name: 'Cookies', price: 1.75, src: 'https://plus.unsplash.com/premium_photo-1667621220861-5f297728dd39?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 2 },
    { id: 'C1', name: 'Energy Drink', price: 3.00, src: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 3 },
    { id: 'C2', name: 'Coffee', price: 2.25, src: 'https://images.unsplash.com/photo-1627261581533-f2357c73c4d0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', stock: 0 },
  ];

  denominations: MoneyDenomination[] = [
    { value: 0.25, label: '$0.25', count: 0 },
    { value: 0.50, label: '$0.50', count: 0 },
    { value: 1.00, label: '$1.00', count: 0 },
    { value: 5.00, label: '$5.00', count: 0 },
    { value: 10.00, label: '$10.00', count: 0 },
    { value: 20.00, label: '$20.00', count: 0 }
  ];

  insertedMoney: number = 0;
  selectedProduct: Product | null = null;
  message: string = 'Select a product and insert money';
  messageType: string = '';
  dispensedItems: Product[] = [];
  returnedChange: MoneyDenomination[] = [];

  selectProduct(product: Product): void {
    if (product.stock === 0) {
      this.setMessage('This product is out of stock', 'error');
      return;
    }

    this.selectedProduct = product;
    this.setMessage(`Selected: ${product.name} - $${product.price.toFixed(2)}`, 'success');
  }

  insertMoney(amount: number): void {
    this.insertedMoney += amount;
    this.setMessage(`Inserted $${amount.toFixed(2)}. Total: $${this.insertedMoney.toFixed(2)}`, 'success');
  }

  canPurchase(): boolean {
    return this.selectedProduct !== null &&
           this.selectedProduct.stock > 0 &&
           this.insertedMoney >= this.selectedProduct.price;
  }

  purchaseProduct(): void {
    if (!this.canPurchase() || !this.selectedProduct) {
      return;
    }

    const product = this.selectedProduct;
    const change = this.insertedMoney - product.price;

    // Update stock
    product.stock--;

    // Add to dispensed items
    this.dispensedItems.push({ ...product });

    // Calculate change
    if (change > 0) {
      this.calculateChange(change);
    }

    // Reset state
    this.insertedMoney = 0;
    this.selectedProduct = null;
    this.setMessage(`Dispensed: ${product.name}. Enjoy!`, 'success');
  }

  calculateChange(changeAmount: number): void {
    this.returnedChange = [];
    let remainingChange = Math.round(changeAmount * 100) / 100; // Handle floating point precision

    // Sort denominations in descending order for change calculation
    const sortedDenominations = [...this.denominations].sort((a, b) => b.value - a.value);

    for (const denomination of sortedDenominations) {
      if (remainingChange >= denomination.value) {
        const count = Math.floor(remainingChange / denomination.value);
        this.returnedChange.push({
          value: denomination.value,
          label: denomination.label,
          count: count
        });
        remainingChange = Math.round((remainingChange - (count * denomination.value)) * 100) / 100;
      }
    }
  }

  returnMoney(): void {
    if (this.insertedMoney > 0) {
      this.calculateChange(this.insertedMoney);
      this.setMessage(`Returned $${this.insertedMoney.toFixed(2)}`, 'warning');
      this.insertedMoney = 0;
      this.selectedProduct = null;
    }
  }

  restockAll(): void {
    this.products.forEach(product => {
      product.stock = Math.max(5, product.stock + 3);
    });
    this.setMessage('All products restocked!', 'success');
  }

  collectItems(): void {
    this.dispensedItems = [];
    this.setMessage('Items collected!', 'success');
  }

  collectChange(): void {
    this.returnedChange = [];
    this.setMessage('Change collected!', 'success');
  }

  private setMessage(message: string, type: string = ''): void {
    this.message = message;
    this.messageType = type;
  }
}
