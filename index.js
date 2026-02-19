const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res)=>{
    res.send('User Server Is Running');
})

const users = [
    {id: '01', name: 'sabana', email: 'sabana@gmail.com'},
    {id: '02', name: 'sabnur', email: 'sabnur@gmail.com'},
    {id: '03', name: 'sompa', email: 'sompa@gmail.com'},
]

app.get('/users', (req, res)=>{
    res.send(users);
})

app.post('/users', (req, res)=>{
    console.log('user post meathod');
    console.log(req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;

    // add data to the database
    users.push(newUser);

    res.send(newUser);
})

app.listen(port, ()=>{
    console.log(`User Server in Runnin on Port${port}`);
})