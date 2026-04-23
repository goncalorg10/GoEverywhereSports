<template>
  <div class="estafetas flex flex-col gap-8 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Estafetas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="h-10 w-auto object-contain" />
    </header>

    <!-- Content -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-2">
      
      <!-- Coluna Esquerda: Tabela -->
      <div class="col-span-1 lg:col-span-7 flex flex-col gap-6 relative">
        <!-- Vertical separator border to the right side (visible on xl and up) -->
        <div class="hidden lg:block absolute top-0 -right-6 w-px h-[calc(100vh-200px)] bg-gray-200/60"></div>
        
        <!-- Tabs & Action -->
        <div class="flex items-center justify-between mb-2">
          <!-- Tabs -->
          <div class="flex gap-6 font-extrabold text-[10px] uppercase tracking-widest">
            <button class="text-[#111] border-b-2 border-[#111] pb-1">Todos</button>
            <button class="text-gray-400 hover:text-gray-600 transition-colors pb-1">Disponíveis</button>
            <button class="text-gray-400 hover:text-gray-600 transition-colors pb-1">Ocupados</button>
            <button class="text-gray-400 hover:text-gray-600 transition-colors pb-1">Offline</button>
          </div>
          
          <!-- Add Button -->
          <button class="bg-[#2D241C] hover:bg-[#111] text-white text-[10px] font-extrabold uppercase tracking-widest px-6 py-3 rounded-xl transition-colors shadow-md flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
            Adicionar Novo Estafeta
          </button>
        </div>

        <!-- Table Card -->
        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <table class="w-full text-left">
             <thead class="text-[9px] text-gray-800 uppercase font-extrabold tracking-widest bg-[#FDFCFB] border-b border-gray-100/50">
                <tr>
                   <th class="px-6 py-5 text-center">Avatar</th>
                   <th class="px-2 py-5">Nome</th>
                   <th class="px-6 py-5">Veículo</th>
                   <th class="px-6 py-5 text-center">Estado</th>
                </tr>
             </thead>
             <tbody>
                <!-- João Silva -->
                <tr class="border-b border-gray-50 bg-[#FDFCFA] transition-colors cursor-pointer">
                   <td class="px-6 py-5 flex justify-center">
                      <img src="https://i.pravatar.cc/150?u=joaosilva" alt="João Silva" class="w-10 h-10 rounded-full border border-gray-200">
                   </td>
                   <td class="px-2 py-5">
                      <div class="flex flex-col">
                         <span class="text-sm font-black text-[#111]">João Silva</span>
                         <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">ID: #4492</span>
                      </div>
                   </td>
                   <td class="px-6 py-5">
                      <div class="flex items-center gap-2 text-gray-500">
                         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg>
                         <span class="text-xs font-bold text-gray-600">E-Bike Pro</span>
                      </div>
                   </td>
                   <td class="px-6 py-5 text-center">
                      <span class="bg-[#E4F4EC] text-[#21895B] text-[9px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-widest">Disponível</span>
                   </td>
                </tr>
                <!-- Ana Oliveira -->
                <tr class="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer">
                   <td class="px-6 py-5 flex justify-center">
                      <img src="https://i.pravatar.cc/150?u=anaoliveira" alt="Ana Oliveira" class="w-10 h-10 rounded-full border border-gray-200 opacity-90">
                   </td>
                   <td class="px-2 py-5">
                      <div class="flex flex-col">
                         <span class="text-sm font-black text-[#666]">Ana Oliveira</span>
                         <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">ID: #3921</span>
                      </div>
                   </td>
                   <td class="px-6 py-5">
                      <div class="flex items-center gap-2 text-gray-400">
                         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="1.5"/><circle cx="18.5" cy="18.5" r="1.5"/></svg>
                         <span class="text-xs font-bold">Van Compact</span>
                      </div>
                   </td>
                   <td class="px-6 py-5 text-center">
                      <span class="bg-[#FAEBEB] text-[#B02828] text-[9px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-widest">Ocupado</span>
                   </td>
                </tr>
                <!-- Rui Sousa -->
                <tr class="hover:bg-gray-50 transition-colors cursor-pointer">
                   <td class="px-6 py-5 flex justify-center">
                      <img src="https://i.pravatar.cc/150?u=ruisousa" alt="Rui Sousa" class="w-10 h-10 rounded-full border border-gray-200 opacity-60">
                   </td>
                   <td class="px-2 py-5">
                      <div class="flex flex-col">
                         <span class="text-sm font-black text-[#888]">Rui Sousa</span>
                         <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">ID: #8812</span>
                      </div>
                   </td>
                   <td class="px-6 py-5">
                      <div class="flex items-center gap-2 text-gray-400">
                         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a4 4 0 100 8 4 4 0 000-8zm0 0H8m4 8v2m-4-6H4m16 0h-4"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 18H3v-3l3-5h10l2 4h1a2 2 0 010 4h-1"/></svg>
                         <span class="text-xs font-bold">Moto X200</span>
                      </div>
                   </td>
                   <td class="px-6 py-5 text-center">
                      <span class="bg-gray-200 text-gray-500 text-[9px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-widest">Offline</span>
                   </td>
                </tr>
             </tbody>
          </table>
        </div>
      </div>

      <!-- Coluna Direita: Detalhe do Estafeta -->
      <div class="col-span-1 lg:col-span-5 flex flex-col gap-10">
         
         <!-- Header Detalhe -->
         <div class="flex items-start justify-between">
            <div class="flex items-center gap-6">
              <!-- Avatar Status -->
              <div class="relative">
                 <div class="w-20 h-20 bg-gray-200 rounded-full border-4 border-[#F5F3EF] overflow-hidden shadow-md">
                    <img src="https://i.pravatar.cc/150?u=joaosilva" alt="João Silva" class="w-full h-full object-cover">
                 </div>
                 <div class="absolute bottom-1 right-1 w-5 h-5 bg-[#21895B] border-4 border-[#F5F3EF] rounded-full"></div>
              </div>
              <div class="flex flex-col">
                 <h2 class="text-2xl font-black text-[#111] tracking-tight mb-2">João Silva</h2>
                 <span class="text-xs font-bold text-gray-500 mb-1">joao.silva@goeverywhere.com</span>
                 <span class="text-xs font-bold text-gray-500">+351 912 345 678</span>
              </div>
            </div>
            <!-- Edit Button -->
            <button class="bg-[#EAE4D7] hover:bg-[#DED5C5] text-[#7B6149] p-3 rounded-xl transition-colors shadow-sm">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
            </button>
         </div>

         <!-- Metricas -->
         <div class="grid grid-cols-3 gap-4">
            <div class="bg-[#EAE4D7] rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-white">
               <span class="text-[9px] font-extrabold text-[#87786B] uppercase tracking-widest mb-3">Total <br>Entregas</span>
               <span class="text-2xl font-black text-[#2D241C]">1.240</span>
            </div>
            <div class="bg-white rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-gray-100">
               <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest mb-3">Avaliação</span>
               <span class="text-2xl font-black text-[#111]">4.9 <span class="text-xs text-gray-400">★</span></span>
            </div>
            <div class="bg-[#EAE4D7] rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-white">
               <span class="text-[9px] font-extrabold text-[#87786B] uppercase tracking-widest mb-3">T. Médio</span>
               <span class="text-2xl font-black text-[#2D241C]">22 <span class="text-sm font-bold opacity-70">min</span></span>
            </div>
         </div>

         <!-- Histórico de Atividade -->
         <div>
            <h3 class="text-lg font-black text-[#111] mb-5">Histórico de Atividade</h3>
            <div class="flex flex-col relative">
               
               <!-- Item 1 -->
               <div class="flex gap-5 mb-8 relative z-10">
                 <div class="mt-1 flex-shrink-0 w-2.5 h-2.5 rounded-full bg-[#111]"></div>
                 <div class="flex flex-col w-full">
                    <div class="flex justify-between items-start mb-2">
                       <h4 class="text-xs font-black text-[#111]">Entrega Concluída - ID #A881</h4>
                       <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Hoje, 14:20</span>
                    </div>
                    <p class="text-[11px] font-bold text-gray-500">Sapatilhas Sport Elite • Rua da Liberdade, 120</p>
                 </div>
               </div>

               <!-- Item 2 -->
               <div class="flex gap-5 relative z-10">
                 <div class="mt-1 flex-shrink-0 w-2.5 h-2.5 rounded-full bg-[#111]"></div>
                 <div class="flex flex-col w-full">
                    <div class="flex justify-between items-start mb-2">
                       <h4 class="text-xs font-black text-[#111]">Entrega Concluída - ID #A875</h4>
                       <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Hoje, 11:45</span>
                    </div>
                    <p class="text-[11px] font-bold text-gray-500">Pack Proteína Gold • Av. da Boavista, 45</p>
                 </div>
               </div>
            </div>
         </div>

         <!-- Incidentes Recentes -->
         <div class="bg-[#FAEBEB] border border-[#F3CDCD] rounded-3xl p-6 shadow-sm mt-2 relative overflow-hidden">
            <h3 class="flex items-center gap-3 text-[#B02828] font-black text-lg mb-6">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              Incidentes Recentes
            </h3>
            
            <div class="bg-white/60 p-5 rounded-2xl flex flex-col gap-3 relative z-10">
               <div class="flex justify-between items-center">
                  <h4 class="text-xs font-black text-[#111]">1 Atraso Reportado</h4>
                  <span class="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest">Últimos 30 Dias</span>
               </div>
               <p class="text-xs font-bold text-gray-600 leading-relaxed italic">
                 "Trânsito condicionado por evento desportivo na zona baixa."
               </p>
            </div>
         </div>

      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
</style>
