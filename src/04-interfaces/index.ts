console.log('\n--- Interfaces ---');

// Interface — like PHP interface but describes shape of any object, not just classes

// 1. Object shape interface — no PHP equivalent (PHP interfaces only target classes)
interface Address {
  street: string;
  city: string;
  postcode: string;
}

const address: Address = { street: '1 High St', city: 'London', postcode: 'E1 6RF' };
console.log('address:', address);

// 2. Class interface — directly equivalent to PHP interface
interface Printable {
  print(): void;
}

interface Serializable {
  serialize(): string;
}

// Extending interfaces — like PHP: interface A extends B, C
interface AppDocument extends Printable, Serializable {
  title: string;
  content: string;
}

// Implementing interface — identical to PHP: class X implements Y
class Invoice implements AppDocument {
  title: string;
  content: string;

  constructor(title: string, content: string) {
    this.title = title;
    this.content = content;
  }

  print(): void {
    console.log(`Invoice: ${this.title}`);
  }

  serialize(): string {
    return JSON.stringify({ title: this.title, content: this.content });
  }
}

const invoice = new Invoice('INV-001', 'Order for tiles');
invoice.print();
console.log('serialized:', invoice.serialize());

// 3. Function interface — no direct PHP equivalent
interface Formatter {
  (value: string, upper: boolean): string;
}

const fmt: Formatter = (value, upper) => upper ? value.toUpperCase() : value.toLowerCase();
console.log('formatter:', fmt('Hello World', true));

// 4. Interface vs Type alias — both work for object shapes, prefer interface for classes
// Use `type` for unions/primitives, `interface` for object shapes and classes
type Point = { x: number; y: number };       // fine for simple shapes
interface Rectangle {                          // preferred when extendable
  topLeft: Point;
  width: number;
  height: number;
  area(): number;
}

class Rect implements Rectangle {
  topLeft: Point;
  width: number;
  height: number;

  constructor(topLeft: Point, width: number, height: number) {
    this.topLeft = topLeft;
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }
}

const rect = new Rect({ x: 0, y: 0 }, 10, 5);
console.log(`rectangle area: ${rect.area()}`);
