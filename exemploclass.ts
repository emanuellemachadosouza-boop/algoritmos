class Pessoa {
nome : string;
idade: number;

constructor(nome:string, idade: number) {
this.nome = nome;
this.idade = idade;
  }
    apresentar(): void {
console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade}anos.`);

  } 
}
// Isntanciando um objeto da classe pessoa 
let pessoa1 = new Pessoa("joão", 25);
pessoa1.apresentar();
// saída: ola, meu nome é joao e eu tenho 25 anos .