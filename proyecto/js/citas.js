//crear los selectores

const nombreInput = document.querySelector("#nombre");
const emailInput = document.querySelector("#email");
const telefonoInput = document.querySelector("#telefono");
const fechaInput = document.querySelector("#fecha");
const horaInput = document.querySelector("#hora");
const origenInput = document.querySelector("#origen");
const destinoInput = document.querySelector("#destino");
const formulario = document.querySelector("#nueva-cita");
const asientosInput = document.querySelector("#asientos");
const contenedorCitas = document.querySelector('#citas');
const pasajerosInput = document.querySelector("#pasajeros");

// document.addEventListener('DOMContentLoaded', );

let editar;
class citas {
    //como se va a generar la informacion que se quiere almacenar
    //se inicializa la estructura donde se almacenan los arreglos de la clase cita
    constructor() {
        //this hace referencia a la clase
        //se crea un arreglo con el fin de agregar en cada posicion un objeto
        this.citas = []; //citas {citas: Array(1)}  (citas: objeto)
        console.log(this.citas); //[]  (array(0)) arreglo vacio
    }
    //elementos: funciones de una clase
    agregarCita(cita) {
        console
        this.citas = [...this.citas, cita]
        console.log(this.citas)  //[{}] 
    }
    eliminarCita(id) {
        this.citas = this.citas.filter(cita => cita.id != id);
    }

    editarCita(citaAct){
        this.citas = this.citas.map(citas => citas.id === citaAct.id ? citaAct : citas)
    }

}

class ui {
    imprimirAlerta(mensaje, tipo) {
        const divMensaje = document.createElement('div');
        divMensaje.classList.add('text-center', 'd-block', 'col-12');

        if(tipo === 'error') {
            divMensaje.classList.add('alert-danger');
        } else {
            divMensaje.classList.add('alert-success');
        }

        divMensaje.textContent = mensaje;
        document.querySelector('#contenido').insertBefore(divMensaje, document.querySelector('.agregar-cita'))
    
        setTimeout(() => {
            divMensaje.remove()
        }, 3000)
    }
    imprimirCitas({citas}) { 
        console.log(citas); //ui {} (objeto)

        this.limpiarHTML();
        // console.log(citas);
        //console.log("imprimiendo citas");
        citas.forEach(citas => { //citas: propiedad de objeto
            const {nombre, email, id, telefono, fecha, hora, origen, destino, asientos, pasajeros} = citas;
            const divCita = document.createElement('div');
            divCita.classList.add('cita', 'p-3');
            //indexar id dentro del html
            divCita.dataset.id = id;

            //generar el texto para la ficha de la cita
            const nombreParrafo = document.createElement('h2');
            nombreParrafo.classList.add('card-title', 'font-weight-bolder');
            nombreParrafo.textContent = nombre;

            const emailParrafo = document.createElement('p');
            emailParrafo.innerHTML = `
             <span class="font-weight-bolder">Correo:${email}</span>
            `

            const telefonoParrafo = document.createElement('p');
            telefonoParrafo.innerHTML = `
                <span class="font-weight-bolder">Telefono: ${telefono}</span>
            `
            const fechaParrafo = document.createElement('p');
            fechaParrafo.innerHTML = `
                <span class="font-weight-bolder">Fecha: ${fecha}</span>
            `

            const horaParrafo = document.createElement('p');
            horaParrafo.innerHTML = `
                <span class="font-weight-bolder">Hora: ${hora}</span>
            `

            const origenParrafo = document.createElement('p');
            origenParrafo.innerHTML = `
                <span class="font-weight-bolder">Origen: ${origen}</span>
            `

            const destinoParrafo = document.createElement('p');
            destinoParrafo.innerHTML = `
                <span class="font-weight-bolder">Destino: ${destino}</span>
            `

            const asientosParrafo = document.createElement('p');
            asientosParrafo.innerHTML = `
                <span class="font-weight-bolder">Asientos: ${asientos}</span>
            `

            const pasajerosParrafo = document.createElement('p');
            pasajerosParrafo.innerHTML = `
                <span class="font-weight-bolder">Pasajeros: ${pasajeros}</span>
            `

            const btnEliminar = document.createElement('button'); 
            btnEliminar.classList.add('btn', 'btn-danger', 'mr-2');
            btnEliminar.innerHTML = 'Eliminar <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
            btnEliminar.onclick = () => eliminarCitas(id);

            const btnEditar = document.createElement('button');
            btnEditar.classList.add('btn', 'btn-info');
            btnEditar.innerHTML = 'Editar <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>'
            btnEditar.onclick = () => cargarEdicion(citas);

            divCita.appendChild(nombreParrafo);
            divCita.appendChild(emailParrafo);
            divCita.appendChild(telefonoParrafo);
            divCita.appendChild(fechaParrafo);
            divCita.appendChild(horaParrafo);
            divCita.appendChild(origenParrafo);
            divCita.appendChild(destinoParrafo);
            divCita.appendChild(asientosParrafo);
            divCita.appendChild(pasajerosParrafo);
            divCita.appendChild(btnEliminar);
            divCita.appendChild(btnEditar);
            

            contenedorCitas.appendChild(divCita);
        })
    }

     limpiarHTML() {
        while(contenedorCitas.firstChild) {
            contenedorCitas.removeChild(contenedorCitas.firstChild);
        }
    }
}
//instancia 'administarCitas': permite acceder a los metodos dentro de la clase
const administrarCitas = new citas;
const useri = new ui;

console.log(administrarCitas); //citas {citas: Array(1)}  (citas: objeto)

