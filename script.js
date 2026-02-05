const cores = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'brown', 'pink'];
const cores_botao = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'brown', 'pink'];

let botao = document.querySelector('.botao_principal');

function trocar_cor() {
let indice= (Math.floor(Math.random()*8 ))

let cor_escolhida=cores[indice]

document.body.style.background=cor_escolhida
}
function trocar_cor_botao() {
let indice= (Math.floor(Math.random()*8 ))

let cor_escolhida_botao=cores_botao[indice]

botao.style.backgroundColor = cor_escolhida_botao;
}

botao.addEventListener('click', trocar_cor);
botao.addEventListener('click', trocar_cor_botao);