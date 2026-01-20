const mongoose = require('mongoose');
const joi = require('joi');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref:'Author'
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    cover:{
        type: String,
        trim: true,
        enum : ['hard cover','soft cover']
    }
}, {timestamps:true});

const Book = mongoose.model('Book', bookSchema);
function validateBook(book){
    const schema = joi.object({
        title :joi.string().min(3).max(50).trim().required(),
        author :joi.string().required(),
        description:joi.string().min(3).max(50).trim().required(),
        price:joi.number().min(0).required(),
        cover:joi.string().valid('hard cover','soft cover').required()
    })
return schema.validate(book);
}
function validateBookForPut(book){
    const schema = joi.object({
        title :joi.string().min(3).max(50).trim(),
        author :joi.string(),
        description:joi.string().min(3).max(50).trim(),
        price:joi.number().min(0),
        cover:joi.string().valid('hard cover','soft cover')
    })
return schema.validate(book);
}
module.exports = {
    Book,
    validateBook,
    validateBookForPut
}