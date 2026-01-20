const asyncHandler  = require('express-async-handler');
const {Author,validateAuthor,validateAuthorForPut} = require('../modle/Author');


/**
 * @description Get all authors
 * @router /api/authors
 * @method GET
 * @access public
 */

module.exports.getAllAuthors = asyncHandler (async (req, res) => {

    
    const {pagenumber } = req.query;
    const authorsperpage = 2;
    const authors = await Author.find()
                                .skip((pagenumber - 1)*authorsperpage)
                                .limit(authorsperpage)
    res.status(200).json(authors);
})



/**
 * @description Get author by id
 * @router /api/authors/:id
 * @method GET
 * @access public
 */

module.exports.getAuthorById = asyncHandler(async (req, res) => {
    const author = await Author.findById(req.params.id);
    if(!author) return res.status(404).json({messaged:"not found"});
    res.status(200).json(author);    
})


/**
 * @description create new author
 * @router /api/authors
 * @method POST
 * @access private (only admin)
 */
module.exports.createAuthor = asyncHandler(async(req, res) => {
    const {error} = validateAuthor(req.body);
    if(error) return res.status(400).json({message:error.details[0].message});

        const author = new Author({
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        nationality:req.body.nationality
    });
    const result = await author.save();
    res.status(201).json(result);
})

/**
 * @description update author
 * @router /api/authors/:id
 * @method POT   
 * @access private (only admin)
 */

module.exports.updateAuthor =asyncHandler(async(req, res) => {

        const {error} = validateAuthor(req.body);
        if(error) return res.status(400).json({message:error.details[0].message});

        const author = await Author.findByIdAndUpdate(req.params.id, 
        {
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            nationality:req.body.nationality
        },{new:true});
        if(!author) return res.status(404).json({messaged:"not found"});
        res.status(200).json(author);
})

/**
 * @description delete author
 * @router /api/authors/:id
 * @method DELETE   
 * @access private (only admin)
 */

module.exports.deleteAuthor = asyncHandler(async(req, res) => {
        const author = await Author.findByIdAndDelete(req.params.id);
        if(!author) return res.status(404).json({messaged:"not found"});
        res.status(200).json(author);
})