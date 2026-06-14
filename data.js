const CATEGORIES = [
  "Taxas divergentes",
  "Saldo bloqueado / retenção",
  "Falha de transação",
  "Maquininha sem conexão",
  "Troca / manutenção",
  "Prazo de recebimento",
  "Cancelamento / cobrança",
  "Cadastro / conta",
  "Pix / link de pagamento"
];

const FLOWS = {
  "Taxas divergentes": {
    area: "Comercial / relacionamento",
    prioridade: "Alta",
    causa: "Condição prometida ainda não ativada, regra de faturamento mínimo, aluguel, antecipação ou divergência entre proposta e plano ativo.",
    passos: [
      "Solicitar print/proposta, protocolo, data da negociação e nome/canal de venda.",
      "Conferir taxa ativa, plano, data de ativação e regra de isenção.",
      "Calcular impacto mensal estimado para mostrar urgência.",
      "Escalar com evidências para Comercial/Relacionamento.",
      "Registrar causa raiz: promessa comercial, ativação, contrato ou comunicação."
    ],
    evidencias: ["print/proposta", "protocolo", "data da oferta", "plano ativo", "extrato com taxa aplicada"],
    mensagem: "Vou comparar a condição negociada com o plano ativo. Para agilizar, preciso do print/proposta ou protocolo da negociação e a data em que a condição foi oferecida."
  },
  "Saldo bloqueado / retenção": {
    area: "Risco / compliance",
    prioridade: "Crítica",
    causa: "Análise de risco, contestação, chargeback, divergência cadastral, suspeita de fraude ou documentação insuficiente.",
    passos: [
      "Identificar valor, data, modalidade, comprovante, NSU/autorização e conta de recebimento.",
      "Verificar se existe análise, contestação ou pendência cadastral.",
      "Solicitar documentos que comprovem venda, entrega ou prestação do serviço.",
      "Escalar com impacto financeiro claro.",
      "Evitar prometer liberação; informar que será analisado pela área responsável."
    ],
    evidencias: ["comprovante de venda", "nota fiscal/contrato", "comprovante de entrega", "dados da transação", "histórico de contato"],
    mensagem: "Entendo o impacto de ficar sem acesso ao valor. Vou registrar com prioridade e encaminhar para análise da área responsável com as evidências da transação."
  },
  "Falha de transação": {
    area: "Suporte técnico",
    prioridade: "Alta",
    causa: "Timeout, comunicação com bandeira/emissor, instabilidade de rede, terminal lento ou recusa do banco emissor.",
    passos: [
      "Coletar mensagem exata do erro, horário, valor, bandeira e se apareceu no app do comprador.",
      "Verificar se ocorreu com um cartão ou vários cartões.",
      "Checar sinal, bateria, versão do terminal e conexão.",
      "Orientar nova tentativa apenas quando status da transação estiver claro.",
      "Escalar para Produto/Engenharia se houver recorrência por modelo, região ou horário."
    ],
    evidencias: ["mensagem de erro", "horário", "valor", "bandeira", "modelo/serial", "comprovante ou ausência de comprovante"],
    mensagem: "Esse tipo de falha pode ocorrer na comunicação entre maquininha, bandeira e banco emissor. Preciso da mensagem exata exibida, horário e valor para orientar com segurança."
  },
  "Maquininha sem conexão": {
    area: "Suporte técnico",
    prioridade: "Alta",
    causa: "Sinal fraco, chip, Wi-Fi, roteador, região de baixa cobertura, configuração ou falha de hardware.",
    passos: [
      "Identificar se usa Wi-Fi, chip ou ambos.",
      "Reiniciar terminal e verificar bateria/sinal.",
      "Testar aproximação do roteador ou outra rede, quando possível.",
      "Mapear se o problema ocorre em uma região, loja, modelo ou operadora.",
      "Abrir visita/troca se persistir após triagem."
    ],
    evidencias: ["tipo de conexão", "modelo/serial", "print/foto da tela", "endereço/região", "testes feitos"],
    mensagem: "Vamos recuperar sua operação com uma triagem rápida. Confirme se a maquininha está no Wi-Fi ou chip e qual mensagem aparece na tela."
  },
  "Troca / manutenção": {
    area: "Logística / manutenção",
    prioridade: "Média",
    causa: "Equipamento errado, defeito físico, bateria, tela, impressão, lentidão ou necessidade de visita técnica.",
    passos: [
      "Confirmar modelo, serial e problema físico/técnico.",
      "Solicitar foto do equipamento e do erro, se houver.",
      "Verificar pedido anterior, entrega e endereço.",
      "Classificar como troca, visita técnica ou orientação remota.",
      "Acompanhar pedido até conclusão."
    ],
    evidencias: ["serial", "modelo", "foto do equipamento", "protocolo anterior", "endereço de atendimento"],
    mensagem: "Para resolver a troca/manutenção, preciso confirmar modelo, número de série e evidência do problema. Com isso abrimos o fluxo correto."
  },
  "Prazo de recebimento": {
    area: "Financeiro / recebíveis",
    prioridade: "Alta",
    causa: "Modalidade de pagamento, agenda de recebíveis, antecipação, feriado, conta de destino, contestação ou atraso no processamento.",
    passos: [
      "Identificar data, valor, modalidade e comprovante/NSU.",
      "Comparar prazo da modalidade com agenda de recebíveis.",
      "Verificar antecipação ativa, desconto e conta de destino.",
      "Checar se houve contestação ou retenção.",
      "Escalar se prazo venceu e valor não consta."
    ],
    evidencias: ["data da venda", "valor", "NSU/autorização", "extrato", "agenda de recebíveis"],
    mensagem: "Vou conferir a previsão conforme a modalidade da venda. Me envie data, valor, forma de pagamento e comprovante/NSU."
  },
  "Cancelamento / cobrança": {
    area: "Comercial / relacionamento",
    prioridade: "Alta",
    causa: "Insatisfação com taxa, aluguel, suporte, falha técnica, proposta de concorrente ou cobrança não compreendida.",
    passos: [
      "Entender motivo real do cancelamento.",
      "Validar plano, aluguel, regra de isenção, retirada de máquina e cobranças.",
      "Oferecer correção quando o problema for taxa, equipamento ou cobrança.",
      "Se cliente mantiver cancelamento, registrar protocolo e próximos passos.",
      "Marcar causa raiz para reduzir churn."
    ],
    evidencias: ["motivo do cancelamento", "plano ativo", "cobranças", "protocolo", "histórico de atendimento"],
    mensagem: "Entendo seu pedido. Antes de concluir, vou verificar se existe taxa, cobrança ou problema técnico que possa ser corrigido. Se preferir cancelar, registramos o protocolo e próximos passos."
  },
  "Cadastro / conta": {
    area: "Atendimento N1",
    prioridade: "Média",
    causa: "Documento pendente, divergência cadastral, conta de destino, alteração de dados ou inconsistência no cadastro.",
    passos: [
      "Identificar qual dado precisa ser corrigido sem expor informação sensível.",
      "Orientar envio pelo canal oficial e seguro.",
      "Conferir se pendência bloqueia recebimento, venda ou envio de máquina.",
      "Registrar pendência e área responsável.",
      "Acompanhar até regularização."
    ],
    evidencias: ["tipo de pendência", "canal usado", "protocolo", "status cadastral"],
    mensagem: "Para sua segurança, dados cadastrais devem ser corrigidos pelo canal oficial. Vou registrar a pendência e orientar o caminho adequado."
  },
  "Pix / link de pagamento": {
    area: "Financeiro / recebíveis",
    prioridade: "Média",
    causa: "QR Code expirado, chave/configuração, conciliação, prazo de compensação, link inválido ou falha no app.",
    passos: [
      "Confirmar se é Pix na maquininha, app ou link de pagamento.",
      "Verificar valor, horário, comprovante e status no app.",
      "Conferir se QR/link foi gerado corretamente.",
      "Checar conciliação e conta de destino.",
      "Escalar se há comprovante de pagamento sem crédito."
    ],
    evidencias: ["comprovante Pix", "horário", "valor", "status no app", "tipo de QR/link"],
    mensagem: "Vou conferir o status do Pix/link. Envie horário, valor e comprovante para verificarmos se houve compensação, conciliação ou falha no registro."
  }
};

