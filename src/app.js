const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

//middleware
app.use(express.json());

//route utama
app.get('/', (req, res) => {
    res.json({ message: 'Student Management API', 
        status: 'running'
     });
});

//menjalankan server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
