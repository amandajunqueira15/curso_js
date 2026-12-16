// Capturar evento de submit do formulário
const form = document.querySelector('#formulario');

form.addEventListener('submit', function (evento) {
  evento.preventDefault();
  // console.log('Evento previnido!');
  // setResultado('Olá mundo!');

  const inputPeso = evento.target.querySelector('#peso');
  const inputAltura = evento.target.querySelector('#altura');

  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);

  if (!peso) {
    setResultado('Peso inválido!', false);
    return;
  }

  if (!altura) {
    setResultado('Altura inválida!', false);
    return;
  }

  const imc = getIMC(peso, altura);
  const nivelImc = getNivelImc(imc);

  const mensagem = `Seu IMC é ${imc} (${nivelImc}).`;

  setResultado(mensagem, true);
});

function getNivelImc(imc) {
  const nivel = [
    'Abaixo do peso',
    'Peso normal',
    'Sobrepeso',
    'Obesidade grau 1',
    'Obesidade grau 2',
    'Obesidade grau 3',
  ];

  if (imc >= 39.9) return nivel[5];

  if (imc >= 34.9) return nivel[4];

  if (imc >= 29.9) return nivel[3];

  if (imc >= 24.9) return nivel[2];

  if (imc >= 18.5) return nivel[1];

  if (imc < 18.5) return nivel[0];
}

function getIMC(peso, altura) {
  const imc = peso / altura ** 2;
  return imc.toFixed(2);
}

function criaParagrafo() {
  const paragrafo = document.createElement('p'); // cria um elemento de parágrafo
  paragrafo.classList.add('paragrafo-resultado'); // adiciona a classe paragrafo-resultado no elemento de parágrafo
  return paragrafo;
}

function setResultado(mensagem, isValid) {
  const resultado = document.querySelector('#resultado');
  // resultado.innerHTML = mensagem;
  resultado.innerHTML = '';
  // resultado.appendChild(p); // adiciona o elemento de parágrafo como filho da div resultado

  const paragrafo = criaParagrafo();

  if (isValid) {
    paragrafo.classList.add('paragrafo-resultado');
  } else {
    paragrafo.classList.add('bad');
  }

  paragrafo.innerHTML = mensagem;
  resultado.appendChild(paragrafo);
}
