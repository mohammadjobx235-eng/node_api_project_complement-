const mongoose = require('mongoose');
const joi = require('joi');

const authorSchema = new mongoose.Schema({

    firstname: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },
    lastname: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },
    nationality: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    }
} , {timestamps:true});
const Author = mongoose.model('Author', authorSchema);

function validateAuthor(author){
    const schema = joi.object({
        firstname :joi.string().min(3).max(50).trim().required(),
        lastname :joi.string().min(3).max(50).trim().required(),
        nationality:joi.string().min(3).max(50).trim()
    })
return schema.validate(author);
}

function validateAuthorForPut(author){
    const schema = joi.object({
        firstname :joi.string().min(3).max(50).trim(),
        lasttname :joi.string().min(3).max(50).trim(),
        nationality:joi.string().min(3).max(50).trim()
    })
return schema.validate(author);
}

module.exports = {
    Author,
    validateAuthor,
    validateAuthorForPut
}