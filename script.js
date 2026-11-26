function openMenu() {
  document.getElementById("menu_aba").style.display = "block"; 
}

function closeMenu() {
  document.getElementById("menu_aba").style.display = "none";    
}

function temaLim() {
    document.documentElement.style.setProperty('--cor-click', '#38184C');
    document.documentElement.style.setProperty('--cor-sombra', '#9b0a59');
    document.documentElement.style.setProperty('--cor-text', 'black');
    document.documentElement.style.setProperty('--cor-back1', '#CEF09D');
    document.documentElement.style.setProperty('--cor-back2', '#4f6a93');
    document.documentElement.style.setProperty('--md-sys-color-primary', '#38184C');
}

function temaInatel() {
    document.documentElement.style.setProperty('--cor-click', '#126ae2');
    document.documentElement.style.setProperty('--cor-sombra', '#0a599b');
    document.documentElement.style.setProperty('--cor-text', 'black');
    document.documentElement.style.setProperty('--cor-back1', '#edf2f4');
    document.documentElement.style.setProperty('--cor-back2', '#6a937a');
    document.documentElement.style.setProperty('--md-sys-color-primary', '#126ae2');
}

function temaDark() {
    const cores = {
        '--cor-click': '#CEF09D',
        '--cor-sombra': '#9b0a59',
        '--cor-text': 'black', /* Modificado para o texto ficar visível no modo dark */
        '--cor-back1': '#38184C',
        '--cor-back2': '#4f6a93',
        '--md-sys-color-primary': '#CEF09D'
    };

    for (const [variavel, valor] of Object.entries(cores)) {
        document.documentElement.style.setProperty(variavel, valor);
    }
}

const eventos = [
    {
        id: 1,
        title: 'Semana do Software 2025',
        date: '12/05',
        time: '10:00',
        location: 'Salão de Eventos',
        type: 'tech',
        description: 'Uma semana inteira dedicada à tecnologia e inovação, com palestras, workshops e hackathons.',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 2,
        title: 'Workshop de IoT',
        date: '12/01',
        time: '08:00',
        location: 'Laboratório CS&I',
        type: 'tech',
        description: 'Workshop prático sobre Internet das Coisas e suas aplicações na indústria 4.0.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 3,
        title: 'Festa dos Alunos 2025',
        date: '18/05',
        time: '19:00',
        location: 'Área Esportiva',
        type: 'cultural',
        description: 'Venha comemorar a melhor Festa dos Alunos de todos os tempos!',
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 4,
        title: 'Feira de Oportunidades',
        date: '04/05',
        time: '10:00',
        location: 'Salão de Eventos',
        type: 'academic',
        description: 'Venha conhecer empresas e projetos com destaque na área da engenharia.',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=400'
    }
];

const carousel = document.querySelector('.carousel');

