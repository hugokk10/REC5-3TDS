let produto1 = "Camiseta";
let preco1 = 59.90;
let promocao1 = true;
let tamanho1 = "M";

let descontoFixo = 10;

let valorFinal = preco1 - descontoFixo;

console.log(`Produto: ${produto1}`);
console.log(`Valor final: R$ ${valorFinal.toFixed(2)}`);

let produtos = [
    "Camiseta",
    "Calça Jeans",
    "Jaqueta",
    "Vestido"
];

console.log("Lista de produtos:");
console.log(produtos);