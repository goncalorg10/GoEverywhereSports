<template>
  <div class="parceiros flex flex-col gap-10 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Gestão de Parceiros</h1>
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

    <!-- Secção 1: Lojas Parceiras -->
    <section>
      <div class="flex justify-between items-center mb-5">
        <h2 class="text-2xl font-bold text-[#111]">Lojas Parceiras</h2>
        <button class="bg-[#2D241C] hover:bg-[#111] text-white text-[10px] font-extrabold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-colors shadow-md flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
          Adicionar Nova Loja
        </button>
      </div>

      <div class="bg-white p-5 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-5 overflow-hidden">
        
        <!-- Loja 1: Decathlon (Seleccionado) -->
        <div class="flex-1 bg-[#F5F2EC] rounded-[2rem] p-8 flex flex-col items-center justify-center gap-6 cursor-pointer border-2 border-transparent transition-all min-h-[220px] relative">
          <div class="flex-1 flex flex-col items-center justify-center">
             <!-- Placeholder Logo -->
             <div class="flex items-center gap-2">
               <svg class="w-8 h-8 text-[#0082C3]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2z"/></svg>
               <span class="text-3xl font-black text-[#0082C3] tracking-tighter uppercase relative top-0.5">Decathlon</span>
             </div>
          </div>
          <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest mt-auto border-t border-gray-300 w-full text-center pt-5">
            Desporto & Outdoor
          </span>
        </div>

        <!-- Loja 2: JD Sports -->
        <div class="flex-1 bg-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-6 cursor-pointer border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all min-h-[220px]">
          <div class="flex-1 flex flex-col items-center justify-center">
             <!-- Placeholder Logo -->
             <div class="flex items-center gap-2">
               <span class="text-4xl font-black text-[#111] tracking-tighter">JD</span>
               <div class="flex flex-col ml-1">
                 <span class="text-[10px] font-black text-[#111] leading-none tracking-tight">UNDISPUTED</span>
                 <span class="text-[7px] font-bold text-gray-500 uppercase tracking-widest leading-none mt-0.5">King of Trainers</span>
               </div>
             </div>
          </div>
          <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest mt-auto border-t border-gray-100 w-full text-center pt-5">
            Sneakers & Streetwear
          </span>
        </div>

        <!-- Loja 3: Sports Direct -->
        <div class="flex-1 bg-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-6 cursor-pointer border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all min-h-[220px]">
          <div class="flex-1 flex flex-col items-center justify-center">
             <!-- Placeholder Logo -->
             <div class="flex flex-col">
               <div class="bg-blue-700 text-white font-black text-xl px-2 py-0.5 uppercase tracking-tighter">Sports</div>
               <div class="bg-red-600 text-white font-black text-xl px-2 py-0.5 uppercase tracking-tighter">Direct</div>
             </div>
          </div>
          <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest mt-auto border-t border-gray-100 w-full text-center pt-5">
            Equipamento & Vestuário
          </span>
        </div>

      </div>
    </section>

    <!-- Secção 2: Catálogo de Produtos e Inventário -->
    <section class="mt-4 flex flex-col gap-6">
      
      <!-- Cabeçalho do Catálogo -->
      <div class="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 class="text-2xl font-bold text-[#111] mb-1">Catálogo de Produtos e Inventário</h2>
          <span class="text-lg text-gray-500 font-medium">Loja selecionada : <span class="text-gray-800">Decathlon</span></span>
        </div>
        <div class="flex items-center gap-4 text-[#2D241C]">
          <button class="p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
          </button>
          <button class="p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          </button>
        </div>
      </div>

      <!-- Barra de Pesquisa -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 flex items-center px-5 py-4 w-full">
        <svg class="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <input type="text" placeholder="Nome do produto" class="bg-transparent border-none outline-none text-sm font-medium w-full text-gray-800 placeholder-gray-400">
      </div>

      <!-- Lista de Produtos -->
      <div class="flex flex-col gap-6">
        
        <!-- Produto 1: Sapatilhas -->
        <div class="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-stretch gap-8 transition-shadow hover:shadow-md">
          <div class="w-full md:w-56 h-48 bg-gradient-to-br from-[#E6F0EE] to-[#D5E5E2] rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
            <span class="text-7xl transform -rotate-12 drop-shadow-xl z-10">👟</span>
            <div class="absolute inset-0 bg-black opacity-[0.02] mix-blend-overlay"></div>
          </div>
          
          <div class="flex-1 flex flex-col justify-between py-2">
            <!-- Título e Preço -->
            <div class="flex justify-between items-start mb-6">
              <div>
                <h3 class="text-xl font-black text-[#111] uppercase tracking-wide">Sapatilhas Running Pro X</h3>
                <span class="text-xs font-bold text-gray-400 mt-1 block">Categoria - Calçado</span>
              </div>
              <span class="text-2xl font-black text-[#111] leading-none">€89,99</span>
            </div>
            
            <!-- Linha de Stock -->
            <div class="mb-4">
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2.5">Stock</span>
              <div class="flex flex-wrap gap-2">
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">38: 4</span>
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">39: 12</span>
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">40: 8</span>
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">41: 2</span>
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">42: 1</span>
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">43: 0</span>
                <span class="bg-[#F5F3EF] text-gray-800 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full border border-gray-200">44: 6</span>
              </div>
            </div>
            
            <!-- Ações -->
            <div class="flex justify-end items-center gap-4 mt-auto border-t border-gray-50 pt-5">
              <button class="border border-[#2D241C] text-[#2D241C] text-[10px] font-extrabold uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors flex items-center gap-2">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg> 
                Editar
              </button>
              <button class="text-[#B02828] text-[10px] font-extrabold uppercase tracking-widest px-4 py-2.5 rounded-full hover:bg-red-50 transition-colors flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                Apagar
              </button>
            </div>
          </div>
        </div>

        <!-- Produto 2: Garrafa -->
        <div class="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-stretch gap-8 transition-shadow hover:shadow-md">
          <div class="w-full md:w-56 h-48 bg-gradient-to-br from-[#EAEAE8] to-[#D5D5D1] rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
            <span class="text-7xl drop-shadow-xl z-10 scale-90">🚰</span>
          </div>
          
          <div class="flex-1 flex flex-col justify-between py-2">
            <!-- Título e Preço -->
            <div class="flex justify-between items-start mb-6">
              <div>
                <h3 class="text-xl font-black text-[#111] uppercase tracking-wide">Garrafa Térmica 1L Ultra</h3>
                <span class="text-xs font-bold text-gray-400 mt-1 block">Categoria - Equipamento</span>
              </div>
              <span class="text-2xl font-black text-[#111] leading-none">€19,50</span>
            </div>
            
            <!-- Linha de Stock -->
            <div class="mb-4">
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2.5">Stock</span>
              <div>
                <span class="text-[12px] font-black text-[#111]">45 Unidades</span>
              </div>
            </div>
            
            <!-- Ações -->
            <div class="flex justify-end items-center gap-4 mt-auto border-t border-gray-50 pt-5">
              <button class="border border-[#2D241C] text-[#2D241C] text-[10px] font-extrabold uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors flex items-center gap-2">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg> 
                Editar
              </button>
              <button class="text-[#B02828] text-[10px] font-extrabold uppercase tracking-widest px-4 py-2.5 rounded-full hover:bg-red-50 transition-colors flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                Apagar
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- Rodapé / Paginação -->
      <div class="flex items-center justify-between mt-2 pt-2 border-t border-[#DFDACF]">
        <span class="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">A mostrar 2 de 20 produtos ativos</span>
        <div class="flex items-center gap-2">
           <button class="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest px-4 py-2 hover:bg-white rounded-lg transition-colors cursor-not-allowed">Anterior</button>
           <button class="text-[10px] font-extrabold text-[#111] bg-white uppercase tracking-widest px-5 py-2.5 shadow-sm border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">Seguinte</button>
        </div>
      </div>

    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
</style>
