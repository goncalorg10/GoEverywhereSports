<template>
  <div class="definicoes">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Definições do Sistema</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- Tipos de Entrega -->
    <section class="delivery-types">
      <div class="type-card type-card--economica">
        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        <span class="type-name">Económica</span>
        <span class="type-sub">Balanço 48H</span>
      </div>
      <div class="type-card type-card--standard">
        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6l4 2"/></svg>
        <span class="type-name">Standard</span>
        <span class="type-sub">Diário 24H</span>
      </div>
      <div class="type-card type-card--express">
        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 12h14M13 6l6 6-6 6"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M1 12h4M7 6l6 6-6 6" opacity="0.5"/></svg>
        <span class="type-name">Express</span>
        <span class="type-sub">Rápido 6H</span>
      </div>
      <div class="type-card type-card--flash">
        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        <span class="type-name">Flash</span>
        <span class="type-sub">Urgente 2H</span>
      </div>
      <div class="type-card type-card--ultra">
        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="ultra-icon"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2C12 2 7 6 7 12v3l-2 2v2h4v2h2v-2h2v2h2v-2h4v-2l-2-2v-3c0-6-5-10-5-10z"/><circle cx="12" cy="9" r="1.5" fill="currentColor" stroke="none"/></svg>
        <span class="type-name">Ultra</span>
        <span class="type-sub type-sub--gold">&lt; 60MIN</span>
      </div>
    </section>

    <!-- Tarifário -->
    <section class="tariff-section">
      <div class="tariff-head">
        <h2 class="section-title">Tabela de Tarifário</h2>
        <span class="section-sub">Custos operacionais por tipo de serviço</span>
      </div>
      <div class="tariff-table-wrap">
        <table>
          <thead>
            <tr>
              <th class="text-left">Tipo de Entrega</th>
              <th>Tempo de Entrega</th>
              <th>Custo Base</th>
              <th>Custo por Km</th>
            </tr>
          </thead>
          <tbody>
            <tr class="tr--alt">
              <td class="td-name">Económica</td>
              <td class="td-center td-muted">48h</td>
              <td class="td-center td-bold">€0,00</td>
              <td class="td-center td-muted">€0,40/km</td>
            </tr>
            <tr>
              <td class="td-name">Standard</td>
              <td class="td-center td-muted">24h</td>
              <td class="td-center td-bold">€5,00</td>
              <td class="td-center td-muted">€0,50/km</td>
            </tr>
            <tr class="tr--alt">
              <td class="td-name">Express</td>
              <td class="td-center td-muted">6h</td>
              <td class="td-center td-bold">€10,00</td>
              <td class="td-center td-muted">€0,65/km</td>
            </tr>
            <tr>
              <td class="td-name">Flash</td>
              <td class="td-center td-muted">2h</td>
              <td class="td-center td-bold">€15,00</td>
              <td class="td-center td-muted">€0,80/km</td>
            </tr>
            <tr>
              <td class="td-name td-name--lg">Ultra</td>
              <td class="td-center td-muted">&lt;60min</td>
              <td class="td-center td-bold">€20,00</td>
              <td class="td-center td-muted">€1,00/km</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Fluxo de Estados -->
    <section class="flow-section">
      <div class="flow-head">
        <h2 class="section-title">Fluxo de Estados de Entrega</h2>
        <span class="section-sub">Ciclo de vida de uma encomenda no sistema</span>
      </div>

      <!-- Step strip -->
      <div class="steps-strip">
        <template v-for="(step, i) in mainSteps" :key="step.code">
          <div class="step-node" :class="step.success && 'step-node--success'">
            <div class="step-num" :class="step.success && 'step-num--success'">
              <svg v-if="step.success" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
              <span v-else>{{ i + 1 }}</span>
            </div>
            <span class="step-chip" :style="statusChipStyle(step.statusKey)">{{ step.code }}</span>
            <p class="step-title">{{ step.title }}</p>
            <p class="step-desc">{{ step.desc }}</p>
          </div>
          <div v-if="i < mainSteps.length - 1" class="step-arrow">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </div>
        </template>
      </div>

      <!-- Bottom: terminal states + exchange -->
      <div class="flow-bottom">

        <div class="flow-card">
          <p class="flow-card-label">Estados Terminais</p>
          <div class="terminal-list">
            <div
              v-for="s in exitStates" :key="s.code"
              class="terminal-item"
              :style="{ background: STATUS_LIGHT[s.statusKey]?.bg, borderLeftColor: STATUS_LIGHT[s.statusKey]?.dot }"
            >
              <span class="terminal-chip" :style="statusChipStyle(s.statusKey)">{{ s.code }}</span>
              <div class="terminal-body">
                <p class="terminal-title">{{ s.title }}</p>
                <p class="terminal-desc">{{ s.desc }}</p>
                <span v-if="s.returns" class="terminal-returns">↩ regressa a {{ s.returns }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flow-card">
          <p class="flow-card-label">Fluxo de Troca de Tamanho</p>
          <p class="exchange-intro">Desencadeado no estado <strong>No Destino</strong> quando o cliente recusa o tamanho.</p>
          <div class="exchange-chain">
            <template v-for="(step, i) in exchangeChain" :key="i">
              <span class="exch-chip" :style="statusChipStyle(step.statusKey)">{{ step.label }}</span>
              <svg v-if="i < exchangeChain.length - 1" class="exch-arrow" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </template>
          </div>
          <p class="exchange-note">A encomenda original fica <strong>Trocada</strong>. A nova encomenda arranca em <strong>Em Recolha</strong> com o mesmo estafeta.</p>
        </div>

      </div>
    </section>

  </div>
</template>

<script setup>
import { statusChipStyle, STATUS_LIGHT } from '../utils/orderStatus'

const mainSteps = [
  {
    code: 'PENDENTE',
    statusKey: 'pendente',
    title: 'Pendente',
    desc: 'Encomenda criada pelo cliente no FO; aguarda confirmação pelo gestor no BO.',
    success: false
  },
  {
    code: 'CONFIRMADO',
    statusKey: 'confirmado',
    title: 'Confirmado',
    desc: 'Encomenda validada pelo gestor; aguarda atribuição a um estafeta disponível.',
    success: false
  },
  {
    code: 'ATRIBUÍDO',
    statusKey: 'atribuido',
    title: 'Atribuído',
    desc: 'Gestor atribuiu a entrega a um estafeta. O estafeta pode aceitar ou rejeitar a missão.',
    success: false
  },
  {
    code: 'EM RECOLHA',
    statusKey: 'em_recolha',
    title: 'Em Recolha',
    desc: 'Estafeta aceitou e está a dirigir-se à loja para recolher a encomenda.',
    success: false
  },
  {
    code: 'EM TRÂNSITO',
    statusKey: 'em_transito',
    title: 'Em Trânsito',
    desc: 'Encomenda recolhida na loja; estafeta em deslocação para o endereço de entrega.',
    success: false
  },
  {
    code: 'NO DESTINO',
    statusKey: 'no_destino',
    title: 'No Destino',
    desc: 'Estafeta chegou ao local de entrega; aguarda confirmação ou registo de troca.',
    success: false
  },
  {
    code: 'ENTREGUE',
    statusKey: 'entregue',
    title: 'Entregue',
    desc: 'Entrega confirmada pelo estafeta. Estado final — estafeta fica disponível novamente.',
    success: true
  },
]

const exitStates = [
  {
    code: 'REJEITADO',
    statusKey: 'rejeitado',
    title: 'Rejeitado',
    desc: 'O estafeta recusou a missão atribuída.',
    returns: 'Confirmado'
  },
  {
    code: 'CANCELADO',
    statusKey: 'cancelado',
    title: 'Cancelado',
    desc: 'Encomenda cancelada pelo gestor. Estado terminal.',
    returns: null
  },
  {
    code: 'TROCADO',
    statusKey: 'trocado',
    title: 'Trocado',
    desc: 'Troca de tamanho efetuada no local. Nova encomenda criada automaticamente.',
    returns: null
  },
]

const exchangeChain = [
  { label: 'No Destino',  statusKey: 'no_destino'  },
  { label: 'Troca',       statusKey: 'trocado'      },
  { label: 'Em Recolha',  statusKey: 'em_recolha'   },
  { label: 'Em Trânsito', statusKey: 'em_transito'  },
  { label: 'No Destino',  statusKey: 'no_destino'   },
  { label: 'Entregue',    statusKey: 'entregue'     },
]
</script>

<style scoped>
.definicoes { display: flex; flex-direction: column; gap: 2.5rem; padding-bottom: 2.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }
.section-title { font-size: 1.5rem; font-weight: 700; color: #111; margin-bottom: 0.25rem; }
.section-sub   { font-size: 0.625rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }

/* Delivery Types */
.delivery-types { display: flex; gap: 1rem; flex-wrap: wrap; }
.type-card { flex: 1; border-radius: 2rem; padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.75rem; cursor: pointer; box-shadow: 0 1px 2px rgba(0,0,0,0.05); transition: box-shadow 0.2s; color: #fff; }
.type-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
.type-card--economica { background: #D4C4AE; }
.type-card--standard  { background: #B89878; }
.type-card--express   { background: #9B7250; }
.type-card--flash     { background: #6B4226; }
.type-card--ultra     { background: #2C1A0E; border: 1px solid #4A2E18; transform: scale(1.05); box-shadow: 0 10px 25px rgba(0,0,0,0.2); z-index: 10; }
.type-name { font-size: 1.25rem; font-weight: 700; letter-spacing: 0.03em; }
.type-sub  { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.2em; opacity: 0.7; }
.type-sub--gold { color: #EACFA8; opacity: 1; }
.ultra-icon { color: #EACFA8; }

/* Tariff */
.tariff-section { margin-top: 1rem; }
.tariff-head { margin-bottom: 1.5rem; }
.tariff-table-wrap { background: #fff; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.04); border: 1px solid #f3f4f6; overflow: hidden; }
table { width: 100%; text-align: center; border-collapse: collapse; }
thead { background: #F8F7F3; border-bottom: 1px solid rgba(243,244,246,0.5); }
thead th { padding: 1.25rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.2em; color: #1f2937; }
.text-left { text-align: left; padding-left: 2.5rem !important; }
tbody tr { border-bottom: 1px solid #f9fafb; }
tbody tr:last-child { border-bottom: none; }
.tr--alt { background: #FDFCFB; }
tbody td { padding: 1.25rem 1.5rem; }
.td-name    { text-align: left; padding-left: 2.5rem; font-weight: 900; color: #111; font-size: 0.875rem; }
.td-name--lg { font-size: 1rem; }
.td-center  { text-align: center; }
.td-bold    { font-weight: 900; color: #111; }
.td-muted   { font-weight: 500; color: #6b7280; }

/* ── Flow ──────────────────────────────────────────────────── */
.flow-section { margin-top: 1rem; }
.flow-head { margin-bottom: 1.75rem; }

/* Step strip */
.steps-strip {
  display: flex;
  align-items: flex-start;
  background: #fff;
  border-radius: 1.5rem;
  padding: 2rem 1.75rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
  border: 1px solid #f0ece6;
  overflow-x: auto;
  margin-bottom: 1.5rem;
  gap: 0;
}

.step-node {
  flex: 1;
  min-width: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
  padding: 0 0.5rem;
}

.step-node--success .step-title { color: #1C1510; }

.step-num {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: #EAE5DC;
  color: #2D241C;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.step-num--success {
  background: #1C1510;
  color: #EACFA8;
}

.step-chip {
  font-size: 0.45rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 0.2rem 0.55rem;
  border-radius: 99px;
  white-space: nowrap;
}

.step-title {
  font-size: 0.6875rem;
  font-weight: 800;
  color: #374151;
  line-height: 1.25;
}

.step-desc {
  font-size: 0.5rem;
  font-weight: 500;
  color: #9ca3af;
  line-height: 1.45;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.step-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  padding-top: 0.6rem;
  color: #D1C9BC;
  margin: 0 2px;
}

/* Bottom grid */
.flow-bottom {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 1.5rem;
}

.flow-card {
  background: #fff;
  border-radius: 1.25rem;
  padding: 1.5rem 1.75rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #f0ece6;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.flow-card-label {
  font-size: 0.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #9ca3af;
}

/* Terminal states */
.terminal-list { display: flex; flex-direction: column; gap: 0.75rem; }

.terminal-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 0.875rem 1.1rem;
  border-radius: 0.875rem;
  border-left: 3px solid transparent;
}

.terminal-chip {
  font-size: 0.45rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.3rem 0.6rem;
  border-radius: 99px;
  flex-shrink: 0;
  margin-top: 0.15rem;
  white-space: nowrap;
}

.terminal-body { display: flex; flex-direction: column; gap: 0.2rem; }
.terminal-title { font-size: 0.8125rem; font-weight: 800; color: #111; }
.terminal-desc  { font-size: 0.6875rem; font-weight: 500; color: #6b7280; line-height: 1.45; }
.terminal-returns { font-size: 0.5625rem; font-weight: 800; color: #f59e0b; letter-spacing: 0.04em; }

/* Exchange */
.exchange-intro { font-size: 0.6875rem; color: #6b7280; line-height: 1.55; }
.exchange-intro strong { color: #111; }

.exchange-chain {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  background: #F8F5EF;
  border-radius: 0.875rem;
  padding: 1rem 1.25rem;
}

.exch-chip {
  font-size: 0.5rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.3rem 0.7rem;
  border-radius: 99px;
  white-space: nowrap;
}

.exch-arrow { color: #C9C3BB; flex-shrink: 0; }

.exchange-note {
  font-size: 0.6875rem;
  color: #6b7280;
  line-height: 1.55;
  border-top: 1px solid #EAE4D7;
  padding-top: 0.875rem;
}
.exchange-note strong { color: #111; }
</style>
