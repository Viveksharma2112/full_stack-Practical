const app = require('express')();

const cors = require('cors');

const bodyParser = require('body-parser');


app.use(cors());

app.use(bodyParser.json());
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/moviesdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}
).catch((error) => {
    console.error('Failed to connect to MongoDB', error);
}
);

app.use(require('./Models/routes/routes'));

app.get('/',(req,res)=>{
    res.send('Hello World');
}
);

app.get('/movies',(req,res)=>{
    res.send('Movies endpoint');
}
);

app.get('/movies/:id',(req,res)=>{
    res.send(`Movie with ID: ${req.params.id}`);
}
);

app.post('/movies',(req,res)=>{
    res.send('Create a new movie');
}
);
app.put('/movies/:id',(req,res)=>{
    res.send(`Updated movie Id : ${req.params.id}`);
}
);

app.delete('/movies/:id',(req,res)=>{
    res.send(`Delete movie with ID: ${req.params.id}`);
}
);

const port = process.env.PORT || 3000;

app.get('/',(req,res)=>{
    res.send('Hello World');
}
);



app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
}
);








