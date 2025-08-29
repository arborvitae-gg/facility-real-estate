const express = require('express');
const path = require('path');

const app = express();  

app.set('view engine', 'ejs')

app.get('/', (req, res) => {
    res.sendFile('index.html', {
     root: './views'
   });
})

const port = 3000;
app.listen(port, () => console.log(`Listening on port ${port}`));