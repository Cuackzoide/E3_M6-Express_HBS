const express = require('express');
const hbs = require('hbs');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.set('view engine', 'hbs');
app.set('views', './views');
hbs.registerPartials(__dirname + '/views/partials'); // Registramos los parciales
hbs.registerHelper('priorityClass', function (priority) {
    if (priority === 'alta') {
        return 'priority-high';
    } else if (priority === 'media') {
        return 'priority-medium';
    } else {
        return 'priority-low';
    }
});

app.get('/perfil', (req, res) => {
    res.render('perfil', {
        nombre: 'Carlos',
        profesion: 'Desarrollador Web'
    });
});

app.get('/dashboard', (req, res) => {
    const data = {
        user: {
            name: 'Carlos',
            isAdmin: true
        },
        projects: [
            {
                name: 'API Gateway',
                isCompleted: false,
                tasks: [
                    { description: 'Diseñar endpoints', priority: 'alta' },
                    { description: 'Implementar JWT', priority: 'alta' },
                    { description: 'Crear documentación', priority: 'media' }
                ]
            },
            {
                name: 'Refactor del Frontend',
                isCompleted: true,
                tasks: [
                    { description: 'Migrar a React 18', priority: 'baja' },
                    { description: 'Actualizar dependencias', priority: 'baja' }
                ]
            },
            {
                name: 'Base de Datos',
                isCompleted: false,
                tasks: [] // Proyecto sin tareas para probar el condicional 'else'
            }
        ]
    };
    res.render('dashboard', data);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});