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
        retorno.textContent = "";
        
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

    // Validação do nome

    function validarNome() {
        if (nome.value.trim() === "") {
            mostrarErro(nome, "Por favor, informe seu nome.");
            return false;
        }

        mostrarValido(nome);
        return true;
    }

    // Validação do e-mail

    function validarEmail() {
        if (email.value.trim() === "") {
            mostrarErro(email, "Por favor, informe seu e-mail.");
            return false;
        }

        if (!email.checkValidity()) {
            mostrarErro(email, "Digite um e-mail válido.");
            return false;
        }

        mostrarValido(email);
        return true;
    }

    // Validação do assunto

    function validarAssunto() {
        if (assunto.value === "") {
            mostrarErro(assunto, "Selecione um assunto.");
            return false;
        }

        mostrarValido(assunto);
        return true;
    }

    // Validação da mensagem

    function validarMensagem() {
        if (mensagem.value.trim() === "") {
            mostrarErro(mensagem, "Por favor, escreva uma mensagem.");
            return false;
        }

        mostrarValido(mensagem);
        return true;
    }

    // Validação ao sair dos campos

    nome.addEventListener("blur", validarNome);
    email.addEventListener("blur", validarEmail);
    assunto.addEventListener("blur", validarAssunto);
    mensagem.addEventListener("blur", validarMensagem);

    // Validação em tempo real

    nome.addEventListener("input", validarNome);
    email.addEventListener("input", validarEmail);
    assunto.addEventListener("change", validarAssunto);
    mensagem.addEventListener("input", validarMensagem);

    // Remove a confirmação ao iniciar um novo preenchimento

    formulario.addEventListener("input", function () {
        retorno.textContent = "";
    });

    // Envio do formulário

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nomeValido = validarNome();
        const emailValido = validarEmail();
        const assuntoValido = validarAssunto();
        const mensagemValida = validarMensagem();

        if (nomeValido && emailValido && assuntoValido && mensagemValida) {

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