export {};

console.log('\n--- Types ---');

// Primitive types — same as PHP scalar types but declared inline
const name: string = 'Saad';
const age: number = 30;
const isActive: boolean = true;

console.log(`name: ${name}, age: ${age}, active: ${isActive}`);

// Type alias — like PHP: type UserId = int;  (PHP 8.1+ type aliases via typedef)
type UserId = number;
type Email = string;
const userId: UserId = 42;
const email: Email = 'saad@example.com';
console.log(`userId: ${userId}, email: ${email}`);

// Union type — like PHP: int|string
type StringOrNumber = string | number;
function display(value: StringOrNumber): void {
  console.log(`display(${typeof value}): ${value}`);
}
display('hello');
display(99);

// Literal type — only specific values allowed, like PHP enum
type Direction = 'north' | 'south' | 'east' | 'west';
const heading: Direction = 'north';
console.log(`heading: ${heading}`);

// Optional property with ? — like PHP nullable: ?string
type UserProfile = {
  username: string;
  bio?: string;       // optional — may be undefined
  age: number | null; // explicitly nullable
};

const profile: UserProfile = { username: 'saad', age: null };
const profileFull: UserProfile = { username: 'saad', bio: 'Dev', age: 30 };
console.log('profile:', profile);
console.log('profileFull:', profileFull);

// Readonly — prevents reassignment, like PHP readonly properties (8.1+)
type Config = {
  readonly baseUrl: string;
  readonly timeout: number;
};
const config: Config = { baseUrl: 'https://example.com', timeout: 5000 };
// config.baseUrl = 'other'; // TS error: cannot assign to 'baseUrl' — it is read-only
console.log('config:', config);
