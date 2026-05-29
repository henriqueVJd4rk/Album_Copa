// ─────────────────────────────────────────────────────────────────────────────
// DATA.JS — Álbum Copa 2026 (baseado na planilha oficial esportesdp.com.br)
// Código do álbum: 005460ABR
// Dados exatamente conforme o PDF — Grupos A a L
// ─────────────────────────────────────────────────────────────────────────────

const GRUPOS = [
  {
    id: 'A', teams: [
      { name: 'México',        code: 'MEX', flag: 'MEX' },
      { name: 'África do Sul', code: 'RSA', flag: 'RSA' },
      { name: 'Coreia do Sul', code: 'KOR', flag: 'KOR' },
      { name: 'Rep. Tcheca',   code: 'CZE', flag: 'CZE' },
    ]
  },
  {
    id: 'B', teams: [
      { name: 'Canadá',  code: 'CAN', flag: 'CAN' },
      { name: 'Bósnia',  code: 'BIH', flag: 'BIH' },
      { name: 'Catar',   code: 'QAT', flag: 'QAT' },
      { name: 'Suíça',   code: 'SUI', flag: 'SUI' },
    ]
  },
  {
    id: 'C', teams: [
      { name: 'Brasil',   code: 'BRA', flag: 'BRA' },
      { name: 'Marrocos', code: 'MAR', flag: 'MAR' },
      { name: 'Haiti',    code: 'HAI', flag: 'HAI' },
      { name: 'Escócia',  code: 'SCO', flag: 'SCO' },
    ]
  },
  {
    id: 'D', teams: [
      { name: 'Estados Unidos', code: 'USA', flag: 'USA' },
      { name: 'Paraguai',       code: 'PAR', flag: 'PAR' },
      { name: 'Austrália',      code: 'AUS', flag: 'AUS' },
      { name: 'Turquia',        code: 'TUR', flag: 'TUR' },
    ]
  },
  {
    id: 'E', teams: [
      { name: 'Alemanha',        code: 'GER', flag: 'GER' },
      { name: 'Curaçao',         code: 'CUW', flag: 'CUW' },
      { name: 'Costa do Marfim', code: 'CIV', flag: 'CIV' },
      { name: 'Equador',         code: 'ECU', flag: 'ECU' },
    ]
  },
  {
    id: 'F', teams: [
      { name: 'Holanda',  code: 'NED', flag: 'NED' },
      { name: 'Japão',    code: 'JPN', flag: 'JPN' },
      { name: 'Suécia',   code: 'SWE', flag: 'SWE' },
      { name: 'Tunísia',  code: 'TUN', flag: 'TUN' },
    ]
  },
  {
    id: 'G', teams: [
      { name: 'Bélgica',       code: 'BEL', flag: 'BEL' },
      { name: 'Egito',         code: 'EGY', flag: 'EGY' },
      { name: 'Irã',           code: 'IRN', flag: 'IRN' },
      { name: 'Nova Zelândia', code: 'NZL', flag: 'NZL' },
    ]
  },
  {
    id: 'H', teams: [
      { name: 'Espanha',        code: 'ESP', flag: 'ESP' },
      { name: 'Cabo Verde',     code: 'CPV', flag: 'CPV' },
      { name: 'Arábia Saudita', code: 'KSA', flag: 'KSA' },
      { name: 'Uruguai',        code: 'URU', flag: 'URU' },
    ]
  },
  {
    id: 'I', teams: [
      { name: 'França',   code: 'FRA', flag: 'FRA' },
      { name: 'Senegal',  code: 'SEN', flag: 'SEN' },
      { name: 'Iraque',   code: 'IRQ', flag: 'IRQ' },
      { name: 'Noruega',  code: 'NOR', flag: 'NOR' },
    ]
  },
  {
    id: 'J', teams: [
      { name: 'Argentina', code: 'ARG', flag: 'ARG' },
      { name: 'Argélia',   code: 'ALG', flag: 'ALG' },
      { name: 'Áustria',   code: 'AUT', flag: 'AUT' },
      { name: 'Jordânia',  code: 'JOR', flag: 'JOR' },
    ]
  },
  {
    id: 'K', teams: [
      { name: 'Portugal',    code: 'POR', flag: 'POR' },
      { name: 'Congo',       code: 'COD', flag: 'COD' },
      { name: 'Uzbequistão', code: 'UZB', flag: 'UZB' },
      { name: 'Colômbia',    code: 'COL', flag: 'COL' },
    ]
  },
  {
    id: 'L', teams: [
      { name: 'Inglaterra', code: 'ENG', flag: 'ENG' },
      { name: 'Croácia',    code: 'CRO', flag: 'CRO' },
      { name: 'Gana',       code: 'GHA', flag: 'GHA' },
      { name: 'Panamá',     code: 'PAN', flag: 'PAN' },
    ]
  },
];

