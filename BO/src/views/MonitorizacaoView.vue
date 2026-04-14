<template>
  <!-- Fullscreen wrapper to override layout padding -->
  <div class="absolute inset-0 z-0 bg-[#A4C4CA] overflow-hidden font-sans">
    
    <!-- Fake Map Background (Lisbon coast mock) -->
    <div class="absolute right-0 top-[-10%] h-[120%] w-[85%] bg-[#E4EEE3] rounded-bl-[150px] border-l-8 border-white/50 opacity-90"></div>
    <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] opacity-40 mix-blend-multiply pointer-events-none"></div>

    <!-- SVG Overlay for Routes -->
    <svg class="absolute inset-0 w-full h-full z-10 pointer-events-none" preserveAspectRatio="none">
      <!-- Rota: João Silva (Estafeta -> Casa) -->
      <!-- Usa path baseada nas posições (approx): 45% -> 60% e 55% -> 40% -->
      <path id="route-joao" d="M 450,550 Q 500,450 630,420" fill="none" stroke="#2D241C" stroke-width="4" stroke-dasharray="6 6" class="opacity-80"/>
      <!-- Rota: Rui Sousa (Estafeta -> Loja) -->
      <!-- 70% -> 65% e 40% -> 35% -->
      <path id="route-rui" d="M 700,400 Q 680,350 600,340" fill="none" stroke="#2D241C" stroke-width="4" stroke-dasharray="6 6" class="opacity-80"/>
      <!-- Rota: Loja -> Estafeta (Decathlon -> João Silva) -->
      <path d="M 380,620 L 450,550" fill="none" stroke="#2D241C" stroke-width="6" class="opacity-90"/>
    </svg>

    <!-- Top Floating Actions: Search & Filter -->
    <div class="absolute top-6 left-6 z-40 flex flex-wrap gap-4">
      
      <!-- Search Input -->
      <div class="bg-white/95 backdrop-blur-md rounded-xl shadow-lg flex items-center px-4 py-2.5 w-80 border border-gray-100">
        <svg class="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
        <input type="text" placeholder="Procurar estafeta..." class="bg-transparent border-none outline-none text-sm font-medium w-full text-gray-700 placeholder-gray-400">
      </div>

      <!-- Filters -->
      <div class="bg-white/95 backdrop-blur-md rounded-xl shadow-lg p-1 flex items-center border border-gray-100">
        <button class="bg-[#2D241C] text-white text-[11px] font-extrabold uppercase tracking-widest px-5 py-2.5 rounded-lg shadow-sm transition-colors">Todos</button>
        <button class="text-gray-500 hover:text-gray-800 hover:bg-gray-100/50 text-[11px] font-extrabold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors">A caminho</button>
        <button class="text-gray-500 hover:text-gray-800 hover:bg-gray-100/50 text-[11px] font-extrabold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors">Em recolha</button>
      </div>

    </div>

    <!-- Card de Detalhe de Estafeta (João Silva) - Aberto por defeito -->
    <div class="absolute top-28 left-6 z-40 w-[340px] bg-[#2D241C] border border-[#3D352D] rounded-3xl p-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
      <!-- Info Top -->
      <div class="flex justify-between items-start mb-8">
        <h2 class="text-white font-black text-xl tracking-wide">João Silva</h2>
        <!-- Avatar real simulado num div border -->
        <div class="w-12 h-12 bg-gray-200 rounded-full border-2 border-white overflow-hidden shadow-lg">
           <img src="https://i.pravatar.cc/150?u=joaosilva" alt="João Silva" class="w-full h-full object-cover">
        </div>
      </div>
      
      <!-- Stats -->
      <div class="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
        <div>
           <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-1">Distância Total</span>
           <span class="text-white font-bold text-sm">5.2km</span>
        </div>
        <div>
           <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-1">Restante</span>
           <span class="text-white font-bold text-sm">1.2km</span>
        </div>
        <div>
           <span class="text-[9px] font-extrabold text-[#EACFA8] uppercase tracking-widest block mb-1">ETA Estimado</span>
           <span class="text-white font-bold text-sm">12 min</span>
        </div>
      </div>
      
      <!-- Button -->
      <button class="w-full bg-[#EBE5DB] hover:bg-white text-[#2D241C] text-[10px] font-extrabold uppercase tracking-widest py-3.5 rounded-xl shadow-lg border border-[#F5F3EF] flex items-center justify-center gap-3 transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
        Contactar
      </button>
    </div>

    <!-- ======= MAP MARKERS & TOOLTIPS ======= -->
    <!-- Os marcadores estão colocados manualmente via CSS translate/top/left para demonstrar a UI mock. Num cenário real viriam do LMarker e LTooltip -->
    
    <!-- Estafeta: João Silva (Em Movimento) -->
    <!-- Positioned approximately at path start M 450,550 -->
    <div class="absolute z-30" style="left: max(450px, 35%); top: max(550px, 50%); transform: translate(-50%, -50%);">
       <!-- Active Tooltip -->
       <div class="absolute bottom-[110%] left-1/2 transform -translate-x-1/2 bg-[#2D241C] border border-[#3D352D] rounded-xl p-2.5 shadow-xl flex items-center gap-3 min-w-[140px]">
          <img src="https://i.pravatar.cc/150?u=joaosilva" alt="Avatar" class="w-8 h-8 rounded-full border border-white">
          <div class="flex flex-col">
            <span class="text-white text-[10px] font-bold">João Silva</span>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="text-gray-300 text-[8px] font-bold uppercase tracking-widest">A Caminho</span>
              <span class="w-1 h-1 bg-[#EACFA8] rounded-full"></span>
              <span class="text-[#EACFA8] text-[8px] font-bold tracking-widest">12 min</span>
            </div>
          </div>
          <!-- Triângulo apontador -->
          <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#2D241C]"></div>
       </div>

       <!-- The Marker -->
       <div class="bg-[#2D241C] text-[#EACFA8] w-12 h-12 rounded-full flex items-center justify-center shadow-xl ring-4 ring-white shadow-[0_10px_20px_rgba(0,0,0,0.3)] animate-pulse">
         <span class="text-xl">🚲</span>
       </div>
    </div>

    <!-- Estafeta: Rui Sousa (Em Movimento) -->
    <!-- Positioned approx at path M 700,400 -->
    <div class="absolute z-20" style="left: max(650px, 60%); top: max(400px, 35%); transform: translate(-50%, -50%);">
       <!-- Tooltip -->
       <div class="absolute bottom-[110%] left-1/2 transform -translate-x-1/2 bg-[#2D241C] border border-[#3D352D] rounded-xl p-2.5 shadow-xl flex items-center gap-3 min-w-[140px]">
          <img src="https://i.pravatar.cc/150?u=ruisousa" alt="Avatar" class="w-8 h-8 rounded-full border border-white">
          <div class="flex flex-col">
            <span class="text-white text-[10px] font-bold">Rui Sousa</span>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="text-gray-300 text-[8px] font-bold uppercase tracking-widest">A Caminho</span>
              <span class="w-1 h-1 bg-[#EACFA8] rounded-full"></span>
              <span class="text-[#EACFA8] text-[8px] font-bold tracking-widest">2 min</span>
            </div>
          </div>
          <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#2D241C]"></div>
       </div>

       <!-- The Marker -->
       <div class="bg-[#2D241C] text-[#EACFA8] w-10 h-10 rounded-full flex items-center justify-center shadow-lg ring-2 ring-white">
         <span class="text-md">🚲</span>
       </div>
    </div>

    <!-- Loja 1: Decathlon (Belém) -->
    <!-- Positioned approx at path start M 380,620 -->
    <div class="absolute z-10" style="left: max(380px, 30%); top: max(620px, 60%); transform: translate(-50%, -50%);">
      <div class="bg-white border-[3px] border-[#2D241C] text-[#2D241C] w-9 h-9 rounded-full flex items-center justify-center shadow-md">
         <span class="text-sm font-bold mt-0.5">🏪</span>
      </div>
      <span class="absolute top-11 left-1/2 transform -translate-x-1/2 bg-[#2D241C] text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-md">Decathlon</span>
    </div>

    <!-- Loja 2: JD Sports (Saldanha) -->
    <!-- Positioned approx at path end M 600,340 -->
    <div class="absolute z-10" style="left: max(600px, 50%); top: max(340px, 30%); transform: translate(-50%, -50%);">
      <div class="bg-white border-[3px] border-[#2D241C] text-[#2D241C] w-9 h-9 rounded-full flex items-center justify-center shadow-md pb-0.5">
         <span class="text-sm font-bold mt-0.5">🏪</span>
      </div>
      <span class="absolute top-11 left-1/2 transform -translate-x-1/2 bg-[#2D241C] text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-md">JD Sports</span>
    </div>

    <!-- Casa (Destino de João Silva) (Chiado) -->
    <!-- Positioned approx at M 630,420 -->
    <div class="absolute z-10" style="left: max(630px, 55%); top: max(420px, 45%); transform: translate(-50%, -50%);">
      <div class="bg-white border-[3px] border-[#2D241C] text-[#2D241C] w-9 h-9 rounded-full flex items-center justify-center shadow-md">
         <span class="text-sm font-bold">🏠</span>
      </div>
      <span class="absolute top-11 left-1/2 transform -translate-x-1/2 bg-[#2D241C] text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-md">Casa</span>
    </div>


    <!-- ====== MAP CONTROLS (Floating Right Bottom) ====== -->
    <div class="absolute bottom-10 right-10 z-40 flex flex-col gap-3">
       <!-- Zoom controls -->
       <div class="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg flex flex-col overflow-hidden border border-gray-100">
         <button class="p-3.5 text-gray-800 hover:bg-gray-50 border-b border-gray-100 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"/></svg>
         </button>
         <button class="p-3.5 text-gray-800 hover:bg-gray-50 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M20 12H4"/></svg>
         </button>
       </div>
       
       <!-- Location -->
       <button class="bg-white/95 backdrop-blur-sm p-3.5 rounded-xl shadow-lg border border-gray-100 text-gray-800 hover:bg-gray-50 transition-colors">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
       </button>
       
       <!-- Layers -->
       <button class="bg-[#2D241C] p-3.5 rounded-xl shadow-lg border border-[#3D352D] text-white hover:bg-[#111] transition-colors">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
       </button>
    </div>

  </div>
</template>

<script setup>
// Nenhuma lógica específica a correr localmente por enquanto. Mapbox placeholder!
</script>

<style scoped>
/* Nenhum estilo scoped adicional necessário. O Tailwind processa os overlays. */
</style>
