<template>
  <div class="detalhe flex flex-col gap-8 pb-10">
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

    <!-- Content Block -->
    <div class="flex flex-col gap-6">

      <!-- Top Section: Map & Stepper -->
      <section class="bg-[#D8D0C5] rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <!-- Card Header -->
        <div class="px-8 py-5 flex items-center justify-between">
          <h2 class="text-xl font-bold uppercase tracking-widest text-[#2D241C]">Encomenda #GE-93452</h2>
          <div class="bg-[#2D241C] text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span class="text-[9px] font-extrabold uppercase tracking-widest leading-none">Chegada Estimada <br><span class="text-sm">15 min</span></span>
          </div>
        </div>

        <!-- Fake Map Box Container -->
        <div class="h-[340px] relative bg-[#A4C4CA] overflow-hidden">
          <!-- Textura estilo cartografia para imitar um mapa (fundo azul claro mar) -->
          <!-- O recorte continental simula a costa de Lisboa de forma muito rude -->
          <div class="absolute right-0 top-0 h-full w-[80%] bg-[#E4EEE3] rounded-bl-[100px] border-l-4 border-white"></div>
          
          <!-- Mock Routes and Markers Overlay -->
          <svg class="absolute inset-0 w-full h-full z-10" viewBox="0 0 1000 340" preserveAspectRatio="xMidYMid slice">
            <!-- Rota Tracejada -->
            <path d="M 380,240 Q 420,180 520,170 Q 600,160 700,100" fill="none" stroke="#2D241C" stroke-width="5" stroke-dasharray="8 8" class="opacity-90"/>
          </svg>

          <!-- Marker: Decathlon -->
          <div class="absolute top-[240px] left-[380px] bg-white border-4 border-[#2D241C] text-[#2D241C] w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2 z-20">
            <span class="text-sm font-black text-[#2D241C] mt-1">🏪</span>
            <span class="absolute top-12 bg-[#2D241C] text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">Decathlon</span>
          </div>
          
          <!-- Marker: Bicicleta (A Caminho) -->
          <div class="absolute top-[170px] left-[520px] bg-[#2D241C] text-[#EACFA8] w-12 h-12 rounded-full flex items-center justify-center shadow-xl transform -translate-x-1/2 -translate-y-1/2 z-30 ring-4 ring-white shadow-2xl">
            <span class="text-lg">🚲</span>
          </div>
          
          <!-- Marker: Casa (Destino) -->
          <div class="absolute top-[100px] left-[700px] bg-white border-4 border-[#2D241C] text-[#2D241C] w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2 z-20">
            <span class="text-lg text-[#2D241C]">🏠</span>
            <span class="absolute top-12 bg-[#2D241C] text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">Casa</span>
          </div>

          <!-- Overlay Stats Box -->
          <div class="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-5 rounded-2xl shadow-lg z-40 w-64 border border-white">
            <div class="flex flex-col gap-4">
              <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest">Distância</span>
                <span class="text-sm font-black text-[#111]">5.2 km</span>
              </div>
              <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest">Tempo Estimado</span>
                <span class="text-sm font-black text-[#111]">15 min</span>
              </div>
              <div class="flex items-center gap-2 pt-1">
                <div class="w-2.5 h-2.5 rounded-full bg-[#2D241C] animate-pulse"></div>
                <span class="text-[10px] font-extrabold text-[#2D241C] uppercase tracking-widest">Estado: A Caminho</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stepper Area -->
        <div class="bg-white px-10 py-8 border-b border-gray-100/50">
          <div class="flex items-center justify-between w-full max-w-4xl mx-auto relative">
            <!-- Linha Base Background -->
            <div class="absolute top-5 left-0 w-full h-[3px] bg-gray-200 z-0"></div>
            <!-- Linha Progress (A Caminho) -->
            <div class="absolute top-5 left-0 w-[66%] h-[3px] bg-[#2D241C] z-0 transition-all duration-1000"></div>

            <!-- Step 1 (Concluído) -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div class="w-10 h-10 rounded-full bg-[#2D241C] text-white flex items-center justify-center shadow-md">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              </div>
              <span class="text-[9px] font-extrabold text-gray-800 uppercase tracking-widest text-center w-24 leading-tight">Pedido Confirmado</span>
            </div>

            <!-- Step 2 (Concluído) -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div class="w-10 h-10 rounded-full bg-[#2D241C] text-white flex items-center justify-center shadow-md">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              </div>
              <span class="text-[9px] font-extrabold text-gray-800 uppercase tracking-widest text-center w-24 leading-tight">Recolha Na Loja</span>
            </div>

            <!-- Step 3 (Atual) -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div class="w-10 h-10 rounded-full bg-[#2D241C] text-white flex items-center justify-center shadow-xl ring-4 ring-[#EACFA8]">
                <span class="text-[16px] leading-none">🚲</span>
              </div>
              <span class="text-[9px] font-extrabold text-[#111] uppercase tracking-widest text-center w-24 leading-tight">A Caminho</span>
            </div>

            <!-- Step 4 (Pendente) -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div class="w-10 h-10 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-center w-24 leading-tight">Entregue</span>
            </div>
          </div>
        </div>

        <!-- Footer / Info Extra -->
        <div class="px-8 py-5 flex items-center justify-between">
          <div>
            <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Prioridade</span>
            <span class="text-sm font-black text-[#111]">Ultra (<60min)</span>
          </div>
          
          <div class="flex items-center gap-3">
             <div class="w-10 h-10 rounded-full bg-orange-400 overflow-hidden border-2 border-white shadow-sm flex items-center justify-center text-white font-bold">
               JS <!-- Avatar Simulado -->
             </div>
             <div class="flex flex-col">
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Estafeta</span>
                <span class="text-sm font-black text-[#111]">João · 4.9 <span class="text-[#2D241C] text-xs">★</span></span>
             </div>
          </div>

          <div class="bg-[#EBE5DB] text-[#2D241C] px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-[#DFD8CC]">
            <div class="w-2 h-2 rounded-full bg-[#2D241C]"></div>
            <span class="text-[9px] font-extrabold uppercase tracking-widest">A Caminho</span>
          </div>
        </div>
      </section>

      <!-- Bottom Columns -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Left Column: Details -->
        <div class="col-span-1 lg:col-span-5 flex flex-col gap-6">
          <!-- Detalhes Cliente -->
          <div class="bg-[#DFD8CE] p-6 rounded-2xl flex flex-col justify-between">
            <h3 class="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest mb-4">Detalhes do Cliente</h3>
            <div class="mb-4">
               <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Nome</span>
               <span class="text-sm font-black text-[#111]">Ricardo Silva</span>
            </div>
            <div>
               <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Contacto</span>
               <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                 <span class="text-sm font-black text-[#111]">+351 912 345 678</span>
                 <span class="text-gray-400 hidden sm:block">•</span>
                 <span class="text-sm font-bold text-gray-700">ricardo@email.com</span>
               </div>
            </div>
          </div>

          <!-- Pontos Críticos -->
          <div class="bg-[#DFD8CE] p-6 rounded-2xl flex flex-col justify-between">
            <h3 class="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest mb-5">Pontos Críticos</h3>
            <div class="relative flex flex-col gap-6">
              <!-- Linha conectora -->
              <div class="absolute top-[20px] left-[15px] w-0.5 h-[calc(100%-40px)] bg-gray-400 opacity-30"></div>
              
              <!-- Recolha -->
              <div class="flex items-start gap-4 relative z-10">
                <div class="w-8 h-8 rounded-full bg-[#D1E6D3] text-[#21895B] flex items-center justify-center flex-shrink-0 border border-white mt-0.5">
                  <div class="w-2.5 h-2.5 bg-[#21895B] rounded-full"></div>
                </div>
                <div>
                   <span class="text-xs font-black text-[#111]">Recolha: Decathlon</span>
                   <p class="text-[11px] font-medium text-gray-600 mt-1">Centro Comercial Colombo, Loja 1.02, Lisboa</p>
                </div>
              </div>
              
              <!-- Entrega -->
              <div class="flex items-start gap-4 relative z-10">
                <div class="w-8 h-8 rounded-full bg-[#EBD0D0] text-[#B02828] flex items-center justify-center flex-shrink-0 border border-white mt-0.5">
                  <div class="w-2.5 h-2.5 bg-[#B02828] rounded-full"></div>
                </div>
                <div>
                   <span class="text-xs font-black text-[#111]">Entrega: Av. da Liberdade</span>
                   <p class="text-[11px] font-medium text-gray-600 mt-1">Avenida da Liberdade, 142, 3º Esq, Lisboa.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Resumo -->
        <div class="col-span-1 lg:col-span-7">
          <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h2 class="text-xl font-bold text-[#111] mb-6">Resumo do pedido</h2>
            
            <!-- Item -->
            <div class="flex items-center gap-5 border-b border-gray-100 pb-6 mb-6">
              <div class="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                 <!-- Placeholder de sapatilha usando emoji grande já que não temos foto de catálogo -->
                 <span class="text-4xl transform -rotate-12">👟</span>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-black text-[#111] mb-1">Sapatilhas Running Pro X</h3>
                <span class="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest block mb-2">Loja: Decathlon</span>
                <span class="text-lg font-black text-[#111]">€89,99</span>
              </div>
            </div>

            <!-- Cálculos -->
            <div class="flex flex-col gap-4 mb-6 pb-6 border-b border-gray-100">
              <div class="flex justify-between items-center">
                <span class="text-sm font-medium text-gray-600">Subtotal produto</span>
                <span class="text-sm font-black text-[#111]">€89,99</span>
              </div>
              
              <div class="mt-2">
                <span class="text-[9px] font-extrabold text-gray-800 uppercase tracking-widest block mb-3">Detalhes da Entrega (Ultra)</span>
                <div class="flex flex-col gap-2">
                  <div class="flex justify-between items-center">
                    <span class="text-xs font-medium text-gray-500">Distância:</span>
                    <span class="text-xs font-bold text-[#111]">5.2 km</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-xs font-medium text-gray-500">Taxa fixa:</span>
                    <span class="text-xs font-bold text-[#111]">€20,00</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-xs font-medium text-gray-500">Distância: 5.2 × €1.00 =</span>
                    <span class="text-xs font-bold text-[#111]">€5,20</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Totals -->
            <div class="mt-auto flex flex-col gap-5">
              <div class="flex justify-between items-center mt-2">
                <span class="text-xs font-extrabold text-[#111] uppercase tracking-widest">Total Entrega</span>
                <span class="text-sm font-black text-[#111]">€25,20</span>
              </div>
              <div class="flex justify-between items-end border-t border-gray-100 pt-5">
                <span class="text-xl font-black text-[#111]">TOTAL</span>
                <span class="text-4xl font-extrabold tracking-tighter text-[#111]">€115,89</span>
              </div>
            </div>

          </div>
        </div>
        
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

<style scoped>
/* Scoped styles caso precise ajustar pequenos aspetos */
</style>
