<template>
  <div class="encomendas flex flex-col gap-10 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Encomendas</h1>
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

    <!-- Secção 1: Encomendas Pendentes de Validação -->
    <section>
      <h2 class="text-xl font-bold text-[#111] mb-5">Encomendas Pendentes de Validação</h2>
      
      <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col xl:flex-row gap-6 items-stretch">
        <!-- Dados da Encomenda -->
        <div class="flex-1 flex flex-col gap-8 justify-between">
          
          <!-- Top row (ID & Stats) -->
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-4">
              <span class="text-[10px] font-extrabold text-gray-900 uppercase tracking-widest">ID: #GE-98821</span>
              <span class="bg-[#111] text-white text-[9px] font-bold px-3 py-1 rounded-md uppercase tracking-widest shadow-sm">Ultra</span>
            </div>
            
            <div class="flex items-center gap-12">
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Distância</span>
                <span class="text-sm font-bold text-[#111]">4.2 km</span>
              </div>
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Custo</span>
                <span class="text-sm font-bold text-[#111]">€12.50</span>
              </div>
            </div>
            
            <div class="text-right">
              <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Data/Hora</span>
              <span class="text-sm font-bold text-[#111]">Hoje, 14:12</span>
            </div>
          </div>

          <!-- Bottom row (Addresses & Client) -->
          <div class="grid grid-cols-2 gap-8">
            <div class="flex flex-col gap-6">
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Loja de Recolha</span>
                <span class="text-sm font-bold text-[#111]">Decathlon</span>
              </div>
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Cliente</span>
                <span class="text-sm font-bold text-[#111]">Ricardo Silva</span>
                <span class="text-xs text-gray-400 block mt-0.5 font-medium">ricardo.s@email.com</span>
              </div>
            </div>
            <div class="flex flex-col gap-6">
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Endereço de Partida</span>
                <span class="text-sm font-medium text-gray-800">Av. da Liberdade 45, Lisboa</span>
              </div>
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Endereço de Chegada</span>
                <span class="text-sm font-medium text-gray-800">Rua das Flores 123, Lisboa</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mapa Mock Simulado -->
        <div class="w-full xl:w-[320px] h-[180px] bg-[#EAE8E3] bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] rounded-xl border border-gray-100 relative overflow-hidden flex-shrink-0">
          <svg class="absolute inset-0 w-full h-full" viewBox="0 0 320 180">
            <!-- Traço rotulado mock -->
            <path d="M 100,100 Q 180,60 240,80" fill="none" stroke="#2D241C" stroke-width="2.5" stroke-dasharray="4 4" class="opacity-70"/>
          </svg>
          
          <!-- Ponto Partida (Loja) -->
          <div class="absolute top-[90px] left-[90px] bg-white border-2 border-[#111] text-[#111] w-8 h-8 rounded-full flex items-center justify-center shadow-md transform -translate-x-1/2 -translate-y-1/2 z-10">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          </div>
          
          <!-- Ponto Chegada (Casa) -->
          <div class="absolute top-[70px] left-[250px] bg-white border-2 border-[#111] text-[#111] w-8 h-8 rounded-full flex items-center justify-center shadow-md transform -translate-x-1/2 -translate-y-1/2 z-10">
             <span class="text-sm leading-none pt-0.5">📍</span>
          </div>

          <!-- Legenda de fundo simples p/ parecer mapa autêntico -->
          <div class="absolute top-2 left-2 bg-white/80 p-1.5 rounded backdrop-blur-sm text-[8px] font-bold text-gray-500">
            Lisboa Centro
          </div>
        </div>

        <!-- Botões de Ação -->
        <div class="flex flex-row xl:flex-col gap-3 justify-center xl:border-l xl:border-gray-100 xl:pl-6 flex-shrink-0">
          <button class="bg-[#2D241C] hover:bg-[#111] text-white text-[10px] font-extrabold uppercase tracking-widest px-8 py-3.5 rounded-lg transition-colors shadow-md w-full">
            Aceitar
          </button>
          <button class="bg-white border border-[#2D241C] hover:bg-gray-50 text-[#2D241C] text-[10px] font-extrabold uppercase tracking-widest px-8 py-3.5 rounded-lg transition-colors w-full">
            Rejeitar
          </button>
        </div>
      </div>
    </section>

    <!-- Secção 2: Entregas em Curso -->
    <section class="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
      <div class="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 class="text-xl font-bold text-[#111]">Entregas em Curso</h2>
        <router-link to="/monitorizacao" class="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#2D241C] hover:text-orange-700 transition-colors">
          <span>Ver Mapa</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
        </router-link>
      </div>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-[9px] text-gray-400 uppercase font-extrabold tracking-widest bg-[#FDFCFB] border-b border-gray-100">
            <tr>
              <th scope="col" class="px-6 py-4 text-center">ID do Pedido</th>
              <th scope="col" class="px-6 py-4">Cliente</th>
              <th scope="col" class="px-6 py-4">Loja</th>
              <th scope="col" class="px-6 py-4 text-center">Prioridade</th>
              <th scope="col" class="px-6 py-4">Estado</th>
              <th scope="col" class="px-6 py-4">Valor</th>
              <th scope="col" class="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody>
            <!-- Row 1 -->
            <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111] text-center">#GE-93128</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Marco Aurélio</td>
              <td class="px-6 py-5 text-gray-600">Sports Direct</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#5B4938] text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Flash</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                  <span class="font-extrabold text-blue-600 text-[10px] uppercase tracking-widest">Em Trânsito</span>
                </div>
              </td>
              <td class="px-6 py-5 font-bold text-[#111]">€18.20</td>
              <td class="px-6 py-5 text-right w-10">
                <router-link to="/encomendas/GE-93128" class="text-gray-400 hover:text-[#111] inline-block p-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </router-link>
              </td>
            </tr>
            <!-- Row 2 -->
            <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111] text-center">#GE-93122</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Carla Mendes</td>
              <td class="px-6 py-5 text-gray-600">Decathlon</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#777] text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Express</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-orange-600"></div>
                  <span class="font-extrabold text-orange-600 text-[10px] uppercase tracking-widest">Em Recolha</span>
                </div>
              </td>
              <td class="px-6 py-5 font-bold text-[#111]">€141.45</td>
              <td class="px-6 py-5 text-right w-10">
                <router-link to="/encomendas/GE-93122" class="text-gray-400 hover:text-[#111] inline-block p-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </router-link>
              </td>
            </tr>
            <!-- Row 3 -->
            <tr class="hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111] text-center">#GE-93124</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Rui Lameiras</td>
              <td class="px-6 py-5 text-gray-600">JD Sports</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#777] text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Express</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-orange-600"></div>
                  <span class="font-extrabold text-orange-600 text-[10px] uppercase tracking-widest">Em Recolha</span>
                </div>
              </td>
              <td class="px-6 py-5 font-bold text-[#111]">€100.70</td>
              <td class="px-6 py-5 text-right w-10">
                <router-link to="/encomendas/GE-93124" class="text-gray-400 hover:text-[#111] inline-block p-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Secção 3: Histórico de Entregas -->
    <section class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-[#111]">Histórico de Entregas</h2>
        <router-link to="/encomendas?status=history" class="text-[10px] font-extrabold uppercase tracking-widest text-[#2D241C] hover:underline">
          Ver Tudo
        </router-link>
      </div>

      <div class="flex flex-col gap-0 border border-gray-100 rounded-lg overflow-hidden">
        <!-- Item 1 -->
        <div class="flex items-center justify-between p-5 border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <div class="flex items-center gap-8 w-1/2">
            <span class="font-bold text-[#111]">#GE-93325</span>
            <div>
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Loja</span>
              <span class="text-sm font-medium text-gray-700">JD Sports</span>
            </div>
          </div>
          <div class="flex items-center justify-end gap-10 w-1/2">
            <div class="text-right">
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Finalizado em</span>
              <span class="text-sm font-medium text-gray-700">Hoje, 14:45</span>
            </div>
            <span class="bg-[#E4F4EC] text-[#21895B] text-[9px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest">Concluído</span>
            <router-link to="/encomendas/GE-93325" class="text-gray-400 hover:text-[#111] p-1 ml-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </router-link>
          </div>
        </div>

        <!-- Item 2 -->
        <div class="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
          <div class="flex items-center gap-8 w-1/2">
            <span class="font-bold text-[#111]">#GE-93444</span>
            <div>
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Loja</span>
              <span class="text-sm font-medium text-gray-700">Decathlon</span>
            </div>
          </div>
          <div class="flex items-center justify-end gap-10 w-1/2">
            <div class="text-right">
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Finalizado em</span>
              <span class="text-sm font-medium text-gray-700">Hoje, 13:20</span>
            </div>
            <span class="bg-[#E4F4EC] text-[#21895B] text-[9px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest">Concluído</span>
            <router-link to="/encomendas/GE-93444" class="text-gray-400 hover:text-[#111] p-1 ml-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
// Sem lógica reativa necessária por agora, dados são mock visual direto.
</script>
