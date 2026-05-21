const botoesComprar = document.querySelectorAll(".card button");

let carrinho = 0;

botoesComprar.forEach(function(botao) {

    botao.addEventListener("click", function() {
        carrinho++;
        
        alert("Jogo adicionado ao carrinho!");

        console.log("Itens no carrinho: " + carrinho);

    });

});
