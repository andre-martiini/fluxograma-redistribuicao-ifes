export type OrientationMode = 'landscape' | 'portrait';

export interface CheckableItem {
  id: string;
  code?: string;
  label: string;
}

export interface FlowchartStage {
  id: string;
  stepNumber: string;
  title: string;
  actor: string;
  action: string;
  documentsLabel: string;
  items: CheckableItem[];
  legalBasis: string;
}

export interface DecisionBranch {
  id: string;
  condition: 'SIM' | 'NÃO';
  title: string;
  description: string;
  note?: string;
}

export interface DecisionStageData {
  id: string;
  stepNumber: string;
  title: string;
  actor: string;
  question: string;
  branches: DecisionBranch[];
  legalBasis: string;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    id: string;
    number: string;
    text: string;
    reference?: string;
  }[];
}

export const STAGE_1: FlowchartStage = {
  id: 'etapa-1',
  stepNumber: 'ETAPA 1',
  title: 'Autuação e Instrução Processual',
  actor: 'Campus de Origem / CGGP / DG',
  action: 'Autuar processo eletrônico (Sipac) e reunir a instrução inicial.',
  documentsLabel: 'Documentos obrigatórios',
  items: [
    {
      id: 'chk-1.1',
      code: '1.1',
      label:
        'Documento emitido pelo Diretor-Geral da unidade de lotação solicitando a redistribuição do servidor do Ifes à instituição de destino, dirigido à Reitora, com o link do edital de ingresso do servidor (na permuta, os links dos editais dos dois servidores);',
    },
    {
      id: 'chk-1.2',
      code: '1.2',
      label:
        'Documento emitido pelo(a) Reitor(a) da instituição de destino concordando com a redistribuição (se já houver) e informando o código de vaga desocupado;',
    },
    {
      id: 'chk-1.3',
      code: '1.3',
      label: 'ADCOVAGA da contrapartida (somente na redistribuição em contrapartida a código de vaga desocupado; não se aplica à permuta);',
    },
    {
      id: 'chk-1.4',
      code: '1.4',
      label: 'Ficha / dossiê funcional do servidor;',
    },
    {
      id: 'chk-1.5',
      code: '1.5',
      label:
        'Declaração da CGGP sobre licenças ou afastamentos (ou relatório de afastamentos do SIGEPE);',
    },
    {
      id: 'chk-1.6',
      code: '1.6',
      label: 'Portaria de estabilidade (comprovação de aprovação no estágio probatório);',
    },
    {
      id: 'chk-1.7',
      code: '1.7',
      label: '"Nada Consta" da Corregedoria do Ifes;',
    },
    {
      id: 'chk-1.8',
      code: '1.8',
      label: 'Declaração expressa do servidor concordando com a redistribuição.',
    },
  ],
  legalBasis: 'Art. 37 da Lei nº 8.112/1990; Portaria SEGRT/MGI nº 619/2023.',
};

export const STAGE_2: FlowchartStage = {
  id: 'etapa-2',
  stepNumber: 'ETAPA 2',
  title: 'Remessa à DRGP',
  actor: 'Gestão de Pessoas Central — Reitoria',
  action:
    'Análise técnica e jurídica da instrução processual, verificação de equivalência, controles (BPEq/QRSTAE) e conformidade normativa.',
  documentsLabel: 'Documentos / Atos',
  items: [
    {
      id: 'chk-2.1',
      label: 'Parecer / Nota Técnica da DRGP e encaminhamento à Reitoria.',
    },
  ],
  legalBasis:
    'Art. 37, I a VI da Lei nº 8.112/1990; Portaria SEGRT/MGI nº 619/2023; ON SEGEP/MP nº 7/2012.',
};

