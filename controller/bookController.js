const asyncHandler  = require('express-async-handler');
const {Book,validateBook,validateBookForPut} = require('../modle/Book');

/**
 * @description Get all books
 * @router /api/books
 * @method GET   
 * @access public
 */


const getAllBooks =  asyncHandler (async (req, res) => {
    const {minprice, maxprice} = req.query;
    let books; 
    if(minprice && maxprice){
     books = await Book.find({price: {$gte:minprice,$lte:maxprice}})
    .populate('author',['firstname','lastname','-_id']).select(['title','price','-_id']);
    }
    else {
      books = await Book.find()
     .populate('author',['firstname','lastname','-_id']).select(['title','price','-_id']);
    }
    res.status(200).json(books);
})

/**
 * @description Get book by id
 * @router /api/books/:id
 * @method GET   
 * @access public
 */

const getBookById = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id).populate('author');
    if(!book) return res.status(404).json({messaged:"not found"});
    res.status(200).json(book);    
})

/**
 * @description create new book
 * @router /api/books
 * @method POST   
 * @access private (only admin)
 */

const createBook = asyncHandler(async(req, res) => {
    const {error} = validateBook(req.body);
    if(error) return res.status(400).json({message:error.details[0].message});
        const book = new Book({
        title: req.body.title,
        author:req.body.author,
        description:req.body.description,
        price:req.body.price,
        cover:req.body.cover,
    });
    const result = await book.save();
    res.status(201).json(result);
})

/**
 * @description update book
 * @router /api/books/:id
 * @method POT   
 * @access private (only admin)
 */
const updateBook = asyncHandler(async(req, res) => {

        const {error} = validateBookForPut(req.body);
        if(error) return res.status(400).json({message:error.details[0].message});
        const book = await Book.findByIdAndUpdate(req.params.id, 
        {
            title: req.body.title,
            author:req.body.author,
            description:req.body.description,
            price:req.body.price,
            cover:req.body.cover,
            },{new:true}
        );
        if(!book) return res.status(404).json({messaged:"not found"});
        res.status(200).json(book);
})


/**
 * @description delete book
 * @router /api/books/:id
 * @method DELETE   
 * @access private (only admin)
 */

const deleteBook =asyncHandler(async(req, res) => {
        const book = await Book.findByIdAndDelete(req.params.id);
        if(!book) return res.status(404).json({messaged:"not found"});
        res.status(200).json(book);     
})
module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
}
    // $ne (not equal)
    // $lt (less than)
    // $lte (less than and equal)
    // $gt (greater than)
    // $gte (greater than and equal)
    // $in (in)
    // $nin (not in) compariasin query operator
    //  $eq (equal)