function createCards() {
    eventos.forEach(event => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="info">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <p><span class="material-symbols-outlined icon">event</span> ${event.date} às ${event.time} <span class="material-symbols-outlined icon">pin_drop</span> ${event.location}</p>
            </div>
        `;
        carousel.appendChild(card);
    });
}

let index = 0;
function nextCard() {
    index = (index + 1) % eventos.length;
    updateCarousel();
}

function prevCard() {
    index = (index - 1 + eventos.length) % eventos.length;
    updateCarousel();
}

function updateCarousel() {
    carousel.style.transform = `translateX(-${index * 100}%)`;
}

document.getElementById('nextBtn').addEventListener('click', nextCard);
document.getElementById('prevBtn').addEventListener('click', prevCard);

setInterval(nextCard, 5000);

let startX;
carousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});
carousel.addEventListener('touchend', (e) => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextCard();
    if (endX - startX > 50) prevCard();
});

createCards();

// Componente Aulas
class AulasComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); 
    this.aulas = [
      { id: 1, disciplina: 'S05 - Interface Homem-máquina', data: 'ter', horario: '10:00', local: 'P1-S17', prova_alert: false, prova: '12/05', frequencia: '10/25', nota: '10' },
      { id: 2, disciplina: 'E01 - Circuitos Elétricos em Corrente Contínua', data: 'ter', horario: '10:00', local: 'P1-S17', prova_alert: true, prova: '12/05', frequencia: '10/25', nota: '5' },
      { id: 3, disciplina: 'M02 - Álgebra e Geometria Analítica', data: 'ter', horario: '10:00', local: 'P1-S17', prova_alert: true, prova: '12/05', frequencia: '10/25', nota: '7' }
    ];
    this.hoje = "ter"; 
  }

  getClasseNota(nota) {
    const valor = parseFloat(nota);

    if (valor < 6) return 'lable-nota-vermelho';
    if (valor < 8) return 'lable-nota-laranja';
    return 'lable-nota-verde';
  }

  connectedCallback() {
    this.render(); 
  }

  render() {
    const aulasDia = this.aulas.filter(a => a.data === this.hoje); 
    this.shadowRoot.innerHTML = `
      <style>
      .comp-aula {
        position: relative;
        background-color: white;
        padding: 15px;
        margin: 20px;
        border-radius: 10px;
        box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
      }
      .titulo_aula {
        font-family: "Arimo", sans-serif;
        font-weight: bold;
        font-size: 15px;
        color: var(--cor-text);
        padding: 0 5px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      p {
        font-family: "Arimo", sans-serif;
        font-size: 11px;
        color: var(--cor-text);
        line-height: 1.5;
        padding: 0 5px;
      }
      .lables { display: flex; }
      .lable-prova { background-color: var(--prova); padding: 7px 15px; margin-bottom: 10px; border-radius: 500px; text-align: center; }
      .lable-frequencia { background-color: var(--frequencia); padding: 7px 15px; margin-right: 10px; border-radius: 500px; }
      .lable-nota { background-color: var(--prova); padding: 7px 15px; margin-right: 10px; border-radius: 500px; }
      .lable-nota-vermelho { background-color: red; padding: 7px 15px; margin-right: 10px; border-radius: 500px; }
      .lable-nota-laranja { background-color: yellow; padding: 7px 15px; margin-right: 10px; border-radius: 500px; color: black; }
      .lable-nota-verde { background-color: green; padding: 7px 15px; margin-right: 10px; border-radius: 500px; }
      .p_lable { font-family: "Arimo", sans-serif; font-size: 11px; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      </style>
      <div>
        ${aulasDia.map(a => {
          let provaDisplay = a.prova_alert ? '' : 'display: none;';
          const classeNota = this.getClasseNota(a.nota);
          return `
            <div class="comp-aula">
              <div class="lable-prova p_lable" style="${provaDisplay}">PROVA: <b>${a.prova}</b></div>
              <div class="titulo_aula">${a.disciplina}</div>
              <p class="p">Local e Horário: <b>${a.local} - ${a.horario}</b></p>
              <div class="lables">
                <div class="lable-frequencia p_lable">FALTAS: <b>${a.frequencia}</b></div>
                <div class="${classeNota} p_lable">CR: <b>${a.nota}</b></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
}
customElements.define('aulas-component', AulasComponent);

// RESERVA ARMÁRIO
const usuario = { nome: "Henrique", matricula: "1926", pendencia: false, acessibilidade: true };

const armarios = [
  { id: 1, formato: "padrao", status: true, acessivel: false },
  { id: 2, formato: "padrao", status: true, acessivel: false },
  { id: 3, formato: "padrao", status: true, acessivel: false },
  { id: 4, formato: "padrao", status: false, acessivel: true },
  { id: 5, formato: "padrao", status: false, acessivel: true },
  { id: 6, formato: "duplo", status: true, acessivel: true },
  { id: 7, formato: "duplo", status: false, acessivel: true },
  { id: 8, formato: "duplo", status: false, acessivel: true },  
];

let tipoSelecionado = null;

document.querySelectorAll('.tipo').forEach(div => {
  div.addEventListener('click', () => {
    document.querySelectorAll('.tipo').forEach(d => d.classList.remove('selected'));
    div.classList.add('selected');
    tipoSelecionado = div.dataset.value;
  });
});

function reservarArmario() {
  const resultado = document.getElementById("resultado");
  const armarioNumero = document.getElementById("armarioNumero");

  if (!tipoSelecionado) {
    resultado.innerText = "Por favor, selecione um tipo de armário antes de reservar.";
    armarioNumero.style.display = "none";
    return;
  }

  let armariosDisponiveis = armarios.filter(a => 
    a.formato === tipoSelecionado && a.status === true && usuario.acessibilidade === a.acessivel
  );

  if (armariosDisponiveis.length === 0) {
    resultado.innerText = `Olá, ${usuario.nome}! Nenhum armário disponível para o tipo selecionado.`;
    armarioNumero.style.display = "none";
    return;
  }

  let armarioSorteado = armariosDisponiveis[Math.floor(Math.random() * armariosDisponiveis.length)];
  let armarioEmprestado = armarios.find(armario => armario.id === armarioSorteado.id);
  armarioEmprestado.status = false;

  let dataReserva = new Date();
  armarioEmprestado.dataReserva = dataReserva.toLocaleString("pt-BR");

  let dataEntrega = new Date(dataReserva.getTime() + 24 * 60 * 60 * 1000);
  armarioEmprestado.dataEntrega = dataEntrega.toLocaleString("pt-BR");

  usuario.pendencia = true;

  armarioNumero.innerText = `Armário Nº ${armarioEmprestado.id}`;
  armarioNumero.style.display = "block";

  resultado.innerText = 
    `Data da reserva: ${armarioEmprestado.dataReserva}\n` +
    `Data de entrega: ${armarioEmprestado.dataEntrega}`;
}

// ÁREA FINANCEIRA (TESOURARIA)
const boletos = [
  { id: 1, descricao: "Mensalidade - Agosto/2026",   vencimento: "2026-08-10", valor: 1850.00, pago: true },
  { id: 2, descricao: "Mensalidade - Setembro/2026", vencimento: "2026-09-10", valor: 1850.00, pago: true },
  { id: 3, descricao: "Mensalidade - Outubro/2026",  vencimento: "2026-10-10", valor: 1850.00, pago: false },
  { id: 4, descricao: "Mensalidade - Novembro/2026", vencimento: "2026-11-10", valor: 1850.00, pago: false },
  { id: 5, descricao: "Mensalidade - Dezembro/2026", vencimento: "2026-12-10", valor: 1850.00, pago: false },
  { id: 6, descricao: "Taxa de atraso do Armário", vencimento: "2026-11-15", valor: 60.00,   pago: false }
];

let filtroBoleto = "todos";

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(iso) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function statusBoleto(b) {
  if (b.pago) return { classe: "status-pago", texto: "PAGO" };
  const hoje = new Date().toISOString().slice(0, 10);
  if (b.vencimento < hoje) return { classe: "status-vencido", texto: "VENCIDO" };
  return { classe: "status-pendente", texto: "PENDENTE" };
}

function renderBoletos() {
  const lista = document.getElementById("listaBoletos");
  const resumo = document.getElementById("resumoFinanceiro");

  const totalPendente = boletos.filter(b => !b.pago).reduce((soma, b) => soma + b.valor, 0);
  resumo.innerHTML = `Total pendente: <b>${formatarMoeda(totalPendente)}</b>`;

  const filtrados = boletos.filter(b => {
    if (filtroBoleto === "pago") return b.pago;
    if (filtroBoleto === "pendente") return !b.pago;
    return true;
  });

  if (filtrados.length === 0) {
    lista.innerHTML = `<li class="lista-vazia">Nenhum boleto encontrado.</li>`;
    return;
  }

  lista.innerHTML = filtrados.map(b => {
    const st = statusBoleto(b);
    return `
      <li class="boleto">
        <div class="boleto-info">
          <div class="boleto-desc">${b.descricao}</div>
          <div class="boleto-venc">Vencimento: ${formatarData(b.vencimento)}</div>
        </div>
        <div class="boleto-lado">
          <div class="boleto-valor">${formatarMoeda(b.valor)}</div>
          <div class="status ${st.classe}">${st.texto}</div>
          ${b.pago ? "" : `<div class="btn-pagar" data-id="${b.id}">Pagar</div>`}
        </div>
      </li>`;
  }).join("");
}

document.getElementById("btnFinanceiro").addEventListener("click", () => {
  const area = document.getElementById("areaFinanceira");
  const abrir = area.style.display === "none";
  area.style.display = abrir ? "block" : "none";
  if (abrir) renderBoletos();
});

document.querySelectorAll(".filtro").forEach(el => {
  el.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach(f => f.classList.remove("selected"));
    el.classList.add("selected");
    filtroBoleto = el.dataset.filtro;
    renderBoletos();
  });
});


// PAGAMENTO DE BOLETO - FLUXO FRONT-END SIMULADO
let boletoEmPagamento = null;
let processandoPagamento = false;

function abrirPagamento(id) {
  const boleto = boletos.find(item => item.id === id);
  if (!boleto || boleto.pago) return;

  boletoEmPagamento = boleto;
  processandoPagamento = false;
  document.getElementById("modalPagamento").style.display = "flex";
  document.getElementById("modalPagamento").setAttribute("aria-hidden", "false");
  mostrarConfirmacaoPagamento();
}

function mostrarConfirmacaoPagamento() {
  if (!boletoEmPagamento) return;
  document.querySelector("#modalPagamento .titulo_aula").textContent = "Confirmar pagamento";
  document.getElementById("modalDetalhes").innerHTML = `
    <div class="modal-linha"><span>Descrição</span><b>${boletoEmPagamento.descricao}</b></div>
    <div class="modal-linha"><span>Vencimento</span><b>${formatarData(boletoEmPagamento.vencimento)}</b></div>
    <div class="modal-linha"><span>Valor</span><b>${formatarMoeda(boletoEmPagamento.valor)}</b></div>
    <div class="modal-linha"><span>Forma de pagamento</span><b>Simulação</b></div>`;
  document.getElementById("modalAviso").innerHTML =
    "Confira os dados do boleto. Deseja realmente confirmar este pagamento?";
  document.getElementById("acoesPagamento").innerHTML = `
    <div class="tipo_cancelar p_lable" id="btnCancelarPgto" role="button" tabindex="0">Cancelar</div>
    <div class="tipo_res p_lable" id="btnConfirmarPagamento" role="button" tabindex="0">Confirmar pagamento</div>`;
}

function mostrarCarregamentoPagamento() {
  document.querySelector("#modalPagamento .titulo_aula").textContent = "Processando pagamento";
  document.getElementById("modalDetalhes").innerHTML = `
    <div class="pagamento-carregando" role="status" aria-live="polite">
      <div class="spinner-pagamento"></div>
      <b>Estamos processando seu pagamento...</b>
      <span>Por favor, aguarde e não feche esta janela.</span>
    </div>`;
  document.getElementById("modalAviso").textContent = "Esta é uma simulação de processamento para o protótipo Front-End.";
  document.getElementById("acoesPagamento").innerHTML = "";
}

function mostrarPagamentoAprovado() {
  if (!boletoEmPagamento) return;
  document.querySelector("#modalPagamento .titulo_aula").textContent = "Pagamento confirmado";
  document.getElementById("modalDetalhes").innerHTML = `
    <div class="pagamento-sucesso">
      <span class="icone-sucesso" aria-hidden="true">✓</span>
      <b>Pagamento realizado com sucesso!</b>
      <span>O boleto foi atualizado para o status PAGO.</span>
    </div>
    <div class="modal-linha"><span>Descrição</span><b>${boletoEmPagamento.descricao}</b></div>
    <div class="modal-linha"><span>Valor pago</span><b>${formatarMoeda(boletoEmPagamento.valor)}</b></div>
    <div class="modal-linha"><span>Data</span><b>${new Date().toLocaleString("pt-BR")}</b></div>
    <div class="modal-linha"><span>Identificador</span><b>PG-${String(boletoEmPagamento.id).padStart(5, "0")}</b></div>`;
  document.getElementById("modalAviso").textContent = "Seu comprovante está disponível para download ou impressão.";
  document.getElementById("acoesPagamento").innerHTML = `
    <div class="tipo_cancelar p_lable" id="btnFecharComprovante" role="button" tabindex="0">Fechar</div>
    <div class="tipo_res p_lable" id="btnBaixarComprovante" role="button" tabindex="0">Baixar comprovante</div>
    <div class="tipo_tesouraria p_lable btn-imprimir" id="btnImprimirComprovante" role="button" tabindex="0">Imprimir</div>`;
}

function fecharPagamento() {
  if (processandoPagamento) return;
  boletoEmPagamento = null;
  document.getElementById("modalPagamento").style.display = "none";
  document.getElementById("modalPagamento").setAttribute("aria-hidden", "true");
  document.querySelector("#modalPagamento .titulo_aula").textContent = "Pagamento do boleto";
}

function gerarTextoComprovante(boleto) {
  const data = new Date().toLocaleString("pt-BR");
  return [
    "COMPROVANTE DE PAGAMENTO",
    "Instituição: Instituto Nacional de Telecomunicações",
    `Pagador: ${usuario.nome}`,
    `Matrícula: ${usuario.matricula}`,
    `Descrição: ${boleto.descricao}`,
    `Vencimento: ${formatarData(boleto.vencimento)}`,
    `Valor: ${formatarMoeda(boleto.valor)}`,
    `Data do pagamento: ${data}`,
    `Identificador: PG-${String(boleto.id).padStart(5, "0")}`,
    "",
    "Observação: comprovante gerado por uma simulação local. Não representa uma transação bancária real."
  ].join("\n");
}

function baixarComprovante(boleto) {
  if (!boleto) return;
  const arquivo = new Blob([gerarTextoComprovante(boleto)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");
  link.href = url;
  link.download = `comprovante-pagamento-${boleto.id}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function imprimirComprovante(boleto) {
  if (!boleto) return;
  const janela = window.open("", "_blank", "width=700,height=700");
  if (!janela) {
    alert("O navegador bloqueou a janela de impressão. Permita pop-ups para este protótipo e tente novamente.");
    return;
  }
  const texto = gerarTextoComprovante(boleto);
  janela.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Comprovante</title><style>body{font-family:Arial,sans-serif;padding:32px;line-height:1.7;color:#222}h1{font-size:20px}pre{white-space:pre-wrap;font:14px Arial,sans-serif;border:1px solid #ccc;padding:20px;border-radius:8px}</style></head><body><h1>Comprovante de pagamento</h1><pre>${texto.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</pre><script>window.onload=()=>window.print()<\/script></body></html>`);
  janela.document.close();
}

async function confirmarPagamento() {
  if (!boletoEmPagamento || processandoPagamento || boletoEmPagamento.pago) return;
  processandoPagamento = true;
  mostrarCarregamentoPagamento();

  // Simula o tempo de resposta de um serviço de pagamento.
  await new Promise(resolve => setTimeout(resolve, 1800));

  // Em um projeto com backend, esta atualização ocorreria somente após a resposta de aprovação.
  boletoEmPagamento.pago = true;
  processandoPagamento = false;
  renderBoletos();
  mostrarPagamentoAprovado();
}

// Delegação de eventos: os botões do modal são recriados conforme cada etapa do fluxo.
document.getElementById("acoesPagamento").addEventListener("click", (e) => {
  const id = e.target.id;
  if (id === "btnCancelarPgto" || id === "btnFecharComprovante") fecharPagamento();
  if (id === "btnConfirmarPagamento") confirmarPagamento();
  if (id === "btnBaixarComprovante") baixarComprovante(boletoEmPagamento);
  if (id === "btnImprimirComprovante") imprimirComprovante(boletoEmPagamento);
});

document.getElementById("listaBoletos").addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-pagar");
  if (btn) abrirPagamento(Number(btn.dataset.id));
});

document.getElementById("modalPagamento").addEventListener("click", (e) => {
  if (e.target.id === "modalPagamento" && !processandoPagamento) fecharPagamento();
});
