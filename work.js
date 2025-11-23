// Завдання 1
let user = {
    name: "Lev",
    hobby: "football",
    premium: true
};
  
  user.mood = "happy";
  user.hobby = "skydiving";
  user.premium = false;
  
  for (const key of Object.keys(user)) {
    console.log(`${key}: ${user[key]}`);
}

// Завдання 2
function countProps(obj) {
    return Object.keys(obj).length;
  }

let user2 = {
    name: "Lev",
    age: 11,
    hobby: "PS5"
}
console.log(countProps(user2));

// Завдання 3
function topEmployee(employees) {
    let maxTasks = -Infinity
    let bestEmployee = ''
    for (let name in employees) {
      if (employees[name] > maxTasks) {
        maxTasks = employees[name]
        bestEmployee = name
      }
    }
    return bestEmployee
  }
  
  const team = {
    "Лев": 5,
    "Еміль": 8,
    "Даша": 3,
    "Влад": 4
  }
  
  console.log(topEmployee(team))
  
// Завдання 4
  function countTotalSalary(employees) {
    let total = 0
    for (let name in employees) {
      total += employees[name]
    }
    return total
  }
  
  const salaries = {
    "Лев": 5300,
    "Еміль": 8500,
    "Даша": 4000,
    "Влад": 4700
  }
  
  console.log(countTotalSalary(salaries))

// Завдання 5
  function getAllPropValues(arr, prop) {
    let values = []
    for (let obj of arr) {
      if (prop in obj) {
        values.push(obj[prop])
      }
    }
    return values
  }
  
  const products = [
    { name: "apple", price: 10, quantity: 5 },
    { name: "banana", price: 7, quantity: 10 },
    { name: "orange", price: 12, quantity: 4 }
  ]
  
  console.log(getAllPropValues(products, "name"))
  console.log(getAllPropValues(products, "price"))
  console.log(getAllPropValues(products, "quantity"))
  
// Завдання 6
  function calculateTotalPrice(allProducts, productName) {
    let total = 0
    for (let product of allProducts) {
      if (product.name === productName) {
        total += product.price * product.quantity
      }
    }
    return total
  }
  
  console.log(calculateTotalPrice(products, "apple"))
  console.log(calculateTotalPrice(products, "banana"))
  console.log(calculateTotalPrice(products, "orange"))
  
