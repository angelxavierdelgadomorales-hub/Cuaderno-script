document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Frena el envío automático y la recarga de página
    event.preventDefault();

    // Obtención de valores ingresados
    const usuario = document.getElementById('username').value;
    const contrasena = document.getElementById('password').value;

    // Acción de prueba
    alert(`Procesando ingreso de: ${usuario}`);
    console.log('Credenciales capturadas:', { usuario, contraseña });
});


function validarAcceso() {
    let usuarioCorrecto = "Xavier";
    let claveCorrecta = "xavi321";
    
    let userIntent;
    let passIntent;

    
    do {
        userIntent = document.getElementById('userInput').value;
        
        if (userIntent !== usuarioCorrecto) {
            alert("Usuario incorrecto. Intente de nuevo.");
            return; 
        }
    } while (userIntent !== usuarioCorrecto);

    
    do {
        passIntent = document.getElementById('passInput').value;

        if (passIntent !== claveCorrecta) {
            alert("Contraseña incorrecta. Intente de nuevo.");
            return; 
        }
    } while (passIntent !== claveCorrecta);

    
    alert("Datos correctos. Redirigiendo a la página principal...");
    window.location.href = "https://dealer.porsche.com/gt/guatemala/es-GT"; 
}