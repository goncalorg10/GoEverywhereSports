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
        <div>
          <h2 class="section-title">Tabela de Tarifário</h2>
          <span class="section-sub">Custos operacionais por tipo de serviço</span>
        </div>
        <button class="btn-edit">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          Editar Tarifário
        </button>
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
        <span class="section-sub">Definição do ciclo de vida do pedido</span>
      </div>
      <div class="flow-grid">

        <!-- Fluxo Principal -->
        <div class="flow-col">
          <div v-for="step in mainSteps" :key="step.num" :class="['flow-item', step.dark ? 'flow-item--dark' : '']">
            <div :class="['step-num', step.dark ? 'step-num--dark' : '']">{{ step.num }}</div>
            <div class="step-body">
              <h3 :class="['step-title', step.dark ? 'step-title--dark' : '']">{{ step.title }}</h3>
              <p :class="['step-desc', step.dark ? 'step-desc--dark' : '']">{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Estados Especiais -->
        <div class="flow-col">
          <div v-for="s in specialStates" :key="s.code" :class="['special-item', s.error ? 'special-item--error' : '']">
            <span :class="['special-code', s.error ? 'special-code--error' : '']">{{ s.code }}</span>
            <div class="special-body">
              <h3 :class="['special-title', s.error ? 'special-title--error' : '']">{{ s.title }}</h3>
              <p :class="['special-desc', s.error ? 'special-desc--error' : '']">{{ s.desc }}</p>
            </div>
          </div>
        </div>

      </div>
    </section>

  </div>
</template>

<script setup>
const mainSteps = [
  { num: '01', title: 'Pendente de Validação', desc: 'O pedido foi criado e está a aguardar validação pelo gestor.', dark: false },
  { num: '02', title: 'Validado / Aguarda Atribuição', desc: 'O pedido foi validado e aguarda a atribuição de um estafeta.', dark: false },
  { num: '03', title: 'Estafeta Atribuído', desc: 'O pedido foi atribuído ao estafeta disponível mais próximo.', dark: false },
  { num: '04', title: 'Aceite pelo Estafeta', desc: 'O estafeta aceitou a missão de entrega.', dark: false },
  { num: '05', title: 'Em Recolha', desc: 'O estafeta está a ir à loja para recolher o pedido.', dark: false },
  { num: '06', title: 'Recolhido / Em Trânsito', desc: 'O pedido foi recolhido na loja e está a caminho do destino.', dark: false },
  { num: '07', title: 'Entregue', desc: 'A entrega foi realizada com sucesso, confirmada por foto ou assinatura.', dark: true },
]
const specialStates = [
  { code: 'REV', title: 'Em Revisão',         desc: 'O pedido está em revisão, aguardando mais informações.', error: false },
  { code: 'ESP', title: 'Em Espera',           desc: 'O pedido foi colocado em espera devido a alguma pendência.', error: false },
  { code: 'TR1', title: 'Troca Solicitada',    desc: 'O cliente solicitou uma troca de produto no local de entrega.', error: false },
  { code: 'TR2', title: 'Nova Recolha em Curso', desc: 'A recolha do item incorreto foi realizada para troca.', error: false },
  { code: 'TR3', title: 'Troca Concluída',     desc: 'A troca foi concluída e o novo item foi entregue ao cliente.', error: false },
  { code: 'ERR', title: 'Falha na Entrega',    desc: 'A entrega não foi concluída devido a falha (cliente não atendeu, endereço errado, etc.).', error: true },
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
.type-card--economica { background: #D8D2CA; }
.type-card--standard  { background: #B5AD9F; }
.type-card--express   { background: #9B8C7E; }
.type-card--flash     { background: #5A4B42; }
.type-card--ultra     { background: #1C1510; border: 1px solid #3D352D; transform: scale(1.05); box-shadow: 0 10px 25px rgba(0,0,0,0.2); z-index: 10; }
.type-name { font-size: 1.25rem; font-weight: 700; letter-spacing: 0.03em; }
.type-sub  { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.2em; opacity: 0.7; }
.type-sub--gold { color: #EACFA8; opacity: 1; }
.ultra-icon { color: #EACFA8; }

/* Tariff */
.tariff-section { margin-top: 1rem; }
.tariff-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 1.5rem; }
.btn-edit { display: flex; align-items: center; gap: 0.5rem; background: #1C1510; color: #fff; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.875rem 1.5rem; border-radius: 0.75rem; transition: background 0.2s; box-shadow: 0 1px 2px rgba(0,0,0,0.05); cursor: pointer; border: none; }
.btn-edit:hover { background: #2D241C; }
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

/* Flow */
.flow-section { margin-top: 2rem; }
.flow-head  { margin-bottom: 1.5rem; }
.flow-grid  { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start; }
.flow-col   { display: flex; flex-direction: column; gap: 1rem; }
.flow-item  { background: #fff; padding: 1.5rem; border-radius: 1rem; box-shadow: 0 2px 10px rgba(0,0,0,0.04); border: 1px solid transparent; display: flex; align-items: center; gap: 1.5rem; transition: border-color 0.15s; }
.flow-item:hover { border-color: #f3f4f6; }
.flow-item--dark { background: #1C1510; box-shadow: 0 4px 15px rgba(0,0,0,0.2); border-color: #3D352D; }
.step-num { width: 2.5rem; height: 2.5rem; border-radius: 50%; background: #EAE5DC; color: #2D241C; display: flex; flex-shrink: 0; align-items: center; justify-content: center; font-weight: 900; font-size: 0.875rem; }
.step-num--dark { background: #3D352D; color: #fff; }
.step-body  { display: flex; flex-direction: column; gap: 0.25rem; }
.step-title { font-weight: 900; color: #111; font-size: 0.875rem; }
.step-title--dark { color: #fff; }
.step-desc  { font-size: 0.75rem; font-weight: 500; color: #6b7280; line-height: 1.5; }
.step-desc--dark { color: #9ca3af; }

.special-item { background: #F8F5EF; padding: 1.25rem; border-radius: 1rem; border-left: 4px solid #C9A96E; display: flex; align-items: flex-start; gap: 1.25rem; }
.special-item--error { background: #FAEBEB; border-left-color: #B02828; }
.special-code { background: #fff; border: 1px solid #EAE4D7; color: #1f2937; font-size: 0.5625rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.5rem 0.75rem; border-radius: 0.5rem; flex-shrink: 0; }
.special-code--error { border-color: #F3CDCD; color: #B02828; }
.special-body   { display: flex; flex-direction: column; gap: 0.125rem; margin-top: 0.125rem; }
.special-title  { font-weight: 900; color: #111; font-size: 0.875rem; }
.special-title--error { color: #B02828; }
.special-desc   { font-size: 0.75rem; font-weight: 500; color: #4b5563; line-height: 1.5; }
.special-desc--error { color: rgba(153,27,27,0.8); }
</style>
