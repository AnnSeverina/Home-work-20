// Завдання 1. Інформація про курс

const course = {
  title: 'JavaScript Pro',
  teacher: 'Michael Scofield',
  students: ['Elena', 'Daniel', 'Mark'],
  isActive: true,
  details: {
    duration: '3 months',
    level: 'Advanced',
    format: 'Online',
  },
};

console.log(course.title);
console.log(course.teacher);

console.log(course.details.duration);
console.log(course['details']['duration']);

course.students.push('Sofia', 'Alex');
console.log(course.students);

course.isActive = false;
console.log(course.isActive);

course.price = 5000;
console.log(course.price);

course.details.startDate = '01.02.2027';
console.log(course.details.startDate);

delete course.details.format;
console.log(course.details);

// Завдання 2. Об'єкт користувача

const name = 'Alina';
const age = 25;
const city = 'Batumi';
const email = '123456789@gmail.com';

const user = {
  name,
  age,
  city,
  email,
  getInfo() {
    return `${this.name} is ${this.age} years old and lives in ${this.city}.`;
  },
};

console.log(user.getInfo());

// Завдання 3. Управління замовленням

const order = {
  id: 101,
  customer: 'John',
  products: [
    { name: 'Laptop', price: 1200, quantity: 1 },
    { name: 'Mouse', price: 30, quantity: 2 },
    { name: 'Keyboard', price: 80, quantity: 1 },
  ],
  status: 'pending',
  addProduct(name, price, quantity) {
    this.products.push({ name, price, quantity });
  },
  changeStatus(newStatus) {
    this.status = newStatus;
  },

  getTotalPrice() {
    let sum = 0;

    for (const product of this.products) {
      sum += product.price * product.quantity;
    }
    return sum;
  },
};

order.addProduct('Phone', 800, 3);
console.log(order.products);

order.changeStatus('Done');
console.log(order.status);

console.log(order.getTotalPrice());

// Завдання 4. Перебір властивостей об'єкта

const employee = {
  firstName: 'Anna',
  lastName: 'Smith',
  position: 'Developer',
  salary: 3000,
  department: 'IT',
};

for (const key in employee) {
  console.log(key);
}

for (const key in employee) {
  console.log(employee[key]);
}

console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));

// Завдання 5. Власні та успадковані властивості

const vehicle = {
  wheels: 4,
  fuel: 'petrol',
  maxSpeed: 200,
};

const car = Object.create(vehicle);
car.brand = 'BMW';
car.model = 'X5';

for (const key in car) {
  console.log(key);
}

for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(key);
  }
}

console.log(car.hasOwnProperty('wheels'));

// Завдання 6. Налаштування властивостей об'єкта

const account = {
  username: 'developer',
  balance: 1500,
};

Object.defineProperty(account, 'role', {
  value: 'admin',
  writable: false,
  configurable: false,
  enumerable: false,
});

console.log(account);
console.log(Object.keys(account));

// account.role = 'sysadmin'; // error
// console.log(account.role);

// delete account.role; // error
// console.log(account.role);

console.log(Object.getOwnPropertyDescriptors(account));
