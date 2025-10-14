let incidencies = [
  {
    id: 1,
    titol: "Error d'inici de sessió",
    descripcio: "Els usuaris no poden iniciar sessió al sistema",
    estat: "Obert",
    prioritat: "Alta",
    dataCreacio: "2024-01-15",
    assignat: "Joan García",
  },
  {
    id: 2,
    titol: "Problema amb la impressora",
    descripcio: "La impressora de l'oficina no imprimeix correctament",
    estat: "En proces",
    prioritat: "Mitjana",
    dataCreacio: "2024-01-14",
    assignat: "Maria López",
  },
  {
    id: 3,
    titol: "Actualització de programari",
    descripcio: "Actualitzar el programari de seguretat dels ordinadors",
    estat: "Tancat",
    prioritat: "Baixa",
    dataCreacio: "2024-01-10",
    assignat: "Pere Martínez",
  },
  {
    id: 4,
    titol: "Actualització de programari",
    descripcio: "El monitor mostra línies estranyes.",
    estat: "Obert",
    prioritat: "Mitjana",
    dataCreacio: "2024-02-23",
    assignat: "Anna Torres",
  },
  {
    id: 5,
    titol: "Recuperació de fitxers",
    descripcio: "S'han esborrat fitxers importants.",
    estat: "En proces",
    prioritat: "Alta",
    dataCreacio: "2024-03-18",
    assignat: "Carlos Ruiz",
  }
];

// Mapeo de colores por estado
let colorEstat = {
  "Obert": "bg-success",      // verde para Obert
  "En proces": "bg-warning",  // amarillo para En proces
  "Tancat": "bg-secondary"    // gris para Tancat
}

// Mapeo de colores por prioridad
let colorPrio = {
  "Alta": "bg-danger",    // rojo para Alta
  "Mitjana": "bg-success",// verde para Mitjana
  "Baixa": "bg-primary"   // azul para Baixa
}

renderTabla();
cambioFilt();
actualEstadistica();
obrirModalNova();
netejarFiltres();
obtenirFiltres();
afegirIncidencia();

function renderTabla() {
  let tabla = document.querySelector("tbody");
  tabla.innerHTML = ""; // LIMPIAMOS el contenido para no duplicar filas

  if (incidencies.length === 0) {
    tabla.innerHTML = "<tr><td colspan='9'>No hi ha incidencies!!!!</td></tr>"; // Mostrar mensaje en tabla, con colspan para que ocupe toda la fila
  } else {
    for (let i = 0; i < incidencies.length; i++) {
      const textoTrunc = incidencies[i].descripcio.slice(0, 25) + "...";
      let tr =
        `<tr>
            <td>${incidencies[i].id}</td>
            <td>${incidencies[i].titol}</td>
            <td>${textoTrunc}</td>
            <td><span class="badge ${colorEstat[incidencies[i].estat]}">${incidencies[i].estat}</span></td>
            <td><span class="badge ${colorPrio[incidencies[i].prioritat]}">${incidencies[i].prioritat}</span></td>
            <td>${incidencies[i].assignat}</td>
            <td>${incidencies[i].dataCreacio}</td>
            <td><button class="btn btn-sm btn-success">Edita</button></td>
            <td><button class="btn btn-sm btn-danger">Elimina</button></td>
        </tr>`;
      tabla.innerHTML += tr;
    }
  }
}

// Añadimos el event listener SOLO UNA VEZ y fuera del render para evitar múltiples bindings
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("btn-success")) {
    console.log("Iniciando la edición del registro");
  }

  if (event.target.classList.contains("btn-danger")) {

    event.target.closest("tr").remove();
    console.log("Eliminando el registro seleccionado");
    actualEstadistica();
  }
})

function cambioFilt() {
  let filtroPrio = document.querySelector("#filtrePrioritat");
  let filtroEst = document.querySelector("#filtreEstat");

  filtroPrio.addEventListener("change", function () {
    obtenirFiltres(); // Llegeix els valors cada cop que canvies la prioritat
    actualEstadistica();
  });

  filtroEst.addEventListener("change", function () {
    obtenirFiltres(); // Llegeix els valors cada cop que canvies l’estat
    actualEstadistica();
  });
}