const KNOWLEDGE = [
  ["Taxa aplicada maior que prometida", "Plano não ativado, regra de faturamento ou antecipação", "Comparar proposta, contrato e taxa ativa", "houver impacto financeiro ou risco de cancelamento"],
  ["Saldo bloqueado", "Análise de risco, contestação ou pendência", "Coletar evidências da venda e escalar", "valor alto, prazo longo ou cliente sem caixa"],
  ["Timeout na venda", "Falha de comunicação terminal-bandeira-emissor", "Coletar horário, valor, bandeira e mensagem", "recorrente por modelo/região/horário"],
  ["Maquininha sem sinal", "Chip, Wi-Fi, cobertura ou roteador", "Reiniciar, testar rede e checar região", "cliente está sem vender"],
  ["Máquina lenta", "Software, rede, hardware ou modelo antigo", "Verificar versão, reiniciar e mapear recorrência", "afetar operação de balcão"],
  ["Equipamento errado", "Erro logístico ou troca mal registrada", "Conferir pedido, modelo e serial", "cliente recebeu modelo diferente do contratado"],
  ["Bobina/impressão", "Bobina incorreta, tampa, impressora ou configuração", "Orientar troca da bobina e teste", "falha física persistente"],
  ["Venda não caiu", "Prazo, agenda, antecipação, feriado ou retenção", "Comparar venda com agenda/extrato", "prazo venceu ou valor é crítico"],
  ["Cobrança de aluguel", "Regra de isenção não atingida ou plano ativo", "Validar faturamento mínimo e contrato", "cliente alega isenção negociada"],
  ["Cancelamento sem baixa", "Máquina não devolvida ou fluxo incompleto", "Gerar protocolo e checklist de devolução", "continua cobrando após cancelamento"],
  ["Pix não aparece", "Conciliação, conta de destino ou comprovante inválido", "Conferir comprovante e status no app", "cliente tem comprovante e não recebeu"],
  ["Cadastro pendente", "Documento, conta ou dados divergentes", "Orientar correção em canal seguro", "bloqueia recebimento ou ativação"]
];

const MESSAGE_TYPES = {
  "Cliente irritado": "Entendo sua insatisfação. Vou tratar o caso com prioridade, registrar as informações corretamente e encaminhar para a área responsável com o histórico completo.",
  "Taxa divergente": "Vou comparar a condição que foi negociada com o plano ativo. Envie a proposta, print ou protocolo para que o caso seja revisado com evidência.",
  "Saldo bloqueado": "Compreendo o impacto no caixa. Vou registrar o caso com prioridade e orientar quais documentos ajudam na análise do valor.",
  "Falha técnica": "Vamos fazer uma triagem objetiva para identificar se o problema é conexão, terminal, bandeira ou banco emissor.",
  "Cancelamento": "Entendo o pedido de cancelamento. Antes de concluir, vou verificar se há taxa, cobrança ou problema técnico que possa ser corrigido.",
  "Recebimento atrasado": "Vou conferir a previsão conforme modalidade da venda, agenda de recebíveis e status no extrato.",
  "Troca de máquina": "Para abrir o fluxo correto, preciso confirmar modelo, número de série e evidência do problema apresentado."
};
