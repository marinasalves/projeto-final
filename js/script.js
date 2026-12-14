const formulario = document.querySelector("#form-contato");

if (formulario) {

    const nome = document.querySelector("#nome");
    const email = document.querySelector("#email");
    const assunto = document.querySelector("#assunto");
    const mensagem = document.querySelector("#mensagem");
    const contador = document.querySelector("#contador");
    const retorno = document.querySelector("#retorno");

    // Contador de caracteres

    mensagem.addEventListener("input", function () {
        contador.textContent = mensagem.value.length + "/500 caracteres";
    });

    // Exibe o erro de um campo

    function mostrarErro(campo, texto) {
        const erro = document.querySelector("#erro-" + campo.id);

        erro.textContent = texto;
        campo.classList.add("invalido");
        campo.classList.remove("valido");
        campo.setAttribute("aria-invalid", "true");
    }

    // Marca o campo como válido

    function mostrarValido(campo) {
        const erro = document.querySelector("#erro-" + campo.id);

        erro.textContent = "";
        campo.classList.add("valido");
        campo.classList.remove("invalido");
        campo.setAttribute("aria-invalid", "false");
    }

    // Validação do formulário

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        let valido = true;

        retorno.textContent = "";

        if (nome.value.trim() === "") {
            mostrarErro(nome, "Por favor, informe seu nome.");
            valido = false;
        } else {
            mostrarValido(nome);
        }

        if (email.value.trim() === "") {
            mostrarErro(email, "Por favor, informe seu e-mail.");
            valido = false;
        } else if (!email.checkValidity()) {
            mostrarErro(email, "Digite um e-mail válido.");
            valido = false;
        } else {
            mostrarValido(email);
        }

        if (assunto.value === "") {
            mostrarErro(assunto, "Selecione um assunto.");
            valido = false;
        } else {
            mostrarValido(assunto);
        }

        if (mensagem.value.trim() === "") {
            mostrarErro(mensagem, "Por favor, escreva uma mensagem.");
            valido = false;
        } else {
            mostrarValido(mensagem);
        }

        // Mensagem de confirmação do envio simulado

        if (valido) {

            retorno.textContent = "Obrigada, " + nome.value.trim() +
                "! Sua mensagem foi enviada com sucesso. (Simulação)";

            retorno.classList.add("sucesso");

            formulario.reset();

            contador.textContent = "0/500 caracteres";

            nome.classList.remove("valido");
            email.classList.remove("valido");
            assunto.classList.remove("valido");
            mensagem.classList.remove("valido");
        }

    });

}