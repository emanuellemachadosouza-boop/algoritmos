let cont: number = 1;
let acum: number = 0;

do{
    acum = acum + cont;
    cont = cont + 1;
    } while ( cont <=5 );

    console.log(`A soma dos primeiros números inteiros de 1 a 5 é ${acum}`);