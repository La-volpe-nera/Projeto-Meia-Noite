const livros = [

    {
        titulo: "A Biblioteca da Meia-Noite",
        autor:"Matt Haig",
        capa: "biblioteca-meia-noite.jpg",
        frase:"Entre a vida e a morte existe uma biblioteca infinita, e cada livro representa uma vida que poderia ter sido vivida.",
    },

    {
        titulo: "O Hobbit",
        autor:"J.R.R Tolkien",
        capa:"hobbit.jpg",
        frase:"Em um buraco no chão vivia um hobbit",
    },

    {
        titulo: "Drácula",
        autor:"Bram Stoker",
        capa: "dracula.jpg",
        frase:"Escute-os... as crianças da noite. Que música fazem!",
    },

    {
        titulo: "1984",
        autor:"George Orwell",
        capa: "1984.jpg",
        frase:"Quem controla o passado controla o futuro",
    },

    {
        titulo:"Assim Que Acaba",
        autor:"Colleen Hoover",
        capa:"assim-que-acaba.jpg",
        frase:"Nem todas as histórias de amor terminam como esperamos.",
    },

    {
        titulo:"Assim Que Começa",
        autor:"Colleen Hoover",
        capa:"assim-que-comeca.jpg",
        frase:"Algumas historias merecem uma segunda chance",
    },

    {
        titulo:"Vidas Secas",
        autor:"Graciliano Ramos",
        capa:"vidas-secas.jpg",
        frase:"A seca castigava homens, animais e esperanças.",
    },

    {
        titulo:"Assasinato No Expresso Do Oriente",
        autor:"Agatha Cristie",
        capa:"expresso-oriente.jpg",
        frase:"O impossível costuma esconder a verdade.",
    },

    {
        titulo:"Frankeinstein",
        autor:"Marry Shelley",
        capa:"frankeinsten.jpg",
        frase:"Eu era virtuoso e bom; a miséria me tornou um demônio",
    
    },

    {
        titulo:"Morro dos Ventos Uivantes",
        autor:"Emiy Bronte",
        capa:"morro-uivante.jpg",
        frase:"Se tudo o mais perecesse, e ele permanecesse, eu continuaria a existir.",
    },

    {
    titulo:"Como Ser um Cristão Inútil",
    autor:"Rodrigo Bibo",
    capa:"cristao.jpg",
    frase:"O livro se inicia convidando o leitor a refletir sobre a diferença entre apenas professar a fé e vivê-la de forma prática e transformadora.",
    },

    {
        titulo:"Melhor do que nos Filmes",
        autor:"Lynn painter",
        capa:"melhor-filmes.jpg",
        frase:"Às vezes a vida escreve uma história melhor do que qualquer filme romântico.",
    },

    {
        titulo:"O Filho de Netuno",
        autor:"Rick Riordan",
        capa:"netuno.jpg",
        frase:"Mesmo antes de acordar, ele sabia que alguma coisa estava errada.",
    },

    {
        titulo:"O Oráculo Oculto",
        autor:"Rick Riordan",
        capa:"oraculo.jpg",
        frase:"O problema de cair do céu é que aterrisagem sempre machuca.",
    },

    {
        titulo:"Eu e esse Meu Coração",
        autor:"C.C. Hunter",
        capa:"meu-coracao.jpg",
        frase:"Algumas pessoas entram na nossa vida para mudar tudo",
    },

    {
        titulo:"Harry Potter e a Pedra Filodofal",
        autor:"J.K. Rowling",
        capa:"pedra-filosofal.jpg",
        frase:"O Sr. e a Sr  Dursley, da Rua dos Alfaneiros, nº 4, tinham a opinião de que eram perfeitamente, muito obrigado.",
    },

    {
        titulo:"Não é como nos filmes",
        autor:"Lynn painter",
        capa:"nao-como-filmes.jpg",
        frase:"Nem toda historia seue o roteiro que imaginamos.",
    },

    {
        titulo:"Novembro 9",
        autor:"Collen Hoover",
        capa:"novembro-9.jpg",
        frase:"Se você encontrar alguém que faça sua vida melhor, não deixe essa pessoa escapar.",
    },

    {
        titulo:"Amor & Gelato",
        autor:"Jenna Evans Welch",
        capa:"amor-gelato.jpg",
        frase:"Às vezes é preciso atravessar um oceano para descobrir quem você realmente é.",
    },

    {
        titulo:"Harry Potter e a Câmara Secreta",
        autor:"J.K. Rowling",
        capa:"camara-secreta.jpg",
        frase:"Não era a primeira vez que uma discurssão acontecia durante o café da manhã dos Dursley.",
    },

    {
    titulo:"Harry Potter e o Cálice de Fogo",
    autor:"J.K. Rowling",
    capa:"calice.jpg",
    frase:"Os moradores da pequena aldeia de Little Hangleton ainda chamavam a velha casa na colina de Casa dos Riddle.",
    },

    {
        titulo:"Amor & Azeitonas",
        autor:"Jenna Evans Welch",
        capa:"amor-azeitonas.jpg",
        frase:"Algumas jornadas começam quando decidimos enfrentar o passado",
    },

    {
        titulo:"Manual de Assasinato para Boas Garotas",
        autor:"Holly Jackson",
        capa:"manual-boa.jpg",
        frase:"Todo mundo conhce as historia. Quase ninguém conhece a verdade.",
    },

];
let indiceAtual = 0;

const titulo = document.getElementById("titulo-banner");
const frase = document.getElementById("frase-banner");
const capa = document.getElementById("capa-banner");

function atualizarBanner(){

    titulo.textContent = livros[indiceAtual].titulo;
    frase.textContent = livros[indiceAtual].frase;
    capa.src = "img/capas/" + livros[indiceAtual].capa;
    capa.alt = livros[indiceAtual].titulo;

}

atualizarBanner();

setInterval(() => {

    indiceAtual++;

    if(indiceAtual >= livros.length){
        indiceAtual = 0;
    }

    atualizarBanner();

}, 5000);
console.log("Script carregado!");
setInterval(() => {
    console.log("Trocando banner...");
}, 5000);

const listaLivros = document.getElementById("lista-livros");

function mostrarLivros() {

    listaLivros.innerHTML = "";

    livros.forEach((livro) => {

        listaLivros.innerHTML += `
            <div class="card">

                <img src="img/capas/${livro.capa}" alt="${livro.titulo}">

                <h3>${livro.titulo}</h3>

                <span>${livro.autor}</span>

                <button>Explorar</button>

            </div>
        `;

    });

}
mostrarLivros();
