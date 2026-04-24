const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const SECRET_KEY = 'mi_clave_secreta';

const user = {
    id: 1,
    username: 'admin',
    password: '1234'
};

const user2 = {
    id: 2,
    username: 'user',
    password: '1234'
};



app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === user.username && password === user.password) {
        const token = jwt.sign(
            { id: user.id, username: user.username },
            SECRET_KEY,
            { expiresIn: '1h' }
        );
        return res.json({ token });
    } else if (username === user2.username && password === user2.password) {
        const token = jwt.sign(
            { id: user2.id, username: user2.username },
            SECRET_KEY,
            { expiresIn: '10s' }
        );
        return res.json({ token });
    }

    res.status(401).json({ message: 'Invalid credentials' });
});

const verifyToken = require('./middleware/auth');

app.get('/dashboard', verifyToken, (req, res) => {
    res.json({
        message: 'Bienvenido al dashboard ',
        user: req.user
    });
});

app.get('/public', (req, res) => {
    res.json({ message: 'This is a public endpoint' });
});


app.get('/', (req, res) => {
    res.json({ message: 'Welcome Rocio Vazquez' });
});

app.post('/login', (req, res) => {
    console.log("TOKEN ROBADO", req.body.token);
});
app.listen(4000, () => {
    console.log('Rocio Vazquez - Server is running on http://localhost:4000');
});