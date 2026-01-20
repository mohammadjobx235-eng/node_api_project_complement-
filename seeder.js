const {Book} = require('./modle/Book')
const {Author} = require('./modle/Author')
const {books , authors} = require('./data')
const connectToDB = require('./config/db')
require('dotenv').config()



console.log(authors)
// connect to db
connectToDB()

//import books(sending database)

const importBooks = async () => {
    try{
        await Book.insertMany(books)
        console.log("Data imported")
    }catch(err){
        console.error(err)
        process.exit(1)
    }
}

//delete all data
const deleteAllBooks = async () => {
    try{
        await Book.deleteMany()
        console.log("Data deleted")
    }catch(err){
        console.error(err)
        process.exit(1)
    }
}

// import authors (sending database)
const importAuthors = async () => {
    try{
        await Author.insertMany(authors)
        console.log("Data imported")
    }catch(err){
        console.error(err)
        process.exit(1)
    }
}



if(process.argv[2] === '-import'){
    importBooks()
}else if (process.argv[2] === '-remove') {
    deleteAllBooks()
}
else if (process.argv[2] === '-import-authors') {
    importAuthors()
}