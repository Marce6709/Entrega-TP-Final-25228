// Vamos a identificar con un id al formulario, a los campos (email y psw)
// y también al botón de Ingresar

//Vamos a extraer los datos de los campos email y psw

//Crear una función que permita comparar el email y psw cons los datos válidos
//Utimizamos email y psw hardcodeados.

//Si nuestros datos que ingresa el usuario son correctos, redireccionamos a
//bienvenida.html

//Caso contrario, mostramos un mensaje de error.

function validarForm() {
    console.log("Entramos a la función validarForm");
    const emailValido = "admin@admin.com";
    const pswValido = "admin123";

    const usrEmail = document.getElementById('id_mail').value;
    const usrPsw = document.getElementById('id_psw').value;

    let esValido = true;

    //Condicionales para validar

    if(usrEmail.length < 1) {
        mostrarError('empty_email', 'El campo de email no puede estar vacío');
        esValido = false;
    } else {
        ocultaError('empty_email');
    }

    if(usrPsw.length < 1) {
        mostrarError('empty_psw', 'El campo password no puede estar vacío');
        esValido = false;
    } else {
        ocultaError('empty_psw');
    }

    if(emailValido !== usrEmail || pswValido !== usrPsw) {
        mostrarError('login_error', 'Las credenciales no son válidas');
        esValido = false;
    } else {
        ocultaError('login_error');
    }

    return esValido;

}

    function mostrarError(fieldID, message) {
        const errorElement = document.getElementById(fieldID + '_error');
        errorElement.textContent = "❌" + message;
        errorElement.style.display = 'block';
    }

    function ocultaError(fieldID) {
        const errorElement = document.getElementById(fieldID + '_error');
        errorElement.style.display = 'none';
    }


    /*
    Agregamos un listener a nuestro botón Ingresar, que al hacer click el usuario
    sobre el mismo, se dispare la función de validarForm.
    */

    const btnIngresar = document.getElementById('btn_login');
    btnIngresar.addEventListener('click', function(event) {
        event.preventDefault;
        console.log("Se hizo click en el botón Ingresar");
        if(validarForm()) {
            window.location.href = "pages/bienvenida.html";
        }
    });
