window.alert("Bem vindo")

window.confirm("Você tem certeza que deseja enviar nesse site?")
function mudar_text() {
    window.document.getElementById("tituloform").innerText = "Alterei o Titulo"
}
  console.log("PasseI aQUI2")
function mudar_cor() {
    window.document.getElementById("tituloform").style.color = "red";
}

function mudar_cor2() {
    window.document.getElementById("tituloform").style.color = "blue";
}

function getInput() {
    return{
    nome_usuario: window.document.getElementById("Nome"),
    email_usuario: window.document.getElementById("Email"),
    senha_usuario: window.document.getElementById("Senha")
    }
}

function getValores({nome_usuario, email_usuario, senha_usuario}){
    return{
        nome_usuario: nome_usuario.value.trim(),
        email_usuario: email_usuario.value.trim(),
        senha_usuario: senha_usuario.value.trim()
    }
}
document.addEventListener('DOMContentLoaded', function(){
    const botaoEnviar = document.getElementById("botaoEnviar")
    if(!botaoEnviar){
        return ;
    }
    botaoEnviar.addEventListener('click', function(event){
        event.preventDefault();
        const Inputs= getInput();
        const dados= getValores(Inputs);

        console.log("Inputs: ", Inputs)
        console.log("Dados: ", dados)
    
    window.location.href = `resultado.html? Nome = ${encodeURIComponent(dados.nome_usuario)} & email = ${encodeURIComponent(dados.email_usuario)} & senha = ${encodeURIComponent(dados.senha_usuario)}`;

    });
});


function mostrarResultado(){

    const params = new URLSearchParams(window.location.search);
    const Nome = params.get('Nome');
    const Email = params.get('Email');
    const Senha = params.get('senha');

    const resultadoDiv = document.getElementById('exibir_resultado');
    resultadoDiv.innerHTML = `<p> Nome: ${Nome} </p> <p> Email : ${Email} </p> <p> Senha: ${Senha} </p>`
}