export const STAGE_3: FlowchartStage = {
  id: 'etapa-3',
  stepNumber: 'ETAPA 3',
  title: 'Análise e Anuência da Reitora',
  actor: 'Gabinete da Reitoria — Ifes',
  action: 'Avaliação institucional e assinatura da anuência pela dirigente máxima do Ifes.',
  documentsLabel: 'Documentos / Atos',
  items: [
    {
      id: 'chk-3.1',
      label: 'Despacho decisório de anuência da Reitora.',
    },
  ],
  legalBasis:
    'Art. 37 da Lei nº 8.112/1990; Portaria SEGRT/MGI nº 619/2023 (competência do dirigente máximo).',
};

export const STAGE_4: DecisionStageData = {
  id: 'etapa-4',
  stepNumber: 'ETAPA 4',
  title: 'Ponto de Decisão e Expedição de Ofício',
  actor: 'Reitoria Ifes',
  question:
    'O processo já contém o Ofício do(a) Reitor(a) da instituição de destino E o ADCOVAGA (exceto na permuta)?',
  branches: [
    {
      id: 'chk-4.sim',
      condition: 'SIM',
      title: 'Ofício da Reitora ao MEC',
      description: 'Emissão de Ofício da Reitora ao MEC encaminhando a instrução para prosseguimento.',
    },
    {
      id: 'chk-4.nao',
      condition: 'NÃO',
      title: 'Ofício à Instituição de Destino',
      description:
        'Emissão de Ofício da Reitora ao(à) Reitor(a) da instituição de destino solicitando a anuência formal e o código de vaga/ADCOVAGA.',
      note: 'Aguarda retorno para juntada aos autos',
    },
  ],
  legalBasis:
    'Portaria SEGRT/MGI nº 619/2023; Decreto nº 4.004/2001 (análise de ajuda de custo, vedada renúncia).',
};

export const STAGE_5: FlowchartStage = {
  id: 'etapa-5',
  stepNumber: 'ETAPA 5',
  title: 'Retorno à DRGP e Cadastro no SIMEC',
  actor: 'DRGP / MEC',
  action:
    'Retorno dos autos à DRGP para registro e tramitação eletrônica da intenção de redistribuição no SIMEC pelos perfis competentes, preparando o ato para publicação.',
  documentsLabel: 'Documentos / Atos',
  items: [
    {
      id: 'chk-5.1',
      label: 'Comprovante de cadastro e aprovações no SIMEC.',
    },
  ],
  legalBasis: 'Portaria SEGRT/MGI nº 619/2023; Manuais/Fluxos MEC-SIPEC (SIMEC).',
};

export const FLOWCHART_CHECK_IDS: string[] = [
  ...STAGE_1.items.map((item) => item.id),
  ...STAGE_2.items.map((item) => item.id),
  ...STAGE_3.items.map((item) => item.id),
  ...STAGE_4.branches.map((branch) => branch.id),
  ...STAGE_5.items.map((item) => item.id),
];

