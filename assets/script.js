const input = document.querySelector('#numberInput');
const button = document.querySelector('#calculateButton');
const result = document.querySelector('#result');
const numberDisplay = document.querySelector('#numberDisplay');
const resultContainer = document.querySelector('#resultado_tabuada_container');

button.addEventListener('click', () => {
  const number = parseInt(input.value, 10);
  numberDisplay.textContent = number;
  if (number <= 0 || number > 10) {
    alert('Por favor, insira um número entre 1 e 10.');
    return;
  }
  if (isNaN(number)) {
    alert('Por favor, insira um número válido.');
    return;
  }
  const tabuada = calculaTabuada(number);
  resultContainer.style.display = 'block';
  input.value = '';
  result.innerHTML = tabuada;
});

function calculaTabuada(number) {
  let resultado = '';
  for (let i = 1; i <= 10; i++) {
    resultado += `<p>${number} x ${i} = ${number * i}</p>`;
  }
  return resultado;
}