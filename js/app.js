let inputTareas = document.getElementById("inputTareas");
let listaTareas = document.getElementById("listaTareas");


// FUNCION PARA MOSTRAR TAREAS
async function cargarTareas() {

    listaTareas.innerHTML = "";

    const { data, error } = await supabaseClient
        .from("task")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        console.log(error);
        return;
    }

    data.forEach((tarea) => {

        let li = document.createElement("li");

        li.textContent = tarea.titulo;

        listaTareas.appendChild(li);

    });
}


// AGREGAR TAREA
inputTareas.addEventListener("keydown", async (event) => {

    if (event.key === "Enter") {

        let texto = inputTareas.value.trim();

        if (texto === "") return;

        const { error } = await supabaseClient
            .from("task")
            .insert([
                {
                    titulo: texto
                }
            ]);

        if (error) {
            console.log(error);
            return;
        }

        inputTareas.value = "";

        // RECARGAR LISTA
        cargarTareas();
    }
});


// CARGAR AL INICIAR
cargarTareas();