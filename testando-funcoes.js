
alert("Bem-vindo ao meu site!");

let mensagemDeErro = "Erro! Preencha todos os campos.";

// Encontrar os elementos do HTML
let imagem = document.getElementById("imagemRobo");
let titulo = document.getElementById("titulo");
let mensagem = document.getElementById("mensagem");

// Perguntar o nome
let nomeUsuario = prompt("Qual é o seu nome?");

// Verificar se o nome foi preenchido
if (nomeUsuario === null || nomeUsuario.trim() === "") {

    alert(mensagemDeErro);

    imagem.src = "./img/jpe_5.jpeg";
    imagem.alt = "Cachorro com interrogação";

    titulo.textContent = "Ops! Você esqueceu algo.";
    mensagem.textContent = "Precisamos do seu nome para continuar!";

} else {

    // Perguntar a idade somente se o nome foi preenchido
    let idadeUsuario = prompt("Qual é a sua idade?");

    imagem.src = "./img/Good-job-bro.jpeg";
    imagem.alt = "Gato dando joinha";

    // Verificar se a idade foi preenchida
    if (idadeUsuario === null || idadeUsuario.trim() === "") {

        alert(mensagemDeErro);

        titulo.textContent = `Olá, ${nomeUsuario}!`;
        mensagem.textContent = "Você precisa informar sua idade para continuar.";

    } else {

        idadeUsuario = Number(idadeUsuario);

        // Verificar se a idade é válida
        if (Number.isNaN(idadeUsuario) || idadeUsuario < 0) {

            alert("Digite uma idade válida!");

            titulo.textContent = "Ops! Algo deu errado.";
            mensagem.textContent = "Informe uma idade válida para continuar.";

        } else if (idadeUsuario >= 18) {

            alert(`Olá, ${nomeUsuario}! Você é maior de idade.`);

            titulo.textContent = `Olá, ${nomeUsuario}!`;
            mensagem.textContent = "Fim do registro, já te levaremos ao nosso site!";

        } else {

            alert(`Olá, ${nomeUsuario}! Você é menor de idade.`);

            titulo.textContent = `Olá, ${nomeUsuario}!`;
            mensagem.textContent = "Fim do registro, já te levaremos ao nosso site!";

        }
    }
}
