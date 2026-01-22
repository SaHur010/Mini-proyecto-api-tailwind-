const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const gridContenedor = document.getElementById('grid-personajes');
const tituloPrincipal = document.getElementById('titulo-principal');
const modal = document.getElementById('modal-detalle');
const modalContent = document.getElementById('modal-content');

const contenedorBarra = document.getElementById('contenedor-barra');
const barra = document.getElementById('barra-progreso');
const textoPorcentaje = document.getElementById('texto-porcentaje');
const estadoCarga = document.getElementById('estado-carga');

const btnPersonajes = document.getElementById('btn-personajes');
const btnEpisodios = document.getElementById('btn-episodios');


function actualizarBarra(progreso, mensaje) {
    if (barra) {
        barra.style.width = `${progreso}%`;
        textoPorcentaje.innerText = `${progreso}%`;
        estadoCarga.innerText = mensaje;
    }
}

async function gestionarNavegacion(boton, url, callback, nombre) {
    tituloPrincipal.innerHTML = `Rick <span class="text-brand-accent">&</span> Morty - ${nombre}`;
    contenedorBarra.style.display = "flex";
    contenedorBarra.style.opacity = "1";
    [btnPersonajes, btnEpisodios].forEach(b => {
        b.classList.remove('bg-brand-accent', 'text-white');
        b.classList.add('text-white');
    });
    boton.classList.add('bg-brand-accent', 'text-white');
    if (window.innerWidth < 768) sidebar.classList.add('-translate-x-full');

    actualizarBarra(30, "Conectando...");
    try {
        const res = await fetch(url);
        actualizarBarra(60, "Sincronizando...");
        const data = await res.json();
        actualizarBarra(100, "Sincronizado");

        callback(data.results);
        setTimeout(() => {
            contenedorBarra.style.opacity = "0";
            setTimeout(() => { contenedorBarra.style.display = "none"; }, 700);
        }, 1200);

    } catch (e) {
        actualizarBarra(0, "Error de Dimensión");
        console.error(e);
    }
}

function renderPersonajes(lista) {
    gridContenedor.innerHTML = lista.map(p => {
        const pData = JSON.stringify(p).replace(/'/g, "&apos;");
        return `
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
                <img src="${p.image}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500">
                <div class="p-5">
                    <span class="text-[10px] font-bold uppercase ${p.status === 'Alive' ? 'text-green-500' : 'text-red-500'}">${traducir(p.status)}</span>
                    <h3 class="text-brand-dark font-bold text-lg leading-tight mt-1 mb-4">${p.name}</h3>
                    <button onclick='abrirDetalles(${pData})' class="w-full bg-brand-dark text-white py-2 rounded-xl hover:bg-brand-accent transition-all font-bold shadow-md">Detalles</button>
                </div>
            </div>`;
    }).join('');
}

function renderEpisodios(lista) {
    gridContenedor.innerHTML = lista.map(e => `
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-brand-accent transition-all duration-300">
            <div class="text-brand-accent font-black text-xs uppercase mb-1">${e.episode}</div>
            <h3 class="text-brand-dark font-bold text-lg mb-4 leading-tight">${e.name}</h3>
            <p class="text-gray-400 text-xs border-t pt-4 italic">Lanzamiento: ${e.air_date}</p>
        </div>`).join('');
}

function abrirDetalles(p) {
    const modal = document.getElementById('modal-detalle');
    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <div class="flex flex-col md:flex-row">
            <img src="${p.image}" class="md:w-1/2 object-cover h-64 md:h-auto">
            <div class="p-8 md:w-1/2 flex flex-col justify-center">
                <h2 class="text-3xl font-black text-brand-dark leading-none uppercase italic">${p.name}</h2>
                <div class="mt-6 space-y-3 text-sm text-gray-600 border-t pt-4 font-medium">
                    <p>🧬 <b>Especie:</b> ${traducir(p.species)}</p>
                    <p>🚻 <b>Género:</b> ${traducir(p.gender)}</p>
                    <p>📍 <b>Origen:</b> ${p.origin.name}</p>
                    <p>🌍 <b>Ubicación:</b> ${p.location.name}</p>
                    <p>📊 <b>Estado:</b> <span class="text-brand-accent font-bold">${traducir(p.status)}</span></p>
                </div>
            </div>
        </div>`;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function cerrarModal() {
    const modal = document.getElementById('modal-detalle');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function traducir(t) {
    const d = { 'Alive': 'Vivo', 'Dead': 'Muerto', 'unknown': 'Desconocido', 'Male': 'Masculino', 'Female': 'Femenino', 'Human': 'Humano', 'Alien': 'Alienígena' };
    return d[t] || t;
}

menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('-translate-x-full');
});

btnPersonajes.addEventListener('click', () => 
    gestionarNavegacion(btnPersonajes, "https://rickandmortyapi.com/api/character", renderPersonajes, "Personajes")
);

btnEpisodios.addEventListener('click', () => 
    gestionarNavegacion(btnEpisodios, "https://rickandmortyapi.com/api/episode", renderEpisodios, "Episodios")
);

btnPersonajes.click();