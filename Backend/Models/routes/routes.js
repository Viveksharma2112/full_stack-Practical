const { Router } = require('express');

const Movie = require('../movies');


const router = Router();


router.post('/movies', async (req, res) => {
    try {
        const movie = new Movie(req.body);

        await movie.save();

        res.status(201).send(movie);
    }
    catch (error) {

        res.status(400).send
        ({


            error: 'Failed to create movie',
            details: error.message
        });
    }

});

router.get('/movies', async (req, res) => {
    try {
        const movies = await Movie.find();      
        res.send(movies);
    } catch (error) {
        res.status(500).send({
            error: 'Failed to retrieve movies',
            details: error.message
        });
    }
});