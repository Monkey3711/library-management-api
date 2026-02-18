const express = require("express");
const Book = require("../model/books");


exports.createBook = async(req,res)=>{
    const book = await Book.create(req.body);
    res.status(201).json(book); 
}

exports.getAllBooks = async(req,res)=>{
    const book = await Book.find();
    res.json(book);
}
exports.getBookById = async(req,res)=>{
    const book = await Book.findById(req.params.id);
    res.json(book);
}
exports.updateBook = async(req,res)=>{
    const book = await Book.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(book);
}
exports.deletBook = async(req,res)=>{
    await Book.findByIdAndDelete(req.params.id);
    res.json(
        {
            message:"book is successfully deleted"
        }
    )
}