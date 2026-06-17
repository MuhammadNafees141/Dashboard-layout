const fs = require('fs');
const path = require('path');

const firstNames = ['James','Mary','John','Patricia','Robert','Jennifer','Michael','Linda','William','Elizabeth','David','Barbara','Richard','Susan','Joseph','Jessica','Thomas','Sarah','Charles','Karen'];
const lastNames = ['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez','Hernandez','Lopez','Gonzalez','Wilson','Anderson','Thomas','Taylor','Moore','Jackson','Martin'];
const regions = ['North','South','East','West'];
const statuses = ['Active','Inactive','Pending'];

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function generateCustomers(count) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.now() - Math.floor(Math.random() * 10000000000));
    const statusRand = Math.random();
    const status = statusRand > 0.3 ? 'Active' : statusRand > 0.1 ? 'Pending' : 'Inactive';
    return {
      id: `CUS-${String(i + 1).padStart(4, '0')}`,
      name: `${pick(firstNames)} ${pick(lastNames)}`,
      revenue: rand(100, 5000),
      orders: rand(1, 50),
      status,
      region: pick(regions),
      lastActive: date.toISOString().split('T')[0],
    };
  });
}

const db = {
  kpis: [
    { id: 'revenue', title: 'Total Revenue', value: 2847293, format: 'currency', trend: 18.2, sparkline: [
      { date: 'Mon', value: 42000 }, { date: 'Tue', value: 48000 }, { date: 'Wed', value: 45000 },
      { date: 'Thu', value: 52000 }, { date: 'Fri', value: 58000 }, { date: 'Sat', value: 65000 },
      { date: 'Sun', value: 61000 }
    ]},
    { id: 'customers', title: 'Total Customers', value: 14830, format: 'number', trend: 12.5, sparkline: [
      { date: 'Mon', value: 120 }, { date: 'Tue', value: 135 }, { date: 'Wed', value: 125 },
      { date: 'Thu', value: 145 }, { date: 'Fri', value: 160 }, { date: 'Sat', value: 180 },
      { date: 'Sun', value: 170 }
    ]},
    { id: 'orders', title: 'Total Orders', value: 8492, format: 'number', trend: 9.1, sparkline: [
      { date: 'Mon', value: 85 }, { date: 'Tue', value: 92 }, { date: 'Wed', value: 88 },
      { date: 'Thu', value: 105 }, { date: 'Fri', value: 115 }, { date: 'Sat', value: 130 },
      { date: 'Sun', value: 125 }
    ]},
    { id: 'growth', title: 'Monthly Growth', value: 23.6, format: 'percentage', trend: 4.3, sparkline: [
      { date: 'Mon', value: 20 }, { date: 'Tue', value: 21 }, { date: 'Wed', value: 22 },
      { date: 'Thu', value: 22.5 }, { date: 'Fri', value: 23 }, { date: 'Sat', value: 23.5 },
      { date: 'Sun', value: 23.6 }
    ]},
    { id: 'conversion', title: 'Conversion Rate', value: 3.84, format: 'percentage', trend: -0.5, sparkline: [
      { date: 'Mon', value: 4.2 }, { date: 'Tue', value: 4.1 }, { date: 'Wed', value: 4.0 },
      { date: 'Thu', value: 3.9 }, { date: 'Fri', value: 3.95 }, { date: 'Sat', value: 3.85 },
      { date: 'Sun', value: 3.84 }
    ]},
  ],
  charts: {
    revenue: [
      { month: 'Jan', thisYear: 125000, lastYear: 105000 },
      { month: 'Feb', thisYear: 145000, lastYear: 115000 },
      { month: 'Mar', thisYear: 165000, lastYear: 135000 },
      { month: 'Apr', thisYear: 155000, lastYear: 145000 },
      { month: 'May', thisYear: 185000, lastYear: 155000 },
      { month: 'Jun', thisYear: 215000, lastYear: 175000 },
      { month: 'Jul', thisYear: 245000, lastYear: 195000 },
      { month: 'Aug', thisYear: 225000, lastYear: 205000 },
      { month: 'Sep', thisYear: 255000, lastYear: 215000 },
      { month: 'Oct', thisYear: 285000, lastYear: 235000 },
      { month: 'Nov', thisYear: 315000, lastYear: 255000 },
      { month: 'Dec', thisYear: 345000, lastYear: 285000 },
    ],
    sales: [
      { quarter: 'Q1', online: 45000, inStore: 35000, mobile: 25000 },
      { quarter: 'Q2', online: 55000, inStore: 40000, mobile: 35000 },
      { quarter: 'Q3', online: 75000, inStore: 45000, mobile: 55000 },
      { quarter: 'Q4', online: 95000, inStore: 60000, mobile: 85000 },
    ],
    growth: [
      { month: 'Jul', new: 450, returning: 850 },
      { month: 'Aug', new: 520, returning: 920 },
      { month: 'Sep', new: 610, returning: 1050 },
      { month: 'Oct', new: 750, returning: 1200 },
      { month: 'Nov', new: 890, returning: 1450 },
      { month: 'Dec', new: 1150, returning: 1850 },
    ],
    categories: [
      { name: 'Electronics', value: 45, color: '#7C3AED' },
      { name: 'Apparel', value: 25, color: '#0D9488' },
      { name: 'Home', value: 15, color: '#F97316' },
      { name: 'Beauty', value: 10, color: '#3B82F6' },
      { name: 'Other', value: 5, color: '#64748B' },
    ],
  },
  customers: generateCustomers(85),
};

const outputPath = path.join(__dirname, '..', 'db.json');
fs.writeFileSync(outputPath, JSON.stringify(db, null, 2));
console.log(`db.json generated with ${db.customers.length} customers`);
