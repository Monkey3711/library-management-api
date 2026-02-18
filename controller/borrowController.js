const Borrow = require("../model/borrow");
const Books = require("../model/books");


exports.BorrowBooks = async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);

    if (!book)
      return res.status(404).json({ message: "Book not found" });

    if (book.status === "Borrow")
      return res.status(400).json({ message: "Book is already borrowed" });

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const record = await Borrow.create({
      user_id: req.user._id,
      book_id: book._id,
      borrowed_at: new Date(),
      due_at: dueDate
    });

    book.status = "Borrow";
    await book.save();

    res.status(201).json(record);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.returnBooks = async (req, res) => {
  try {
    const record = await Borrow.findById(req.params.id);

    if (!record)
      return res.status(404).json({ message: "Record not found" });

    record.returned_at = new Date();
    await record.save();

    const book = await Books.findById(record.book_id);
    book.status = "Available";
    await book.save();

    res.json({ message: "Book returned successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllBorrow = async(req,res)=>{
    const borrow_books = await Borrow.find();

    res.status(200).json(borrow_books);
}
