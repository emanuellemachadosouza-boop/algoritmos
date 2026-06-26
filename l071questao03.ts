let a: number[] = [1,2,3,4,5] 
let soma: number = 0;

for(let i = 0; i < a.length; i++) {
    if(a[i] % 2 === 1) {
    soma += a[i]; // soma = soma +a[i]
    } 
} 

console.log(`somatório: ${soma}`);