function netejarFiltres() {
  let filtroPrio = document.querySelector("#filtrePrioritat");
  let filtroEst = document.querySelector("#filtreEstat");

  const btnNetejar = document.querySelector(".btn-secondary");
  btnNetejar.addEventListener("click", () => {
    filtroPrio.value = "";
    filtroEst.value = "";
    renderTabla();  // Volvemos a renderizar la tabla SIN duplicar, porque limpiamos el tbody antes
    actualEstadistica();  // Actualizamos estadísticas al limpiar filtros
  });
}

function actualEstadistica() {
  const incidenciesTot = document.querySelector("#estadistica1");
  incidenciesTot.textContent = `${incidencies.length}`;

  const incidenciesObert = document.querySelector("#estadistica2");
  const incidenciesObertes = incidencies.filter((elem) => elem.estat == "Obert").length;
  incidenciesObert.textContent = incidenciesObertes;

  const incidenciesProces = document.querySelector("#estadistica3");
  const incidenciesProc = incidencies.filter((elem) => elem.estat == "En proces").length;
  incidenciesProces.textContent = incidenciesProc;

  const incidenciesTancat = document.querySelector("#estadistica4");
  const incidenciesTancades = incidencies.filter((elem) => elem.estat == "Tancat").length;
  incidenciesTancat.textContent = incidenciesTancades;
}

function obtenirFiltres() {
  let filtrePrioritat = document.querySelector("#filtrePrioritat");
  let filtreEstat = document.querySelector("#filtreEstat");

  let valorPrioritat = filtrePrioritat.value;
  let valorEstat = filtreEstat.value;
  cambiarFiltros(valorPrioritat, valorEstat);
}

function cambiarFiltros(valorPrioritat, valorEstat) {
  let tabla = document.querySelector("tbody");
  tabla.innerHTML = "";

  let filtradas = incidencies.filter(inciden =>
    (valorEstat === "" || inciden.estat === valorEstat) &&
    (valorPrioritat === "" || inciden.prioritat === valorPrioritat)
  );

  if (filtradas.length === 0) {
    tabla.innerHTML = "<tr><td colspan='9'>No hi ha incidències amb aquests filtres.</td></tr>";
  } else {
    for (let i = 0; i < filtradas.length; i++) {
      let inciden = filtradas[i];
      let textoTrunc = inciden.descripcio.slice(0, 25) + "...";
      tabla.innerHTML += `
        <tr>
          <td>${inciden.id}</td>
          <td>${inciden.titol}</td>
          <td>${textoTrunc}</td>
          <td><span class="badge ${colorEstat[inciden.estat]}">${inciden.estat}</span></td>
          <td><span class="badge ${colorPrio[inciden.prioritat]}">${inciden.prioritat}</span></td>
          <td>${inciden.assignat}</td>
          <td>${inciden.dataCreacio}</td>
          <td><button class="btn btn-sm btn-success">Edita</button></td>
          <td><button class="btn btn-sm btn-danger">Elimina</button></td>
        </tr>`;
    }
  }
}

function obrirModalNova() {
  const btn = document.querySelector('.btn-primary');
  btn.addEventListener('click', function () {
    const modal = new bootstrap.Modal(document.querySelector("#exampleModal")); //Con esto creamos un objeto modal de Bootstrap y lo preparamos para poder manipular desde JavaScript.
    modal.show();
  })
}

function afegirIncidencia() {
  
  let btnAfegir = document.querySelector("#btnAfegir");

  btnAfegir.addEventListener("click", function () {
    const nuevoID = document.querySelector("#incidencia-id").value;
    const nuevoTitol = document.querySelector("#incidencia-titol").value;
    const nuevoDescripcio = document.querySelector("#incidencia-text").value;
    const nuevoEstat = document.querySelector("#incidencia-estat").value;
    const nuevoPrioritat = document.querySelector("#incidencia-prioritat").value;
    const nuevoAssignat = document.querySelector("#incidencia-assignat").value;
    const nuevoData = document.querySelector("#incidencia-data").value;

    incidencies.push({
      id: nuevoID,
      titol: nuevoTitol,
      descripcio: nuevoDescripcio,
      estat: nuevoEstat,
      prioritat: nuevoPrioritat,
      assignat: nuevoAssignat,
      dataCreacio: nuevoData,
    });

    renderTabla();

    console.log(incidencies);
  });
}