// ── Tipos de figurinha por seleção (posições 00 + 1–20) ──────────────────────
const TIPOS = [
  { pos: 1,  label: 'Escudo',           emoji: '🛡️', shiny: false },
  { pos: 2,  label: 'Estádio Sede',     emoji: '🏟️', shiny: false },
  { pos: 3,  label: 'Goleiro Titular',  emoji: '🧤', shiny: false },
  { pos: 4,  label: 'Goleiro Reserva',  emoji: '🧤', shiny: false },
  { pos: 5,  label: 'Lateral Direito',  emoji: '➡️', shiny: false },
  { pos: 6,  label: 'Lateral Esquerdo', emoji: '⬅️', shiny: false },
  { pos: 7,  label: 'Zagueiro 1',       emoji: '🛡️', shiny: false },
  { pos: 8,  label: 'Zagueiro 2',       emoji: '🛡️', shiny: false },
  { pos: 9,  label: 'Volante 1',        emoji: '⚙️', shiny: false },
  { pos: 10, label: 'Volante 2',        emoji: '⚙️', shiny: false },
  { pos: 11, label: 'Meia Armador',     emoji: '🎯', shiny: false },
  { pos: 12, label: 'Meia Ofensivo',    emoji: '✨', shiny: false },
  { pos: 13, label: 'Ponta Direita',    emoji: '⚡', shiny: false },
  { pos: 14, label: 'Ponta Esquerda',   emoji: '⚡', shiny: false },
  { pos: 15, label: 'Centroavante',     emoji: '⚽', shiny: false },
  { pos: 16, label: 'Atacante Reserva', emoji: '⚽', shiny: false },
  { pos: 17, label: 'Capitão',          emoji: '🎖️', shiny: false },
  { pos: 18, label: 'Treinador',        emoji: '👔', shiny: false },
  { pos: 19, label: 'Torcida/Mascote',  emoji: '🎉', shiny: false },
  { pos: 20, label: 'Especial ⭐',      emoji: '⭐', shiny: true  },
];

// ── FIFA World Cup History (FWC) — figurinhas 9 a 19 ────────────────────────
const FWC_STICKERS = [
  { id: 'FWC09', label: 'História: Uruguai 1930',      emoji: '🏆' },
  { id: 'FWC10', label: 'História: Brasil 1950',       emoji: '🏆' },
  { id: 'FWC11', label: 'História: Chile 1962',        emoji: '🏆' },
  { id: 'FWC12', label: 'História: México 1970',       emoji: '🏆' },
  { id: 'FWC13', label: 'História: Argentina 1978',    emoji: '🏆' },
  { id: 'FWC14', label: 'História: México 1986',       emoji: '🏆' },
  { id: 'FWC15', label: 'História: EUA 1994',          emoji: '🏆' },
  { id: 'FWC16', label: 'História: Alemanha 2006',     emoji: '🏆' },
  { id: 'FWC17', label: 'História: África do Sul 2010',emoji: '🏆' },
  { id: 'FWC18', label: 'História: Brasil 2014',       emoji: '🏆' },
  { id: 'FWC19', label: 'História: Qatar 2022',        emoji: '🏆' },
];

// ── Figurinhas Coca-Cola (CC1–CC14) ─────────────────────────────────────────
const COCA = [
  { id: 'CC01',  label: 'Coca-Cola CC1',  emoji: '🥤', shiny: false },
  { id: 'CC02',  label: 'Coca-Cola CC2',  emoji: '🥤', shiny: false },
  { id: 'CC03',  label: 'Coca-Cola CC3',  emoji: '🥤', shiny: false },
  { id: 'CC04',  label: 'Coca-Cola CC4',  emoji: '🥤', shiny: false },
  { id: 'CC05',  label: 'Coca-Cola CC5',  emoji: '🥤', shiny: false },
  { id: 'CC06',  label: 'Coca-Cola CC6',  emoji: '🥤', shiny: false },
  { id: 'CC07',  label: 'Coca-Cola CC7',  emoji: '🥤', shiny: false },
  { id: 'CC08',  label: 'Coca-Cola CC8',  emoji: '🥤', shiny: false },
  { id: 'CC09',  label: 'Coca-Cola CC9',  emoji: '🥤', shiny: false },
  { id: 'CC10',  label: 'Coca-Cola CC10', emoji: '🥤', shiny: false },
  { id: 'CC11',  label: 'Coca-Cola CC11', emoji: '🥤', shiny: false },
  { id: 'CC12',  label: 'Coca-Cola CC12', emoji: '🥤', shiny: false },
  { id: 'CC13',  label: 'Coca-Cola CC13', emoji: '🥤', shiny: false },
  { id: 'CC14',  label: 'Coca-Cola CC14', emoji: '🥤', shiny: true  },
];

// ── Extras gerais ────────────────────────────────────────────────────────────
const EXTRAS = [
  { id: 'E01', label: 'Troféu FIFA',            emoji: '🏆', shiny: true  },
  { id: 'E02', label: 'Bola Oficial',           emoji: '⚽', shiny: true  },
  { id: 'E03', label: 'Logo Copa 2026',         emoji: '🌎', shiny: true  },
  { id: 'E04', label: 'MetLife Stadium (NY)',   emoji: '🏟️', shiny: false },
  { id: 'E05', label: 'Estádio Azteca (MX)',    emoji: '🏟️', shiny: false },
  { id: 'E06', label: 'Rose Bowl (LA)',         emoji: '🏟️', shiny: false },
  { id: 'E07', label: 'Mascote Oficial',        emoji: '🦅', shiny: true  },
  { id: 'E08', label: 'Árbitro',               emoji: '🟨', shiny: false },
  { id: 'E09', label: 'VAR',                   emoji: '📺', shiny: false },
  { id: 'E10', label: 'Cerimônia de Abertura', emoji: '🎆', shiny: true  },
];

// ── Geração das figurinhas dos times ─────────────────────────────────────────
const STICKERS = [];
let globalIdx = 0;

GRUPOS.forEach(grupo => {
  grupo.teams.forEach(team => {
    const base = globalIdx * 21;
    TIPOS.forEach(tipo => {
      const num = base + tipo.pos;
      STICKERS.push({
        num,
        pos: tipo.pos,
        displayNum: tipo.pos === 0 ? '00' : String(tipo.pos).padStart(2, '0'),
        label: tipo.label,
        emoji: tipo.emoji,
        country: team.name,
        code: team.code,
        flag: team.flag,
        grupo: grupo.id,
        shiny: !!tipo.shiny,
      });
    });
    globalIdx++;
  });
});
