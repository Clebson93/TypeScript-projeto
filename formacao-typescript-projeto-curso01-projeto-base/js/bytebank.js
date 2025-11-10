let saldo = 3000;

const elementoSaldo = document.querySelector(".saldo-valor .valor");
elementoSaldo.textContent = saldo;

// Seleciona o <form> dentro da seção .block-nova-transacao
const elementoformulario = document.querySelector(".block-nova-transacao form");

// Proteção caso o seletor falhe (evita erro ao tentar usar addEventListener em null)
if (elementoformulario) {
    elementoformulario.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!elementoformulario.checkValidity()) {
            alert("Por favor, preencha os campos corretamente.");
            return;
        }
    


        const inputTipoTransacao = elementoformulario.querySelector()

    });
} 
