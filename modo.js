function cambiarModo(){

    document.body.classList.toggle("dark-mode");

    const boton = document.getElementById("boton-estilo");

    if(document.body.classList.contains("dark-mode")){

        boton.textContent = "☀️ Modo Claro";

    }else{

        boton.textContent = "🌙 Modo Oscuro";

    }
}