export const DRGP_CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: 'bloco-1',
    title: 'I. Autuação e Instrução Inicial (Campus / CGGP / DG)',
    subtitle: 'Itens 01 a 09',
    items: [
      {
        id: 'drgp-01',
        number: '01',
        text: 'Processo eletrônico devidamente autuado no Sipac com classificação, assunto e interessado corretos.',
        reference: 'Etapa 1 · Sipac',
      },
      {
        id: 'chk-1.1',
        number: '02',
        text: 'Documento do Diretor-Geral da unidade de lotação solicitando a redistribuição à Reitora, com o link do edital de ingresso do servidor (na permuta, um link para cada servidor).',
        reference: 'Item 1.1',
      },
      {
        id: 'chk-1.2',
        number: '03',
        text: 'Documento do(a) Reitor(a) da instituição de destino concordando e informando o código de vaga desocupado (se já houver).',
        reference: 'Item 1.2',
      },
      {
        id: 'chk-1.3',
        number: '04',
        text: 'ADCOVAGA da contrapartida emitido e anexado aos autos (só quando a contrapartida é código de vaga desocupado; não se aplica à permuta).',
        reference: 'Item 1.3',
      },
      {
        id: 'chk-1.4',
        number: '05',
        text: 'Ficha / dossiê funcional atualizado do servidor extraído do SIAPE/SIGEPE.',
        reference: 'Item 1.4',
      },
      {
        id: 'chk-1.5',
        number: '06',
        text: 'Declaração da CGGP sobre licenças ou afastamentos (ou relatório de afastamentos do SIGEPE).',
        reference: 'Item 1.5',
      },
      {
        id: 'chk-1.6',
        number: '07',
        text: 'Portaria de estabilidade comprovando aprovação no estágio probatório no cargo.',
        reference: 'Item 1.6',
      },
      {
        id: 'chk-1.7',
        number: '08',
        text: 'Certidão "Nada Consta" emitida pela Corregedoria do Ifes.',
        reference: 'Item 1.7',
      },
      {
        id: 'chk-1.8',
        number: '09',
        text: 'Declaração expressa e assinada do servidor concordando com a redistribuição.',
        reference: 'Item 1.8',
      },
    ],
  },
  {
    id: 'bloco-2',
    title: 'II. Conferência Técnica e Normativa (DRGP)',
    subtitle: 'Itens 10 a 14',
    items: [
      {
        id: 'drgp-10',
        number: '10',
        text: 'Verificação do interesse da Administração e manutenção da essência das atribuições do cargo.',
        reference: 'Art. 37, I e III · Lei 8.112/90',
      },
      {
        id: 'drgp-11',
        number: '11',
        text: 'Conferência de equivalência dos vencimentos, nível de escolaridade, especialidade e mesmo plano de cargos.',
        reference: 'Art. 37, II, IV e V · Lei 8.112/90',
      },
      {
        id: 'drgp-12',
        number: '12',
        text: 'Conferência dos controles institucionais de vagas e saldos (BPEq docente / QRSTAE técnico-administrativo).',
        reference: 'Etapa 2 · Controles DRGP',
      },
      {
        id: 'drgp-13',
        number: '13',
        text: 'Verificação de inexistência de vedações temporais/normativas e análise de ajuda de custo (vedada renúncia).',
        reference: 'Port. SEGRT/MGI 619/23 · Dec. 4.004/01',
      },
      {
        id: 'chk-2.1',
        number: '14',
        text: 'Emissão de Parecer / Nota Técnica da DRGP e encaminhamento formal à Reitoria.',
        reference: 'Etapa 2 · DRGP',
      },
    ],
  },
  {
    id: 'bloco-3',
    title: 'III. Decisão, Expedição de Ofícios e SIMEC',
    subtitle: 'Itens 15 a 19',
    items: [
      {
        id: 'chk-3.1',
        number: '15',
        text: 'Avaliação institucional e assinatura do Despacho Decisório de anuência pela Reitora do Ifes.',
        reference: 'Etapa 3 · Reitoria',
      },
      {
        id: 'chk-4.nao',
        number: '16',
        text: 'Se ausente anuência/ADCOVAGA do destino (ADCOVAGA não se aplica à permuta): expedição de Ofício da Reitora à instituição de destino e juntada do retorno.',
        reference: 'Etapa 4 · Caminho NÃO',
      },
      {
        id: 'chk-4.sim',
        number: '17',
        text: 'Com instrução completa (Ofício Reitor(a) destino + ADCOVAGA, este exceto na permuta): emissão de Ofício da Reitora ao MEC.',
        reference: 'Etapa 4 · Caminho SIM',
      },
      {
        id: 'chk-5.1',
        number: '18',
        text: 'Retorno à DRGP para registro e tramitação eletrônica da intenção de redistribuição no SIMEC.',
        reference: 'Etapa 5 · SIMEC',
      },
      {
        id: 'drgp-19',
        number: '19',
        text: 'Conferência das aprovações dos perfis competentes no SIMEC e acompanhamento da publicação no DOU.',
        reference: 'Etapa 5 · Publicação',
      },
    ],
  },
];

export const ALL_DRGP_ITEM_IDS: string[] = DRGP_CHECKLIST_GROUPS.flatMap((group) =>
  group.items.map((item) => item.id),
);
