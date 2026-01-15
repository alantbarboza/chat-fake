const listaDeContatos = [
    {
        id: 1,
        nome: "Chatgram",
        status: "",
        ultimaMensagem: "Chatgram Web foi atualizado.",
        horarioUltimaMensagem: "19:48",
        avatar: "./src/assets/images/chat--gram.png",
        verificado: true,
        naoLidas: 0,
        conversas: [
            { mensagem: "Chatgram Web foi atualizado.", tipo: "recebida", horario: "19:48" }
        ]
    },
    {
        id: 2,
        nome: "Jessica Drew",
        status: "Online",
        ultimaMensagem: "Perfeito, te espero na sala.",
        horarioUltimaMensagem: "09:14",
        avatar: "./src/assets/images/jessica--drew.png",
        verificado: false,
        naoLidas: 1,
        conversas: [
            { mensagem: "Bom dia! Preparado para o code review?", tipo: "recebida", horario: "09:10" },
            { mensagem: "Sempre! Vamos às 09:30?", tipo: "enviada", horario: "09:12" },
            { mensagem: "Perfeito, te espero na sala.", tipo: "recebida", horario: "09:14" }
        ]
    },
    {
        id: 3,
        nome: "David Moore",
        status: "Online",
        ultimaMensagem: "Obrigado, vou acompanhar o feedback.",
        horarioUltimaMensagem: "11:42",
        avatar: "./src/assets/images/david--moore.png",
        verificado: false,
        naoLidas: 1,
        conversas: [
            { mensagem: "Finalizei a feature X e abri um PR.", tipo: "recebida", horario: "11:30" },
            { mensagem: "Ótimo! reviso hoje à tarde.", tipo: "enviada", horario: "11:32" },
            { mensagem: "Obrigado, vou acompanhar o feedback.", tipo: "recebida", horario: "11:42" }
        ]
    },
    {
        id: 4,
        nome: "Greg James",
        status: "Online",
        ultimaMensagem: "Fechado! te pego na recepção.",
        horarioUltimaMensagem: "12:05",
        avatar: "./src/assets/images/greg--james.png",
        verificado: false,
        naoLidas: 1,
        conversas: [
            { mensagem: "Top, bora almoçar no novo lugar?", tipo: "enviada", horario: "11:58" },
            { mensagem: "Pode ser às 12:30?", tipo: "recebida", horario: "12:00" },
            { mensagem: "Fechado! te pego na recepção.", tipo: "enviada", horario: "12:05" }
        ]
    },
        {
        id: 5,
        nome: "Emily Dorson",
        status: "Online",
        ultimaMensagem: "Ótimo, obrigado! nos vemos às 08:30.",
        horarioUltimaMensagem: "08:05",
        avatar: "./src/assets/images/emily--dorson.png",
        verificado: false,
        naoLidas: 1,
        conversas: [
            { mensagem: "Preciso revisar a documentação do módulo.", tipo: "recebida", horario: "08:00" },
            { mensagem: "Posso te ajudar depois do café?", tipo: "enviada", horario: "08:03" },
            { mensagem: "Ótimo, obrigado! nos vemos às 08:30.", tipo: "recebida", horario: "08:05" }
        ]
    }
]

