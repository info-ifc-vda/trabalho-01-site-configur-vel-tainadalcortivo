const mudarCor = document.getElementById("secao1");
const botao = document.getElementById("botao");

function trocarCor() {
  if (botao.textContent == "Claro") {
    botao.textContent = "Escuro";

    mudarCor.classList.remove("fundoescuro");
    mudarCor.classList.add("fundoclaro");
  } else {
    botao.textContent = "Claro";

    mudarCor.classList.remove("fundoclaro");
    mudarCor.classList.add("fundoescuro");
  }
}

const imagem = document.getElementById("imagem1");




let numeroimagem = 1
function trocarImagem() {

  if (numeroimagem == 1) {
    imagem.src = "img/babel.jpg"
    numeroimagem = 2

  } else if (numeroimagem == 2) {

    imagem.src = "img/papoula.png"
    numeroimagem = 3

  } else {

    imagem.src = "img/republica.jpg"
    numeroimagem = 1
  }
}


function trocarImagemContraria() {
  if (numeroimagem == 1) {

    imagem.src = "img/republica.jpg"
    numeroimagem = 3
  } else if (numeroimagem == 3) {
    imagem.src = "img/papoula.png"
    numeroimagem= 2
  } else {
    imagem.src = "img/babel.jpg"
    numeroimagem= 1
  }

}


const texto1 = document.getElementById("texto1")

let tamanho1 = 16

function aumentarFonteTexto1(){
    tamanho1 += 2
    texto1.style.fontSize = tamanho1 + "px"
}

function diminuirFonteTexto1(){
    tamanho1 -= 2
    texto1.style.fontSize = tamanho1 + "px"
}






const texto2 = document.getElementById("texto2")

let tamanho2 = 16

function aumentarFonteTexto2(){
    tamanho2 += 2
    texto2.style.fontSize = tamanho2 + "px"
}

function diminuirFonteTexto2(){
    tamanho2 -= 2
    texto2.style.fontSize = tamanho2 + "px"
}

const texto3 = document.getElementById("texto3")

let tamanho3 = 16

function aumentarFonteTexto3(){
    tamanho3 += 2
    texto3.style.fontSize = tamanho3 + "px"
}

function diminuirFonteTexto3(){
    tamanho3 -= 2
    texto3.style.fontSize = tamanho3 + "px"
}


