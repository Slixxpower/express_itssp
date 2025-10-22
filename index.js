const express = require ("express");
const app = express();
const port = 3000;
app.use(express.json());

app.get('/inicio', (req, res) => {
    res.send('Oye Compa');
});

app.listen(port, () => {
    console.log('Servidor esta inicializado en http://localhost: '+ port);
});
