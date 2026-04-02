const ui = {
    relogio: {
        horas: document.getElementById("horas"),
        minutos: document.getElementById("minutos"),
        segundos: document.getElementById("segundos")
    },
    botao: {
        btn: document.getElementById("alteraTema"),
    },
    dataHoje: {
        data: document.getElementById("dataHoje"),
        semana: document.getElementById("dia-semana")
    }
}


function relogioControler() {
    const relogio = setInterval(function time() {
        let dataHoje = new Date(); // new date pega a data atual
        let horas = dataHoje.getHours(); // get hours pega a hora atual 
        let minutos = dataHoje.getMinutes(); // get minutes pega os minutos    
        let segundos = dataHoje.getSeconds(); //  get seconds pega os segundos 

        if (horas < 10) horas = "0" + horas;
        if (minutos < 10) minutos = "0" + minutos // condição pra quando o valor da hora for menor q 10 acrescentar o 0 antes 
        if (segundos < 10) segundos = "0" + segundos

        ui.relogio.horas.textContent = horas;
        ui.relogio.minutos.textContent = minutos; // acessando as informações pela UI e inserindo no HTML
        ui.relogio.segundos.textContent = segundos;

        if (horas >= 18 || horas < 6) {
            document.body.classList.add("dark"); 
        } else {                                        // Condição para alterar o tema de acordo com o horario do dia se esta de dia tema celestial light a noite celestial dark
            document.body.classList.remove("dark"); 
        }

    },
    
    500)
}

function adicionarDataAtual() {
    const data = new Date()

    const dia = data.getDate().toString().padStart(2, "0");
    const mes = (data.getMonth() + 1).toString().padStart(2, "0");  // variaveis para guarda data atual dia/mes/ano completo
    const ano = data.getFullYear();

    ui.dataHoje.data.textContent = `${dia}/${mes}/${ano}`; // inserindo no html com template string com a formatação que eu quero
}

function adicionaDiaDaSemana() {
    const sem = new Date(); // aqui mesma coisa pega a data atual consequentemente o dia da semana atual 

    const diasSemana = [
        "Domingo", "Segunda-feira", "Terça-feira",
        "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado" // array com o os nomes do dia da semana começando pelo domingo como o dia 0
    ];

    const diaSemana = diasSemana[sem.getDay()];

    ui.dataHoje.semana.textContent = `${diaSemana}` // insere no html

}


function temaQueEstaRodando() {
    document.body.classList.toggle("dark");

    ui.botao.btn.textContent = document.body.classList.contains("dark") /* aqui troca o icon do tema de acordo com o horario do dia de inicio era pra ser o botao pra troca de tema ligh e dark
                                                                            mais achei mais interessante mudar automaticamente então pra nao tira o botão deixei dessa forma  */
        ? "☀️"                                                           
        : "🌙"
}

function iniciarApp() {
    
    relogioControler();
    adicionarDataAtual();  
    adicionaDiaDaSemana();
    temaQueEstaRodando();
}

iniciarApp();