function buscarProducto(event){

    // Detecta ENTER
    if(event.keyCode === 13){

        const input = document.getElementById("codigo").value.trim();

        // Si está vacío no hace nada
        if(input === ""){
            return;
        }

        // Buscar producto en arreglo
        for(let i = 0; i < productos.length; i++){

            if(productos[i][0] === input){

                var tabla = document.getElementById("productos_id");
                var row = tabla.insertRow();

                var cell1 = row.insertCell(0);
                var cell2 = row.insertCell(1);
                var cell3 = row.insertCell(2);
                var cell4 = row.insertCell(3);

                let precio = productos[i][2];

                // Nombre
                cell1.innerHTML = productos[i][1];

                // Precio con clase para manipular
                cell2.innerHTML = `<span class="precio">${precio}</span>`;

                // Cantidad editable
                cell3.innerHTML = `<input type="number" value="1" min="1" onchange="calcularTotalFila(this)">`;

                // Total inicial
                cell4.innerHTML = `<span class="total">${precio}</span>`;

                // Limpiar input para siguiente escaneo
                document.getElementById("codigo").value = "";

                // Actualizar total general
                calcularTotalGeneral();

                return;
            }
        }

        // Si no encuentra producto
        alert("Producto no encontrado");
        document.getElementById("codigo").value = "";
    }
}


// Calcula total de la fila
function calcularTotalFila(input){

    let fila = input.parentNode.parentNode;

    let precio = parseFloat(fila.querySelector(".precio").textContent);
    let cantidad = parseInt(input.value);

    // Validar cantidad
    if(isNaN(cantidad) || cantidad < 1){
        cantidad = 1;
        input.value = 1;
    }

    let total = precio * cantidad;

    fila.querySelector(".total").textContent = total;

    calcularTotalGeneral();
}


// Calcula total general del carrito
function calcularTotalGeneral(){

    let totales = document.querySelectorAll(".total");
    let cantidades = document.querySelectorAll("input[type='number']");

    let suma = 0;
    let totalProductos = 0;

    // Sumar dinero
    totales.forEach(t => {
        suma += parseFloat(t.textContent);
    });

    // Sumar cantidades
    cantidades.forEach(c => {
        totalProductos += parseInt(c.value);
    });

    // Mostrar en pantalla
    let totalGeneral = document.getElementById("totalGeneral");
    let cantidadProductos = document.getElementById("cantidadProductos");

    if(totalGeneral){
        totalGeneral.textContent = suma.toFixed(2);
    }

    if(cantidadProductos){
        cantidadProductos.textContent = totalProductos;
    }
}