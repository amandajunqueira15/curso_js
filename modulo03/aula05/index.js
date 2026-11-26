// Aula 04 - If, else if e else - parte 2

const numero = 10;
// const numero = 5;

// if (numero >= 0 && numero <= 5) {
//   console.log('Sim, o número é maior ou igual a zero.');
//   console.log('O número está entre 0 e 5.');
// } else {
//   console.log('O número NÃO está entre 0 e 5.');
// }

// console.log('O número NÃO está entre 0 e 5.');

// if (numero >= 0 && numero <= 5) {
//   console.log('O número está entre 0 e 5.');
// } else if (numero >= 6 && numero <= 8) {
//   console.log('O número está entre 6 e 8.');
// } else if (numero >= 9 && numero <= 11) {
//   console.log('O número está entre 9 e 11.');
// } else {
//   console.log('O número NÃO está entre 0 e 11.');
// }

// if (numero >= 0 && numero <= 5) {
//   console.log('O número está entre 0 e 5.');
// } else if (numero >= 6 && numero <= 8) {
//   console.log('O número está entre 6 e 8.');
// } else if (1 === 1) {
//   //? verdadeiro (só essa condição verdadeira será executada)
//   console.log('LITERAL');
// } else if (numero >= 9 && numero <= 11) {
//   //? verdadeiro
//   console.log('O número está entre 9 e 11.');
// } else {
//   console.log('O número NÃO está entre 0 e 11.');
// }

// console.log('...Aqui vem o resto do código.');

if (1 === 1) {
  console.log('LITERAL');
}

if (numero >= 0 && numero <= 5) {
  console.log('O número está entre 0 e 5.');
} else if (numero >= 6 && numero <= 8) {
  console.log('O número está entre 6 e 8.');
} else if (numero >= 9 && numero <= 11) {
  //? verdadeiro
  console.log('O número está entre 9 e 11.');
} else {
  console.log('O número NÃO está entre 0 e 11.');
}
