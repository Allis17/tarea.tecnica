//1. Serie de Fibonacci de un objeto número
let objeto = { numero: 8 };
let n = objeto.numero;
let fibonacci = [0, 1];

for (let i = 2; i < n; i++) {
  let nuevo = fibonacci[i - 1] + fibonacci[i - 2];
  fibonacci.push(nuevo);
}
console.log(`Serie de Fibonacci (${n} términos): ${fibonacci.join(", ")}`);

//2. Divisores de un número (objeto)
let objet = { numero: 12 };
let nu = objet.numero;
let divisores = ""; 

for (let i = 1; i <= n; i++) {
  if (n % i === 0) {
    divisores += i + ", ";
  }
}
divisores = divisores.slice(0, -2);
console.log(`Divisores de ${nu}: ${divisores}`);

//3. Suma de los divisores de un número

let objeto2 = { numero: 12 };
let ne = objeto2.numero;
let suma = 0;

for (let i = 1; i <= ne; i++) {
  if (ne % i === 0) {
    suma += i; 
  }
}
console.log(`Suma de divisores: ${suma}`);

//4. Verificar si el número de un objeto es perfecto
let objeto4 = { numero: 6 };
let num = objeto4.numero;
let sum = 0;

for (let i = 1; i < n; i++) { 
  if (n % i === 0) {
    sum += i;
  }
}
if (sum === num) {
  console.log(`El número ${num} es perfecto.`);
} else {
  console.log(`El número ${num} no es perfecto.`);
}

//5. Verificar si el número es primo
let objeto5 = { numero: 11 };
let nume = objeto5.numero;
let esPrimo = true;

for (let i = 2; i < nume; i++) {
  if (nume % i === 0) {
    esPrimo = false;
    break;
  }
}
console.log(`El número ${nume} ${esPrimo ? "es primo" : "no es primo"}.`);

//6. Invertir los dígitos de un número
let objeto6 = { numero: 1234 };
let nm = objeto6.numero;
let invertido = 0;

while (nm > 0) {
  let digito = nm % 10;        
  invertido = invertido * 10 + digito; 
  nm = Math.floor(nm / 10);       
}

console.log(`Número invertido: ${invertido}`);

//7. Contar dígitos de un número
let objeto7 = { numero: 9876 };
let nmu = objeto7.numero;
let contador = 0;

while (nmu > 0) {
  nmu = Math.floor(nmu / 10); 
  contador++;             
}
console.log(`El número ${objeto7.numero} tiene ${contador} dígitos.`);

//8. Factorial de un número
let objeto8 = { numero: 5 };
let nmr = objeto8.numero;
let fact = 1;

for (let i = 1; i <= nmr; i++) {
  fact = fact * i;
}
console.log(`Factorial de ${nmr} = ${fact}`);

//9. Sumas sucesivas
let objeto9 = { numero: 3, veces: 4 };
let nmo = objeto9.numero;
let veces = objeto9.veces;
let resultado = 0;

for (let i = 1; i <= veces; i++) {
  resultado += nmo;
}

console.log(`Resultado: ${resultado}`);

//10. Restas sucesivas
let objeto10 = { numero: 15, numero2: 4 };
let n0 = objeto10.numero;
let resta = objeto10.numero2;

while (n0 - resta > 0) { 
  n0 = n0 - resta;
}

console.log(`Resultado final: ${n0}`);

// 1. Serie de Fibonacci para varios objetos
function fibonacciObjetos(numeros) {
  return numeros.map(obj => {
    let n = obj.numero;
    let a = 0, b = 1, serie = [];
    for (let i = 0; i < n; i++) {
      serie.push(a);
      [a, b] = [b, a + b];
    }
    return `${n} → ${serie.join(", ")}`;
  });
}

// 2. Divisores de varios objetos
function divisoresObjetos(numeros) {
  return numeros.map(obj => {
    let n = obj.numero;
    let divisores = [];
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) divisores.push(i);
    }
    return `${n} → ${divisores.join(", ")}`;
  });
}

// 3. Suma de divisores de varios objetos
function sumaDivisoresObjetos(numeros) {
  return numeros.map(obj => {
    let n = obj.numero;
    let suma = 0;
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) suma += i;
    }
    return `${n} → ${suma}`;
  });
}

// 4. Detectar números perfectos
function numerosPerfectos(numeros) {
  let perfectos = [];
  for (let obj of numeros) {
    let n = obj.numero;
    let suma = 0;
    for (let i = 1; i < n; i++) {
      if (n % i === 0) suma += i;
    }
    if (suma === n) perfectos.push(n);
  }
  return `Números perfectos: ${perfectos.join(", ")}`;
}

// 5. Números primos en una lista de objetos
function primosObjetos(numeros) {
  let primos = [];
  for (let obj of numeros) {
    let n = obj.numero;
    let divisores = 0;
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) divisores++;
    }
    if (divisores === 2) primos.push(n);
  }
  return `Primos: ${primos.join(", ")}`;
}

// 6. Invertir los números de varios objetos
function invertirObjetos(numeros) {
  return numeros.map(obj => {
    let n = obj.numero.toString();
    let invertido = parseInt(n.split("").reverse().join(""));
    return `${obj.numero} → ${invertido}`;
  });
}

// 7. Contar dígitos de varios objetos
function contarDigitosObjetos(numeros) {
  return numeros.map(obj => {
    let n = obj.numero;
    let digitos = n.toString().length;
    return `${n} → ${digitos} dígitos`;
  });
}

// 8. Factorial de varios objetos
function factorialObjetos(numeros) {
  return numeros.map(obj => {
    let n = obj.numero;
    let fact = 1;
    for (let i = 1; i <= n; i++) {
      fact *= i;
    }
    return `${n}! = ${fact}`;
  });
}

// 9. Sumas sucesivas en varios objetos
function sumasSucesivasObjetos(numeros) {
  return numeros.map(obj => {
    let resultado = obj.numero * obj.veces;
    return `${obj.numero} × ${obj.veces} = ${resultado}`;
  });
}

// 10. Restas sucesivas en varios objetos
function restasSucesivasObjetos(numeros) {
  return numeros.map(obj => {
    let { numero, numero2 } = obj;
    let contador = 0;
    while (numero >= numero2) {
      numero -= numero2;
      contador++;
    }
    return `${obj.numero} → ${contador}`;
  });
}