//crear eventos
eventListener();
function eventListener() {

    // document.addEventListener("DOMContentLoaded", () => {
    // administrarCitas = JSON.parse(localStorage.getItem("citas")) || [];
    // useri.imprimirCitas(administrarCitas);
    //     console.log(administrarCitas);
    // })

    nombreInput.addEventListener('input', datosCitas)
    emailInput.addEventListener('input', datosCitas);
    telefonoInput.addEventListener('input', datosCitas);
    fechaInput.addEventListener('input', datosCitas);
    horaInput.addEventListener('input', datosCitas);
    origenInput.addEventListener('input', datosCitas);
    destinoInput.addEventListener('input', datosCitas);
    asientosInput.addEventListener('click', datosCitas);
    pasajerosInput.addEventListener('click', datosCitas);
    formulario.addEventListener('submit', nuevaCita);
}

//creacion de estructura que permita guardar la informacion de la cita
const citasObj = {
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    origen: '',
    destino: '',
    asientos: '',
    pasajeros: ''
}

console.log(citasObj); //{} (objeto)
function datosCitas(e) {
    console.log(e.target)
    //guardar el valor en la posicion x del objeto
    citasObj[e.target.name] = e.target.value;
    console.log(citasObj)
}


function nuevaCita(e) {
    e.preventDefault();
    const {nombre, email, telefono, fecha, hora, origen, destino, asientos, pasajeros} = citasObj;

    if(nombre === "" || email === "" || telefono === "" || fecha === "" || hora === "" || origen === "" || destino === "" || asientos === "" || pasajeros === "") {
        useri.imprimirAlerta("Todos los campos deben ser llenados", 'error');
        return;
    } 

    if(editar) {
        editar = false;
        administrarCitas.editarCita({...citasObj});
        useri.imprimirCitas(administrarCitas);
        console.log(administrarCitas);
        useri.imprimirAlerta("La cita se ha modificado extosamente", "success");
    } else {
        administrarCitas.agregarCita({...citasObj});
        useri.imprimirCitas(administrarCitas);
        useri.imprimirAlerta("La cita se ha cargado exitosamente", "success");
    }

}

// function nuevaCita(e) {
//     e.preventDefault();
//     console.log(citasObj);

//     //extraer informacion del objeto de citas
//     const {nombre, email, telefono, fecha, hora, origen, destino, asientos, pasajeros} = citasObj;
    
//     //validaciones
//     if(nombre === "" || email === "" || telefono === "" || fecha === "" || hora === "" || origen === "" || destino === "" || asientos === "" || pasajeros === "") {
//         useri.imprimirAlerta("todos los campos son obligatorios", 'error');
//         return;

//     }

//     if(editar) {
//         console.log("edicion");
//         editar = false;
//         administrarCitas.editarCita({...citasObj});
//         console.log({...citasObj}); //{}  (objeto)
//         useri.imprimirAlerta("Se ha modificado la reserva correctamente");
//     } else {
//     //agregando citas
//     console.log("creando cita");
//     citasObj['id'] = Date.now();
//     administrarCitas.agregarCita({...citasObj});
//     console.log(citasObj);
//     useri.imprimirAlerta('Su reserva se ha agregado satisfactoriamente')
//     }



//     //reset de formlario

//     formulario.reset();
//     console.log(administrarCitas); //citas {citas: Array(1)}  (citas: objeto)
//     console.log(administrarCitas.citass); //[{}]
//     console.log(administrarCitas.citas[0]); //{telefono:"2212", nombre: "efeefe", ...}
//     //reiniciar objeto para borrar los datos que ya han sido mandados a la clase
//     reiniciarObjeto();
//     useri.imprimirCitas(administrarCitas);
//     sincronizarLS();
// }

function reiniciarObjeto() {
    citasObj.mascota = "";
    citasObj.propietario = "";
    citasObj.telefono = "";
    citasObj.fecha = "";
    citasObj.hora = "";
    citasObj.origen = "";
    citasObj.destino = "";
    citasObj.asientos = "";
    citasObj.pasajeros = "";
}


function eliminarCitas(id) {
    administrarCitas.eliminarCita(id);
    useri.imprimirCitas(citas);
}




// function eliminarCitas(id) {
//     console.log--("eliminar cita");
//     administrarCitas.eliminarCita(id);

//     //mostrar un mensaje
//     useri.imprimirAlerta('La reserva se ha eliminado correctamente');
//     //actualizar
//     useri.imprimirCitas(administrarCitas)
//     console.log(administrarCitas); 
// }

// console.log(datosCitas());
console.log(administrarCitas);



function sincronizarLS() {
    localStorage.setItem("citas", JSON.stringify(administrarCitas));
}

function cargarEdicion(cita) {
    console.log("editando")
    console.log(cita)
    const {nombre, id, email, telefono, fecha, hora, asientos, origen, destino, pasajeros} = cita;
    //llenar los inputs
    nombreInput.value = nombre;
    emailInput.value = email;
    fechaInput.value = fecha;
    horaInput.value = hora;
    origenInput.value = origen;
    destinoInput.value = destino;
    telefonoInput.value = telefono;
    pasajerosInput.value = pasajeros;
    asientosInput.value = asientos;


    //llenar el objeto
    citasObj.nombre = nombre;
    citasObj.email = email;
    citasObj.telefono = telefono;
    citasObj.fecha = fecha;
    citasObj.hora = hora;
    citasObj.origen = origen;
    citasObj.destino = destino;
    citasObj.asientos = asientos;
    citasObj.pasajeros = pasajeros;
    citasObj['id'] = id;

    formulario.querySelector('button[type=submit]').textContent = 'Guardar';
    editar = true;
}

// console.log({citas});
funcion(administrarCitas);

function funcion({citas}){
    console.log(citas);
}