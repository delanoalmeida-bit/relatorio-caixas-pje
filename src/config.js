/**
 * Ajustes de comportamento do Relatório de Triagem — 1º grau (Varas do Trabalho).
 * Altere aqui (e não espalhado pelo código). Depois rode `npm run build`.
 */
export const CONFIG = Object.freeze({
  VERSAO: '1.0.0-vt',

  // Caixa do Painel Global do PJe 1º grau. Descoberto no TRT-16 (2ª VT de São Luís):
  // "Minutar Despacho" = agrupamento 16 (no 2º grau, a Triagem é o 12).
  // Caixa padrão (usada quando o script é colado no Console, sem botão).
  AGRUPAMENTO: 16,
  NOME_CAIXA: 'Minutar Despacho',

  // Um botão (favorito) para cada caixa da página de instalação.
  // Números conferidos no TRT-16 em 07/11/2026 (GET /agrupamentotarefas/{id}).
  CAIXAS: [
    { id: 16, nome: 'Minutar Despacho' },
    { id: 9, nome: 'Minutar Sentença' },
    { id: 23, nome: 'Minutar Sentenças - Con' },
    { id: 24, nome: 'Minutar Sentenças - Liq/Exec' },
    { id: 14, nome: 'Prazos Vencidos' },
    { id: 8, nome: 'Análises' },
    { id: 5, nome: 'Comunicação e Expedientes' }
  ],

  // A lista vem em páginas: a 1ª sozinha (diz quantas são), as demais em paralelo.
  TAMANHO_PAGINA_LISTAGEM: 100,
  TEMPO_LIMITE_LISTAGEM_MS: 120000,

  // false = todos os processos da caixa (o responsável aparece na ficha).
  SOMENTE_SEM_RESPONSAVEL: false,

  // Busca a descrição da prioridade legal (idoso, doença grave etc.) quando o PJe indica uma.
  BUSCAR_PRIORIDADES: true,

  // Processos baixados ao mesmo tempo (cada um faz 3 ou 4 requisições).
  // Se o PJe responder "muitas requisições" (429), o número cai pela metade sozinho.
  CONCORRENCIA: 10,
  CONCORRENCIA_MINIMA: 2,

  TENTATIVAS: 3,
  ESPERA_BASE_MS: 500,
  TEMPO_LIMITE_REQUISICAO_MS: 30000,

  // Faixas de tempo na caixa (em dias), usadas no panorama.
  FAIXAS_DIAS: [30, 60, 90, 120, 180],

  // Endereço publicado do gerador (o favorito só carrega este arquivo).
  URL_SCRIPT: 'https://delanoalmeida-bit.github.io/relatorio-caixas-pje/relatorio.js',

  // Botões de "entradas de ontem" (arquivo .md para o assistente de triagem diária).
  URL_SCRIPT_ENTRADAS: 'https://delanoalmeida-bit.github.io/relatorio-caixas-pje/entradas.js',
  CAIXAS_ENTRADAS: [
    { id: 16, nome: 'Minutar Despacho' }
  ],

  // Divisão entre os assistentes de juiz pelo dígito final (nativo do PJe: 7º algarismo do
  // sequencial, 0017784-75.2024... → 4; físico: 5º algarismo, 0132300-70.2008... → 3).
  // Desde nov/2026: Fábio Henrique (Dr. Saulo), Calebe (Dra. Márcia), Izabela (Dr. Sergei).
  // O final 0 reveza a cada 4 meses: regras com "desde"/"ate" (AAAA-MM-DD, inclusive).
  // Depois do último período do 0, o arquivo mostra "?" até alguém acrescentar o próximo.
  // Alterar aqui quando a lotação mudar.
  DIVISAO_ASSISTENTES: [
    { digitos: [1, 2, 3], nome: 'Fábio Henrique' },
    { digitos: [4, 5, 6], nome: 'Calebe' },
    { digitos: [7, 8, 9], nome: 'Izabela' },
    { digitos: [0], nome: 'Izabela', ate: '2026-12-10' },
    { digitos: [0], nome: 'Calebe', desde: '2026-12-11', ate: '2027-04-10' }
  ]
});
