/************************************************************
 *  P2ACT5 - Express Básico: Tutorial de Git
 *  Manejo de rutas con Express
 ************************************************************/
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

/***** Middleware - utilizando use *****/
// Para utilizar archivos estáticos desde la carpeta 'public' (css, imágenes, video, audio)
app.use(express.static(path.join(__dirname, 'public')));

/************************ RUTAS ************************/

// Página de inicio: ¿Qué es Git? + Instalación
app.get('/', (req, res) => {
    console.log(__dirname + '/views/index.html');
    res.sendFile(__dirname + '/views/index.html');
});

// Los 4 estados de Git
app.get('/estados', (req, res) => {
    console.log(__dirname + '/views/estados.html');
    res.sendFile(__dirname + '/views/estados.html');
});

// Configuración inicial (credenciales)
app.get('/configuracion', (req, res) => {
    console.log(__dirname + '/views/configuracion.html');
    res.sendFile(__dirname + '/views/configuracion.html');
});

// Comandos básicos: init, status, add, commit
app.get('/basicos', (req, res) => {
    console.log(__dirname + '/views/basicos.html');
    res.sendFile(__dirname + '/views/basicos.html');
});

// Manejo de cambios: diff, log, restore, checkout, rm
app.get('/cambios', (req, res) => {
    console.log(__dirname + '/views/cambios.html');
    res.sendFile(__dirname + '/views/cambios.html');
});

// Ramas: branch, switch, merge
app.get('/ramas', (req, res) => {
    console.log(__dirname + '/views/ramas.html');
    res.sendFile(__dirname + '/views/ramas.html');
});

// Repositorio remoto: clone, push, pull
app.get('/remoto', (req, res) => {
    console.log(__dirname + '/views/remoto.html');
    res.sendFile(__dirname + '/views/remoto.html');
});

/************************ SERVIDOR ************************/
app.listen(PORT, () => {
    console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});