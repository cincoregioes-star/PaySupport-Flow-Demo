let tickets = JSON.parse(localStorage.getItem("paysupport_tickets_v2") || "[]");

function saveLocal(){
  localStorage.setItem("paysupport_tickets_v2", JSON.stringify(tickets));
}

function toggleMenu(){
  document.getElementById("menu").classList.toggle("open");
}

function fontUp(){
  const current = parseFloat(getComputedStyle(document.documentElement).fontSize);
  document.documentElement.style.fontSize = (current + 1) + "px";
}

function fontDown(){
  const current = parseFloat(getComputedStyle(document.documentElement).fontSize);
  document.documentElement.style.fontSize = Math.max(13, current - 1) + "px";
}

function fillSelects(){
  const diag = document.getElementById("diagProblem");
  const tk = document.getElementById("tkCategoria");
  const filter = document.getElementById("filterCategoria");

  diag.innerHTML = CATEGORIES.map(c => `<option>${c}</option>`).join("");
  tk.innerHTML = CATEGORIES.map(c => `<option>${c}</option>`).join("");
  filter.innerHTML = `<option value="">Todas as categorias</option>` + CATEGORIES.map(c => `<option>${c}</option>`).join("");

  document.getElementById("msgType").innerHTML = Object.keys(MESSAGE_TYPES).map(k => `<option>${k}</option>`).join("");
}

function priorityByImpact(basePriority, impact){
  if(impact.includes("saldo bloqueado") || impact.includes("sem vender") || impact.includes("reclamação pública")) return "Crítica";
  if(impact.includes("cancelar")) return "Alta";
  return basePriority;
}

function renderDiagnosis(){
  const problem = document.getElementById("diagProblem").value;
  const impact = document.getElementById("diagImpact").value;
  const profile = document.getElementById("diagProfile").value;
  const channel = document.getElementById("diagChannel").value;
  const flow = FLOWS[problem];
  const priority = priorityByImpact(flow.prioridade, impact);

  let output = `DIAGNÓSTICO GUIADO — PAYSUPPORT FLOW

Problema: ${problem}
Perfil do negócio: ${profile}
Canal: ${channel}
Impacto informado: ${impact}
Prioridade sugerida: ${priority}
Área responsável: ${flow.area}

Causa provável:
${flow.causa}

Passo a passo:
`;

  flow.passos.forEach((p, i) => output += `${i+1}. ${p}\n`);
  output += `\nEvidências necessárias:\n- ${flow.evidencias.join("\n- ")}`;
  output += `\n\nMensagem segura ao cliente:\n${flow.mensagem}`;
  output += `\n\nPróximo status recomendado:
${priority === "Crítica" ? "Abrir ticket crítico e escalar com evidências." : "Registrar ticket e acompanhar retorno."}`;

  document.getElementById("diagResult").innerText = output;
}

function useDiagnosisInTicket(){
  const problem = document.getElementById("diagProblem").value;
  const flow = FLOWS[problem];
  const impact = document.getElementById("diagImpact").value;

  document.getElementById("tkCategoria").value = problem;
  document.getElementById("tkPrioridade").value = priorityByImpact(flow.prioridade, impact);
  document.getElementById("tkArea").value = flow.area;
  document.getElementById("tkRelato").value = `Cliente informou: ${problem}. Impacto: ${impact}.`;
  document.getElementById("tkVerificacoes").value = `Fluxo sugerido:\n- ${flow.passos.join("\n- ")}\n\nEvidências necessárias:\n- ${flow.evidencias.join("\n- ")}`;
  document.getElementById("tkProximo").value = `Encaminhar para ${flow.area} com prioridade e evidências.`;
  previewTicket();
  location.hash = "#ticket";
}

function previewTicket(){
  const data = new Date().toLocaleString("pt-BR");
  const cliente = document.getElementById("tkCliente").value || "Identificação segura não informada";
  const cat = document.getElementById("tkCategoria").value;
  const pri = document.getElementById("tkPrioridade").value;
  const status = document.getElementById("tkStatus").value;
  const area = document.getElementById("tkArea").value;
  const relato = document.getElementById("tkRelato").value || "-";
  const ver = document.getElementById("tkVerificacoes").value || "-";
  const prox = document.getElementById("tkProximo").value || "-";

  const text = `TICKET DE SUPORTE — MEIOS DE PAGAMENTO

Data/hora: ${data}
Cliente/protocolo seguro: ${cliente}
Categoria: ${cat}
Prioridade: ${pri}
Status: ${status}
Área responsável: ${area}

Relato:
${relato}

Verificações realizadas:
${ver}

Próximo passo:
${prox}

Checklist de segurança:
- Não incluir CPF, cartão, senha ou dados bancários completos.
- Registrar evidências sem expor dados sensíveis.
- Não prometer liberação, taxa ou prazo sem confirmação oficial.`;

  document.getElementById("ticketPreview").innerText = text;
  return text;
}

