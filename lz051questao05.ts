let num : number;
let cont: number = 1 ; 

console.log("informe um número");
num = 2; // resposta do usuário
console.log(`valor inserido foi:${num}`);

while ( cont <=10 ) {
    console.log(`${num} . ${cont} = ${num * cont}`);
    cont ++; // é o mesmo que cont = cont + 1
    } 