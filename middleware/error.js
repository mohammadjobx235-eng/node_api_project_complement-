const { error } = require("console");

const NotFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    next(error);
}
const Errorhandler=(err,req,res,next)=>{
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({ message: err.message});
}
module.exports = {
    NotFound,
    Errorhandler
};