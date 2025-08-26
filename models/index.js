const { Sequelize } = require("sequelize");
const { bookModel } = require("./book.model");
const { userModel } = require("./user.model");

const db = new Sequelize({
    dialect: "mysql",
    host: "127.0.0.1",
    password: "3306",
    username: "root",
    // password: "",
    database: "libraryApi"
})

const Book = bookModel(db);
const User = userModel(db);

module.exports = { db, Book, User};