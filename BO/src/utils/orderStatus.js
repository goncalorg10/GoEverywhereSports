export const STATUS_LABELS = {
  pendente:    'Pendente',
  confirmado:  'Confirmado',
  atribuido:   'Atribuído',
  em_recolha:  'Em Recolha',
  em_transito: 'Em Trânsito',
  no_destino:  'No Destino',
  entregue:    'Entregue',
  trocado:     'Trocado',
  cancelado:   'Cancelado',
  rejeitado:   'Rejeitado',
}

// bg / color / dot — light backgrounds (Dashboard, Encomendas, Detalhe, Definições)
const LIGHT = {
  pendente:    { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' },
  confirmado:  { bg: '#EFF6FF', color: '#1D4ED8', dot: '#3B82F6' },
  atribuido:   { bg: '#EEF2FF', color: '#4338CA', dot: '#818CF8' },
  em_recolha:  { bg: '#FFFBEB', color: '#92400E', dot: '#F59E0B' },
  em_transito: { bg: '#FFF7ED', color: '#9A3412', dot: '#F97316' },
  no_destino:  { bg: '#F0FDFA', color: '#0F766E', dot: '#14B8A6' },
  entregue:    { bg: '#F0FDF4', color: '#166534', dot: '#22C55E' },
  trocado:     { bg: '#FAF5FF', color: '#6B21A8', dot: '#A855F7' },
  cancelado:   { bg: '#FEF2F2', color: '#991B1B', dot: '#EF4444' },
  rejeitado:   { bg: '#FFF1F2', color: '#9F1239', dot: '#F43F5E' },
}

// bg / color — dark backgrounds (Monitorização)
const DARK = {
  pendente:    { bg: 'rgba(148,163,184,0.12)', color: '#94A3B8' },
  confirmado:  { bg: 'rgba(59,130,246,0.18)',  color: '#93C5FD' },
  atribuido:   { bg: 'rgba(129,140,248,0.18)', color: '#A5B4FC' },
  em_recolha:  { bg: 'rgba(245,158,11,0.18)',  color: '#FCD34D' },
  em_transito: { bg: 'rgba(249,115,22,0.18)',  color: '#FDBA74' },
  no_destino:  { bg: 'rgba(20,184,166,0.18)',  color: '#5EEAD4' },
  entregue:    { bg: 'rgba(34,197,94,0.18)',   color: '#86EFAC' },
  trocado:     { bg: 'rgba(168,85,247,0.18)',  color: '#D8B4FE' },
  cancelado:   { bg: 'rgba(239,68,68,0.18)',   color: '#FCA5A5' },
  rejeitado:   { bg: 'rgba(244,63,94,0.18)',   color: '#FDA4AF' },
}

const FALLBACK_LIGHT = { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' }
const FALLBACK_DARK  = { bg: 'rgba(148,163,184,0.12)', color: '#94A3B8' }

export function statusChipStyle(status) {
  const c = LIGHT[status] ?? FALLBACK_LIGHT
  return { background: c.bg, color: c.color }
}

export function statusChipStyleDark(status) {
  const c = DARK[status] ?? FALLBACK_DARK
  return { background: c.bg, color: c.color }
}

export function statusDotColor(status) {
  return (LIGHT[status] ?? FALLBACK_LIGHT).dot
}

export const STATUS_LIGHT = LIGHT
