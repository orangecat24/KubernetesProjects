const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

// Path to backend folder (PVC-mounted images)
const imageFolder = '/usr/share/nginx/html/images'; // <-- use the PVC path
app.use('/images', express.static(imageFolder));

// Homepage route
app.get('/', (req, res) => {
    fs.readdir(imageFolder, (err, files) => {
        if (err) return res.send('Gabim gjatë leximit të dosjes së imazheve');

        let images = files.filter(f => /\.(jpg|jpeg|png|gif|txt)$/i.test(f));

        let html = `
        <html>
        <head>
            <title>Galeria e Imazheve – Kubernetes</title>
        </head>
        <body>
            <h1>Galeria e Imazheve – Laboratori i PVC-ve Dinamike</h1>
            <p>Këtu shfaqen imazhet e projektit për të demonstruar që storage mbijetojnë pas fshirjes së pod-it.</p>
        `;

        images.forEach(img => {
            html += `<div><img src="/images/${img}" width="200px"/><p>${img}</p></div>`;
        });

        html += `</body></html>`;

        res.send(html);
    });
});

// Start server
app.listen(port, () => {
    console.log(`Frontend running at http://localhost:${port}`);
});

