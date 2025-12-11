/*
para ejecutar el servidor:
node app.js

para detener el servidor:
ctrl + c

*/

const express = require('express'); // importa el módulo express, para manejar las rutas y responder a las peticiones http
const path = require('path'); // importa el módulo path, para manejar las rutas

const app = express(); // crea una instancia de express (crea un servidor)
const port = 3000; // define el puerto en el que se ejecutará el servidor

// intercepta los datos enviados por el formulario
// y los convierte en un objeto, antes de que lleguen al manejador de la ruta
app.use(express.urlencoded({ extended: true })); 

// establece EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // Ruta a la carpeta 'views'

// Ruta para la vista inicial (GET /)
app.get('/', (req, res) => {
    res.render('index'); // Renderiza index.ejs
});

// Ruta para manejar el submit del formulario (POST /submit-animal-favorito)
app.post('/submit-animal-favorito', (req, res) => {
    const nombreAnimalFavorito = req.body.animal_favorito; // Obtiene el nombre del input 'animal_favorito'

    // carga la segunda vista (animal-favorito.ejs) para mostrar el nombre del animal favorito
    res.render('animal-favorito', { animal_favorito: nombreAnimalFavorito }); // renderiza animal-favorito.ejs y pasa el nombre del animal favorito
});

// inicia el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
