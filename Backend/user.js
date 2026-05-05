

//title title, genre, releaseDate, director, rating, review

const movieSchema = new mongoose.Schema({
    title:{type:String , require: true},
    genre:{type:String , require: true},
    releaseDate:{type:Date , require: true},
    director:{type:String , require: true},
    rating:{type:Number , require: true},
    review:{type:String , require: true}
});

const Movie = mongoose.model('Movie',movieSchema);