function saveTicket(){
  const cliente = document.getElementById("tkCliente").value.trim();
  if(!cliente){
    alert("Informe uma identificação segura do atendimento.");
    return;
  }

  const ticket = {
    id: "PF-" + Date.now().toString().slice(-7),
    createdAt: new Date().toISOString(),
    cliente,
    categoria: document.getElementById("tkCategoria").value,
    prioridade: document.getElementById("tkPrioridade").value,
    status: document.getElementById("tkStatus").value,
    area: document.getElementById("tkArea").value,
    relato: document.getElementById("tkRelato").value.trim(),
    verificacoes: document.getElementById("tkVerificacoes").value.trim(),
    proximo: document.getElementById("tkProximo").value.trim()
  };

  tickets.unshift(ticket);
  saveLocal();
  previewTicket();
  renderAll();
  alert("Ticket salvo no navegador.");
}

function clearTicketForm(){
  ["tkCliente","tkRelato","tkVerificacoes","tkProximo"].forEach(id => document.getElementById(id).value = "");
  document.getElementById("tkStatus").value = "Aberto";
  document.getElementById("ticketPreview").innerText = `Preencha o formulário e clique em pré-visualizar.

Checklist do ticket:
• identificação segura, sem dados sensíveis;
• categoria correta do problema;
• prioridade conforme impacto no cliente;
• relato objetivo;
• verificações realizadas;
• próximo passo claro;
• área responsável definida.`;
}

