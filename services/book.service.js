const { Book, User } = require("../models")

const createNewBook = (body) => { //create brook
    return Book.create({ ...body });
}

const findManyBooks = (searchParam) => { //find books
    return Book.findAll({ where: { ...searchParam }});
}

const findBookById = async (id) => { //findbookbyID
    const book = await Book.findByPk(id, { include: [User] });
    if (!book) throw new Error("Book with specified id does not exist");
    return book;
}

const findOneBook = (searchParam) => { //find book to borrow
    return Book.findOne({ where: { searchParam }});
}

const findBookByIdAndUpdate = async(id, body) => { //update book
    const book = await findBookById(id);
    for (const key of Object.keys(body)) {
        book[key] = body[key] ?? book[key];
    }
    await book.save();
    return book;
}

const findBookByIdAndDelete = async(id) => { //delete book
    const book = await findBookById(id);
    await book.destroy();
    return book;
}

module.exports = {
    createNewBook,
    findBookById,
    findManyBooks,
    findOneBook,
    findBookByIdAndDelete,
    findBookByIdAndUpdate
}