document.addEventListener('DOMContentLoaded', () => {
    let abaFocada = true;
    const tituloOriginal = document.title;


    const inputMsg = document.querySelector("#inputMensagem");
    inputMsg.placeholder = "Digite sua mensagem aqui...";

    const buttonSend = document.querySelector(".cursor--pointer[src*='send']");

    const listaMensagens = document.querySelector(".div--messages");

    const inputBuscaContato = document.querySelector(".div--search input[type='search']");
    inputBuscaContato.addEventListener("input", (event) => {
        const termoDeBusca = inputBuscaContato.value;
        carregarContatos(termoDeBusca);
    });

    const inputBuscaMensagem = document.querySelector("#search-message");
    inputBuscaMensagem.addEventListener("input", () => {
        const termoDeBusca = inputBuscaMensagem.value;
        buscarMensagem(termoDeBusca)
    });

    const respostasParaOBot = [
        "Olá, tudo bem?",
        "Como você está?",
        "Qual o seu nome?",
        "Meu nome é O Novo BOT",
        "Você quer conversar comigo?"
    ]

    function scrollParaUltimaMensagem() {
        const container = document.querySelector(".div--container--messages");
        setTimeout(() => {
            container.scrollTop = container.scrollHeight;
        }, 0);
    }

    window.addEventListener("blur", () => {
        abaFocada = false;
    });
    window.addEventListener("focus", () => {
        abaFocada = true;
    });

    listaMensagens.addEventListener("click", (event) => {
        const mensagem = event.target.closest('.message');
        if (!mensagem) return;

        if (event.target.classList.contains("emojis-rection")) {
            const emojiRection = event.target;
            
            if (emojiRection.tagName === "SPAN") {
                const emojiImg = document.createElement("img");
                emojiImg.src = "./src/assets/icons/emoticons.svg";
                emojiImg.classList.add("emojis-rection", "cursor--pointer");
                
                emojiRection.replaceWith(emojiImg);
                
                const areaEmojis = mensagem.querySelector(".area-emojis");
                areaEmojis.innerHTML = "";
            } 
            else if (emojiRection.tagName === "IMG") {
                abrirMenuReacao(mensagem);
            }
        }
    });

    const listaEmojis = ["😂", "😢", "❤️"];

    function abrirMenuReacao(mensagem) {
        const areaEmojis = mensagem.querySelector(".area-emojis");
        
        areaEmojis.innerHTML = "";

        listaEmojis.forEach((emoji) => {
            const emojiElement = document.createElement("span");
            emojiElement.textContent = emoji;
            emojiElement.classList.add("emoji-opcao", "cursor--pointer");

            emojiElement.addEventListener("click", (e) => {
                e.stopPropagation();
                selecionarEmoji(mensagem, emoji);
            });
            areaEmojis.appendChild(emojiElement);
        });
    }

    function selecionarEmoji(mensagem, emoji) {
        const areaEmojis = mensagem.querySelector(".area-emojis");
        const emojiRection = mensagem.querySelector(".emojis-rection");
        
        const emojisMenu = areaEmojis.querySelectorAll(".emoji-opcao");
        emojisMenu.forEach(e => e.remove());

        const emojiSpan = document.createElement("span");
        emojiSpan.textContent = emoji;
        emojiSpan.classList.add("emojis-rection", "cursor--pointer");
        
        emojiRection.replaceWith(emojiSpan);
    }

    function buscarMensagem(termo) {
      let encontrouMensagem = false;
      const messages = document.querySelectorAll(".message");
      const listaMensagens = document.querySelector(".div--messages");

      messages.forEach((mensagem) => {
        const textoOriginal = mensagem.innerText;
        const textoNormalizado = textoOriginal.toLowerCase();
        const termoNormalizado = termo.toLowerCase();

        if (termo === "") {
          mensagem.innerHTML = textoOriginal;
          mensagem.style.display = "block";
          return;
        }

        if (textoNormalizado.includes(termoNormalizado)) {
          encontrouMensagem = true;
          const regex = new RegExp(termo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
          mensagem.innerHTML = textoOriginal.replace(regex, '<span class="highlight">$&</span>');
          mensagem.style.display = "block";
        } else {
          mensagem.style.display = "none";
        }
      });

      let noResults = listaMensagens.querySelector(".no-results");
      if (!encontrouMensagem && termo !== "") {
        if (!noResults) {
          noResults = document.createElement("div");
          noResults.className = "no-results";
          noResults.innerHTML = "<span>Não houve resultados.</span>";
          listaMensagens.appendChild(noResults);
        }
      } else if (noResults) {
        noResults.remove();
      }
    }

    function enviarMensagem() {
        const texto = inputMsg.value.trim();

        if (texto !== "") {
            const mensagemRenderizada = renderizarMensagem("enviada", texto, "21:00");
            listaMensagens.appendChild(mensagemRenderizada);
            inputMsg.value = "";
            scrollParaUltimaMensagem();
            setTimeout(responderMensagem, 3000);
        }
    }
    function responderMensagem() {
        const posicao = Math.floor(Math.random() * respostasParaOBot.length);
        const mensagemDoBot = respostasParaOBot[posicao]
        const mensagemRenderizada = renderizarMensagem("recebida", mensagemDoBot, "21:10");
        listaMensagens.appendChild(mensagemRenderizada);
        scrollParaUltimaMensagem();
        notificarNovaMensagem();
    }

    buttonSend.addEventListener("click", () => {
        enviarMensagem();
    });

    inputMsg.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            enviarMensagem();
        }
    });

    function renderizarMensagem(tipo, mensagem, horario) {
        const divMensagem = document.createElement("div");
        const direcao = tipo === "enviada" ? "end" : "start";
        const stylesDiv = tipo === "enviada" ? "you" : "other";

        divMensagem.classList.add(
            "flex", 
            "flex--direction--row", 
            "width--100", 
            `justify--content--${direcao}`,
            "fade-in"
        );
        divMensagem.innerHTML = `
            <div class="flex flex--direction--column message ${stylesDiv}">
                <div class="flex--6">
                    ${mensagem}
                </div>
                <div class="flex--1 flex flex--direction--row justify--content--end align--items--center font--size--12 infos--message">
                    <img src="./src/assets/icons/emoticons.svg" class="emojis-rection cursor--pointer">
                    <div class="area-emojis"></div>
                    <div>${horario}</div>
                    <img src="./src/assets/icons/viewed.svg" />
                </div>
            </div>
        `; 
        return divMensagem;
    }

    function carregarMensagemContato(index){
        const contato = listaDeContatos[index];
        listaMensagens.innerHTML = "";

        const divNomeContato = document.querySelector(".contact--name");
        divNomeContato.textContent = `${contato.nome}`;

        const fotoContato = document.querySelector(".contact--photo");
        fotoContato.src = contato.avatar;

        const statusContato = document.querySelector(".contact--status");
        statusContato.textContent = `${contato.status}`;

        const divData = document.createElement("div");
        divData.classList.add("date--chat", "flex", "justify--content--center", "align--items--center");
        divData.textContent = "Hoje";
        listaMensagens.appendChild(divData);

        contato.conversas.forEach((conversa) => {
            const mensagemRenderizada = renderizarMensagem(
                conversa.tipo, 
                conversa.mensagem, 
                conversa.horario);
            listaMensagens.appendChild(mensagemRenderizada);
        });
        scrollParaUltimaMensagem();
    }

    function carregarContatos(filtro = ""){
        const divContatosElement = document.querySelector(".div--contacts");
        divContatosElement.innerHTML = "";

        const contatosFiltrados = listaDeContatos.filter((contato) => 
            contato.nome.toLowerCase().includes(filtro.toLowerCase())
        );

        if (contatosFiltrados.length === 0) {
            divContatosElement.innerHTML = "<div><span>Contato não encontrado.</span></div>";
            return;
        }

        contatosFiltrados.forEach((contato, index) => {
            const divParentElement = document.createElement("div");
            divParentElement.classList.add("flex", "area--contact");

            divParentElement.innerHTML = `
                <div class="flex justify--content--center align--items--center flex--1">
                    <img class="avatar--left--bar" src="${contato.avatar}" />
                </div>
                <div class="flex flex--direction--column justify--content--center flex--3">
                    <div class="flex align--items--center infos--contact">
                        <div class="font--family font--weight--bold">${contato.nome}</div>
                        ${contato.verificado ? `<img src="./src/assets/icons/verified.svg" />` : ""}
                    </div>
                    <div class="last--message">${contato.ultimaMensagem}</div>
                </div>
                <div class="flex flex--direction--column justify--content--center align--items--end flex--1 div--last--messages--info">
                    <div class="hour--last--message">${contato.horarioUltimaMensagem}</div>
                    ${contato.naoLidas > 0 ? `<div class="flex justify--content--center align--items--center quantity--not--viewed--messages background--green">${contato.naoLidas}</div>` : ""}
                </div>

            `;
            divParentElement.addEventListener("click", () => {
                carregarMensagemContato(index);
                contato.naoLidas = 0;
                carregarContatos();
            });
            divContatosElement.appendChild(divParentElement);
        });
    }

    function notificarNovaMensagem(){
        let notificar = true;
        const intervalo = setInterval(() => {
            document.title = notificar ? `Nova Mensagem | ${tituloOriginal}` : tituloOriginal;
            notificar = !notificar;

            if(abaFocada){
                clearInterval(intervalo);
                document.title = tituloOriginal;
            }
        }, 1000)
    }

    setTimeout(() => {
        carregarContatos();
        carregarMensagemContato(0);
    }, 2500);
});