function renderKB(){
  const q = (document.getElementById("kbSearch").value || "").toLowerCase();
  const tbody = document.getElementById("kbTable");
  const rows = KNOWLEDGE.filter(r => r.join(" ").toLowerCase().includes(q));
  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><b>${r[0]}</b></td>
      <td>${r[1]}</td>
      <td>${r[2]}</td>
      <td>${r[3]}</td>
    </tr>
  `).join("");
}

function renderMessage(){
  const type = document.getElementById("msgType").value;
  const tone = document.getElementById("msgTone").value;
  const canal = document.getElementById("msgCanal").value;
  let msg = MESSAGE_TYPES[type];

  if(tone === "Empático"){
    msg = "Entendo sua preocupação e o impacto que isso pode causar na sua operação. " + msg;
  }
  if(tone === "Formal"){
    msg = "Prezado(a), registraremos sua solicitação para análise. " + msg;
  }
  if(tone === "Retenção comercial"){
    msg = msg + " Antes de qualquer cancelamento, posso verificar se existe uma alternativa de plano, taxa ou suporte que resolva a situação.";
  }

  document.getElementById("msgResult").innerText =
`Canal: ${canal}
Situação: ${type}
Tom: ${tone}

${msg}

Próximo passo:
Vou registrar o caso, validar as informações e retornar com orientação conforme o fluxo responsável.`;
}

function calcAudit(){
  const fat = num("fatMensal");
  const pd = num("percDebito") / 100;
  const pc = num("percCredito") / 100;
  const pp = num("percParcelado") / 100;

  const debDif = Math.max(0, num("debAplicado") - num("debPrometido"));
  const credDif = Math.max(0, num("credAplicado") - num("credPrometido"));
  const parcDif = Math.max(0, num("parcAplicado") - num("parcPrometido"));

  const impactDeb = fat * pd * debDif / 100;
  const impactCred = fat * pc * credDif / 100;
  const impactParc = fat * pp * parcDif / 100;
  const total = impactDeb + impactCred + impactParc;

  document.getElementById("auditResult").innerText =
`AUDITORIA DE PROMESSA COMERCIAL

Faturamento mensal estimado: R$ ${money(fat)}

Impacto mensal estimado por divergência:
Débito: R$ ${money(impactDeb)} — diferença de ${debDif.toFixed(2)} p.p.
Crédito à vista: R$ ${money(impactCred)} — diferença de ${credDif.toFixed(2)} p.p.
Parcelado: R$ ${money(impactParc)} — diferença de ${parcDif.toFixed(2)} p.p.

Impacto mensal total estimado: R$ ${money(total)}
Impacto anual estimado: R$ ${money(total * 12)}

Ação recomendada:
1. Anexar proposta/print/protocolo da condição prometida.
2. Conferir plano ativo, data de ativação e regra de faturamento mínimo.
3. Validar se a diferença é taxa, aluguel, antecipação ou parcelamento.
4. Escalar para Comercial/Relacionamento com cálculo de impacto.
5. Registrar categoria "Taxas divergentes" para análise de causa raiz.`;
}

function calcReceivable(){
  const valor = num("recValor");
  const tipo = document.getElementById("recTipo").value;
  const parcelas = Math.max(1, num("recParcelas"));
  const taxa = num("recTaxa");
  const antecipacao = document.getElementById("recAntecipacao").value;

  const liquido = valor * (1 - taxa / 100);
  let prazo = "Conferir agenda de recebíveis no extrato oficial.";
  if(tipo === "Pix") prazo = "Normalmente imediato, sujeito à conciliação e status da conta.";
  if(tipo === "Débito") prazo = "Referência operacional comum: D+1 útil, salvo plano diferente.";
  if(tipo === "Crédito à vista") prazo = antecipacao === "Sim" ? "Com antecipação: pode cair antes do ciclo normal conforme plano." : "Sem antecipação: normalmente segue ciclo de crédito.";
  if(tipo === "Crédito parcelado") prazo = antecipacao === "Sim" ? "Com antecipação: parcelas podem ser antecipadas com desconto adicional." : "Sem antecipação: parcelas seguem agenda mensal.";
  if(tipo === "Link de pagamento") prazo = "Depende do produto, antifraude, modalidade escolhida e conta de destino.";

  let agenda = "";
  if(tipo === "Crédito parcelado"){
    for(let i=1;i<=parcelas;i++){
      agenda += `Parcela ${i}: bruto R$ ${money(valor/parcelas)} | previsão referencial D+${i*30}\n`;
    }
  }

  document.getElementById("recResult").innerText =
`SIMULAÇÃO OPERACIONAL DE RECEBÍVEIS

Valor bruto: R$ ${money(valor)}
Tipo: ${tipo}
Parcelas: ${parcelas}
Taxa estimada: ${taxa.toFixed(2)}%
Antecipação ativa: ${antecipacao}

Valor líquido estimado: R$ ${money(liquido)}
Desconto estimado: R$ ${money(valor - liquido)}

Prazo:
${prazo}

${agenda}

Mensagem ao cliente:
A previsão depende do plano contratado, modalidade da venda, antecipação, calendário bancário, conciliação e eventual análise da transação. Vamos confirmar no extrato/agenda oficial.`;
}

function renderTickets(){
  const list = document.getElementById("ticketList");
  const st = document.getElementById("filterStatus").value;
  const cat = document.getElementById("filterCategoria").value;

  let data = tickets.filter(t => (!st || t.status === st) && (!cat || t.categoria === cat));

  if(!data.length){
    list.innerHTML = `<div class="card"><p class="muted">Nenhum ticket encontrado.</p></div>`;
    return;
  }

  list.innerHTML = data.map(t => `
    <article class="ticket-item">
      <div>
        <b>${t.id} — ${escapeHTML(t.cliente)}</b>
        <div class="ticket-meta">
          <span class="badge ${className(t.prioridade)}">${t.prioridade}</span>
          <span class="badge status">${t.status}</span>
          <span class="badge status">${t.categoria}</span>
          <span class="badge status">${t.area}</span>
        </div>
        <p><b>Relato:</b> ${escapeHTML(t.relato || "-")}</p>
        <p><b>Próximo passo:</b> ${escapeHTML(t.proximo || "-")}</p>
        <small class="muted">${new Date(t.createdAt).toLocaleString("pt-BR")}</small>
      </div>
      <div class="ticket-actions">
        <select onchange="updateTicketStatus('${t.id}', this.value)">
          ${["Aberto","Em análise","Aguardando cliente","Escalado","Resolvido"].map(s => `<option ${t.status===s?"selected":""}>${s}</option>`).join("")}
        </select>
        <button class="btn secondary" onclick="copyTicket('${t.id}')">Copiar</button>
        <button class="btn danger" onclick="deleteTicket('${t.id}')">Excluir</button>
      </div>
    </article>
  `).join("");
}

function updateTicketStatus(id, status){
  const t = tickets.find(x => x.id === id);
  if(t){ t.status = status; saveLocal(); renderAll(); }
}

function deleteTicket(id){
  if(!confirm("Excluir este ticket local?")) return;
  tickets = tickets.filter(t => t.id !== id);
  saveLocal();
  renderAll();
}

function copyTicket(id){
  const t = tickets.find(x => x.id === id);
  if(!t) return;
  const txt = `TICKET ${t.id}
Cliente/protocolo seguro: ${t.cliente}
Categoria: ${t.categoria}
Prioridade: ${t.prioridade}
Status: ${t.status}
Área: ${t.area}

Relato:
${t.relato || "-"}

Verificações:
${t.verificacoes || "-"}

Próximo passo:
${t.proximo || "-"}`;
  copyText(txt);
}

function renderPanel(){
  const total = tickets.length;
  const criticos = tickets.filter(t => t.prioridade === "Crítica").length;
  const resolvidos = tickets.filter(t => t.status === "Resolvido").length;
  const pct = total ? Math.round((resolvidos / total) * 100) : 0;

  const cats = countBy(tickets, "categoria");
  const stats = countBy(tickets, "status");
  const leader = Object.entries(cats).sort((a,b)=>b[1]-a[1])[0];

  setText("mTotal", total);
  setText("mCriticos", criticos);
  setText("mResolvidos", resolvidos);
  setText("mCategoria", leader ? leader[0].split(" ")[0] : "-");

  setText("heroTickets", total);
  setText("heroCriticos", criticos);
  setText("heroResolvidos", pct + "%");

  renderBars("categoryBars", cats);
  renderBars("statusBars", stats);
}

function renderBars(id, obj){
  const el = document.getElementById(id);
  const entries = Object.entries(obj);
  if(!entries.length){
    el.innerHTML = `<p class="muted">Sem dados ainda.</p>`;
    return;
  }
  const max = Math.max(...entries.map(e => e[1]));
  el.innerHTML = entries.sort((a,b)=>b[1]-a[1]).map(([k,v]) => `
    <div class="bar-row">
      <div class="bar-label"><span>${k}</span><b>${v}</b></div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.max(8, (v/max)*100)}%"></div></div>
    </div>
  `).join("");
}

function seedDemo(){
  if(tickets.length && !confirm("Adicionar dados demo aos dados atuais?")) return;
  const now = new Date();
  const demo = [
    ["Restaurante Centro", "Saldo bloqueado / retenção", "Crítica", "Escalado", "Risco / compliance"],
    ["Loja Bairro Norte", "Taxas divergentes", "Alta", "Em análise", "Comercial / relacionamento"],
    ["Mercadinho Avenida", "Maquininha sem conexão", "Alta", "Aberto", "Suporte técnico"],
    ["Salão de beleza", "Prazo de recebimento", "Alta", "Aguardando cliente", "Financeiro / recebíveis"],
    ["Lanchonete delivery", "Falha de transação", "Alta", "Resolvido", "Suporte técnico"],
    ["Cliente serviços", "Cancelamento / cobrança", "Alta", "Em análise", "Comercial / relacionamento"]
  ].map((d,i)=>({
    id:"PF-DEMO-" + (i+1),
    createdAt:new Date(now.getTime()-i*3600000).toISOString(),
    cliente:d[0],
    categoria:d[1],
    prioridade:d[2],
    status:d[3],
    area:d[4],
    relato:`Caso demonstrativo de ${d[1].toLowerCase()}.`,
    verificacoes:"Triagem inicial realizada e evidências solicitadas.",
    proximo:`Encaminhar para ${d[4]} e acompanhar retorno.`
  }));
  tickets = [...demo, ...tickets];
  saveLocal();
  renderAll();
}

function clearTickets(){
  if(!confirm("Limpar todos os tickets salvos neste navegador?")) return;
  tickets = [];
  saveLocal();
  renderAll();
}

function exportJSON(){
  const blob = new Blob([JSON.stringify(tickets, null, 2)], {type:"application/json"});
  downloadBlob(blob, "paysupport_tickets.json");
}

function exportCSV(){
  const headers = ["id","createdAt","cliente","categoria","prioridade","status","area","relato","verificacoes","proximo"];
  const csv = [headers.join(";")].concat(tickets.map(t => headers.map(h => `"${String(t[h] || "").replace(/"/g,'""')}"`).join(";"))).join("\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  downloadBlob(blob, "paysupport_tickets.csv");
}

function downloadBlob(blob, filename){
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function copyElement(id){
  copyText(document.getElementById(id).innerText);
}

function copyText(txt){
  navigator.clipboard.writeText(txt).then(()=>alert("Texto copiado.")).catch(()=>alert("Não foi possível copiar automaticamente."));
}

function renderAll(){
  renderPanel();
  renderTickets();
}

function num(id){ return Number(document.getElementById(id).value || 0); }
function money(v){ return Number(v || 0).toLocaleString("pt-BR", {minimumFractionDigits:2, maximumFractionDigits:2}); }
function setText(id, val){ document.getElementById(id).innerText = val; }
function countBy(arr, key){
  return arr.reduce((acc,item)=>{
    const k = item[key] || "Não informado";
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});
}
function className(s){
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"-");
}
function escapeHTML(str){
  return String(str || "").replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
}

fillSelects();
renderDiagnosis();
renderKB();
renderMessage();
calcAudit();
calcReceivable();
renderAll();
