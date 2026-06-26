let valor ,taxas , tdias ,prestacao: number;

console.log("informe o valor da prestacao: ");
valor = 200;
console.log(`valor inserido: R${valor.toFixed(2)}`);

console.log("informe o valor da taxa de juros: ");
taxa = 2;
console.log(`taxa inserida: ${taxa}%`);

console.log("informe quantos dias de atraso: ");
tdias = 10;
console.log(`dias de traso: ${tdias}`);

prestacao = valor + (valor * (taxa/ 100)* tdias);
console.log(`o valor da prestacacao com juros é R${prestacao.toFixed(2)}`);


