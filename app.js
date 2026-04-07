const data = new Date();
const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const diaSemana = diasSemana[data.getDay()];

const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const mes = meses[data.getMonth()];

const dia = String(data.getDate()).padStart(2, '0');
const ano = data.getFullYear();
const dataAtual = `${diaSemana}, ${dia} de ${mes} de ${ano}`;

const dataElement = document.querySelector('.data-atual');
const dataElement2 = document.querySelector('.mes-ano');
dataElement.textContent = `${dataAtual}`;
dataElement2.textContent = `${mes} ${ano}`;