const movieSchema = new mongoose.Schema({
    title:{type:String , require: true},
    genre:{type:String , require: true},
    releaseDate:{type:Date , require: true},
    director:{type:String , require: true},
    rating:{type:Number , require: true},
    review:{type:String , require: true}
});
module.exports = mongoose.model('Movie',movieSchema);
