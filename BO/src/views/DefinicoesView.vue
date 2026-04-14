<template>
  <div class="definicoes flex flex-col gap-10 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Definições do Sistema</h1>
      <div class="flex items-center">
        <!-- Logo simulado do GoEverywhere -->
        <div class="flex flex-col items-end">
          <div class="flex items-center gap-1">
            <span class="font-extrabold text-xl tracking-tighter">GO</span>
            <svg class="w-6 h-6 text-[#7B6149]" fill="currentColor" viewBox="0 0 24 24"><path d="M13.5 22l-1.5-3h-4l-1.5 3h-2l2.5-6H4l4-8h10l-3 6h3z"/></svg>
          </div>
          <span class="font-black text-2xl tracking-tighter leading-none">EVERYWHERE</span>
          <span class="text-[9px] uppercase font-bold tracking-[0.2em] text-gray-500 mt-1">Sports</span>
        </div>
      </div>
    </header>

    <!-- Secção 1: Selector de Tipo de Entrega -->
    <section>
      <div class="flex flex-col xl:flex-row gap-4">
        
        <!-- Económica -->
        <div class="flex-1 bg-[#D8D2CA] text-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md transition-all">
          <svg class="w-8 h-8 opacity-90 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
          <span class="text-xl font-bold tracking-wide">Económica</span>
          <span class="text-[9px] font-extrabold uppercase tracking-[0.2em] opacity-70">Balanço 48H</span>
        </div>

        <!-- Standard -->
        <div class="flex-1 bg-[#B5AD9F] text-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md transition-all">
          <svg class="w-8 h-8 opacity-90 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span class="text-xl font-bold tracking-wide">Standard</span>
          <span class="text-[9px] font-extrabold uppercase tracking-[0.2em] opacity-70">Diário 24H</span>
        </div>

        <!-- Express -->
        <div class="flex-1 bg-[#9B8C7E] text-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md transition-all">
          <svg class="w-8 h-8 opacity-90 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          <span class="text-xl font-bold tracking-wide">Express</span>
          <span class="text-[9px] font-extrabold uppercase tracking-[0.2em] opacity-70">Rápido 6H</span>
        </div>

        <!-- Flash -->
        <div class="flex-1 bg-[#5A4B42] text-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md transition-all">
          <svg class="w-8 h-8 opacity-90 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          <span class="text-xl font-bold tracking-wide">Flash</span>
          <span class="text-[9px] font-extrabold uppercase tracking-[0.2em] opacity-70">Urgente 2H</span>
        </div>

        <!-- Ultra (Selected) -->
        <div class="flex-1 bg-[#1C1510] text-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-xl scale-105 transform border border-[#3D352D] origin-bottom lg:origin-center z-10 transition-all">
          <svg class="w-8 h-8 text-[#EACFA8] mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 10V6l-3 6h3v4l3-6h-3z"/></svg>
          <span class="text-xl font-bold tracking-wide">Ultra</span>
          <span class="text-[9px] font-extrabold text-[#EACFA8] uppercase tracking-[0.2em]"> < 60MIN</span>
        </div>

      </div>
    </section>

    <!-- Secção 2: Tabela de Tarifário -->
    <section class="mt-4">
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-[#111] mb-1">Tabela de Tarifário</h2>
          <span class="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Custos operacionais por tipo de serviço</span>
        </div>
        <button class="bg-[#1C1510] hover:bg-[#2D241C] text-white text-[10px] font-extrabold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-colors shadow-sm flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          Editar Tarifário
        </button>
      </div>

      <div class="bg-white rounded-[2rem] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
        <table class="w-full text-center">
          <thead class="bg-[#F8F7F3] border-b border-gray-100/50">
            <tr>
              <th class="px-6 py-5 text-[9px] text-gray-800 uppercase font-extrabold tracking-[0.2em] text-left pl-10 w-1/4">Tipo de Entrega</th>
              <th class="px-6 py-5 text-[9px] text-gray-800 uppercase font-extrabold tracking-[0.2em] w-1/4">Tempo de Entrega</th>
              <th class="px-6 py-5 text-[9px] text-gray-800 uppercase font-extrabold tracking-[0.2em] w-1/4">Custo Base</th>
              <th class="px-6 py-5 text-[9px] text-gray-800 uppercase font-extrabold tracking-[0.2em] w-1/4">Custo por Km</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-50 bg-[#FDFCFB]">
              <td class="px-6 py-5 pl-10 text-left font-black text-[#111] text-sm">Económica</td>
              <td class="px-6 py-5 font-medium text-gray-500">48h</td>
              <td class="px-6 py-5 font-black text-[#111]">€0,00</td>
              <td class="px-6 py-5 font-medium text-gray-500">€0,40/km</td>
            </tr>
            <tr class="border-b border-gray-50">
              <td class="px-6 py-5 pl-10 text-left font-black text-[#111] text-sm">Standard</td>
              <td class="px-6 py-5 font-medium text-gray-500">24h</td>
              <td class="px-6 py-5 font-black text-[#111]">€5,00</td>
              <td class="px-6 py-5 font-medium text-gray-500">€0,50/km</td>
            </tr>
            <tr class="border-b border-gray-50 bg-[#FDFCFB]">
              <td class="px-6 py-5 pl-10 text-left font-black text-[#111] text-sm">Express</td>
              <td class="px-6 py-5 font-medium text-gray-500">6h</td>
              <td class="px-6 py-5 font-black text-[#111]">€10,00</td>
              <td class="px-6 py-5 font-medium text-gray-500">€0,65/km</td>
            </tr>
            <tr class="border-b border-gray-50">
              <td class="px-6 py-5 pl-10 text-left font-black text-[#111] text-sm">Flash</td>
              <td class="px-6 py-5 font-medium text-gray-500">2h</td>
              <td class="px-6 py-5 font-black text-[#111]">€15,00</td>
              <td class="px-6 py-5 font-medium text-gray-500">€0,80/km</td>
            </tr>
            <tr>
              <td class="px-6 py-5 pl-10 text-left font-black text-[#111] text-base">Ultra</td>
              <td class="px-6 py-5 font-medium text-gray-500"><60min</td>
              <td class="px-6 py-5 font-black text-[#111]">€20,00</td>
              <td class="px-6 py-5 font-medium text-gray-500">€1,00/km</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Secção 3: Fluxo de Estados de Entrega -->
    <section class="mt-8">
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-[#111] mb-1">Fluxo de Estados de Entrega</h2>
        <span class="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Definição do ciclo de vida do pedido</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <!-- Coluna Esquerda: Fluxo Principal -->
        <div class="flex flex-col gap-4">
          <!-- 01 -->
          <div class="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-100 flex items-center gap-6 transition-colors">
             <div class="w-10 h-10 rounded-full bg-[#EAE5DC] text-[#2D241C] flex flex-shrink-0 items-center justify-center font-black text-sm">01</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-[#111] text-sm">Pendente de Validação</h3>
                <p class="text-xs font-medium text-gray-500 leading-relaxed">O pedido foi criado e está a aguardar validação pelo gestor.</p>
             </div>
          </div>
          <!-- 02 -->
          <div class="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-100 flex items-center gap-6 transition-colors">
             <div class="w-10 h-10 rounded-full bg-[#EAE5DC] text-[#2D241C] flex flex-shrink-0 items-center justify-center font-black text-sm">02</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-[#111] text-sm">Validado / Aguarda Atribuição</h3>
                <p class="text-xs font-medium text-gray-500 leading-relaxed">O pedido foi validado e aguarda a atribuição de um estafeta.</p>
             </div>
          </div>
          <!-- 03 -->
          <div class="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-100 flex items-center gap-6 transition-colors">
             <div class="w-10 h-10 rounded-full bg-[#EAE5DC] text-[#2D241C] flex flex-shrink-0 items-center justify-center font-black text-sm">03</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-[#111] text-sm">Estafeta Atribuído</h3>
                <p class="text-xs font-medium text-gray-500 leading-relaxed">O pedido foi atribuído ao estafeta disponível mais próximo.</p>
             </div>
          </div>
          <!-- 04 -->
          <div class="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-100 flex items-center gap-6 transition-colors">
             <div class="w-10 h-10 rounded-full bg-[#EAE5DC] text-[#2D241C] flex flex-shrink-0 items-center justify-center font-black text-sm">04</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-[#111] text-sm">Aceite pelo Estafeta</h3>
                <p class="text-xs font-medium text-gray-500 leading-relaxed">O estafeta aceitou a missão de entrega.</p>
             </div>
          </div>
          <!-- 05 -->
          <div class="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-100 flex items-center gap-6 transition-colors">
             <div class="w-10 h-10 rounded-full bg-[#EAE5DC] text-[#2D241C] flex flex-shrink-0 items-center justify-center font-black text-sm">05</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-[#111] text-sm">Em Recolha</h3>
                <p class="text-xs font-medium text-gray-500 leading-relaxed">O estafeta está a ir à loja para recolher o pedido.</p>
             </div>
          </div>
          <!-- 06 -->
          <div class="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-transparent hover:border-gray-100 flex items-center gap-6 transition-colors">
             <div class="w-10 h-10 rounded-full bg-[#EAE5DC] text-[#2D241C] flex flex-shrink-0 items-center justify-center font-black text-sm">06</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-[#111] text-sm">Recolhido / Em Trânsito</h3>
                <p class="text-xs font-medium text-gray-500 leading-relaxed">O pedido foi recolhido na loja e está a caminho do destino.</p>
             </div>
          </div>
          <!-- 07 (Dark) -->
          <div class="bg-[#1C1510] p-6 rounded-2xl shadow-xl flex items-center gap-6 border border-[#3D352D]">
             <div class="w-10 h-10 rounded-full bg-[#3D352D] text-white flex flex-shrink-0 items-center justify-center font-black text-sm">07</div>
             <div class="flex flex-col gap-1">
                <h3 class="font-black text-white text-sm">Entregue</h3>
                <p class="text-xs font-medium text-gray-400 leading-relaxed">A entrega foi realizada com sucesso, confirmada por foto ou assinatura.</p>
             </div>
          </div>
        </div>

        <!-- Coluna Direita: Estados Especiais -->
        <div class="flex flex-col gap-4">
          <!-- REV -->
          <div class="bg-[#F8F5EF] p-5 rounded-2xl border-l-4 border-[#C9A96E] flex items-start gap-5">
             <span class="bg-white border border-[#EAE4D7] text-gray-800 text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex-shrink-0">REV</span>
             <div class="flex flex-col gap-0.5 mt-0.5">
                <h3 class="font-black text-[#111] text-sm">Em Revisão</h3>
                <p class="text-xs font-medium text-gray-600 leading-relaxed">O pedido está em revisão, aguardando mais informações.</p>
             </div>
          </div>
          <!-- ESP -->
          <div class="bg-[#F8F5EF] p-5 rounded-2xl border-l-4 border-[#C9A96E] flex items-start gap-5">
             <span class="bg-white border border-[#EAE4D7] text-gray-800 text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex-shrink-0">ESP</span>
             <div class="flex flex-col gap-0.5 mt-0.5">
                <h3 class="font-black text-[#111] text-sm">Em Espera</h3>
                <p class="text-xs font-medium text-gray-600 leading-relaxed">O pedido foi colocado em espera devido a alguma pendência.</p>
             </div>
          </div>
          <!-- TR1 -->
          <div class="bg-[#F8F5EF] p-5 rounded-2xl border-l-4 border-[#C9A96E] flex items-start gap-5">
             <span class="bg-white border border-[#EAE4D7] text-gray-800 text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex-shrink-0">TR1</span>
             <div class="flex flex-col gap-0.5 mt-0.5">
                <h3 class="font-black text-[#111] text-sm">Troca Solicitada</h3>
                <p class="text-xs font-medium text-gray-600 leading-relaxed">O cliente solicitou uma troca de produto no local de entrega.</p>
             </div>
          </div>
          <!-- TR2 -->
          <div class="bg-[#F8F5EF] p-5 rounded-2xl border-l-4 border-[#C9A96E] flex items-start gap-5">
             <span class="bg-white border border-[#EAE4D7] text-gray-800 text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex-shrink-0">TR2</span>
             <div class="flex flex-col gap-0.5 mt-0.5">
                <h3 class="font-black text-[#111] text-sm">Nova Recolha em Curso</h3>
                <p class="text-xs font-medium text-gray-600 leading-relaxed">A recolha do item incorreto foi realizada para troca.</p>
             </div>
          </div>
          <!-- TR3 -->
          <div class="bg-[#F8F5EF] p-5 rounded-2xl border-l-4 border-[#C9A96E] flex items-start gap-5">
             <span class="bg-white border border-[#EAE4D7] text-gray-800 text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex-shrink-0">TR3</span>
             <div class="flex flex-col gap-0.5 mt-0.5">
                <h3 class="font-black text-[#111] text-sm">Troca Concluída</h3>
                <p class="text-xs font-medium text-gray-600 leading-relaxed">A troca foi concluída e o novo item foi entregue ao cliente.</p>
             </div>
          </div>
          <!-- ERR -->
          <div class="bg-[#FAEBEB] p-5 rounded-2xl border-l-4 border-[#B02828] flex items-start gap-5 mt-2">
             <span class="bg-white border border-[#F3CDCD] text-[#B02828] text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex-shrink-0">ERR</span>
             <div class="flex flex-col gap-0.5 mt-0.5">
                <h3 class="font-black text-[#B02828] text-sm">Falha na Entrega</h3>
                <p class="text-xs font-medium text-red-800/80 leading-relaxed">A entrega não foi concluída devido a falha (cliente não atendeu, endereço errado, etc.).</p>
             </div>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
</style>
