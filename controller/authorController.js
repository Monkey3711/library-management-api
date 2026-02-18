const express = require("express");
const Author = require("../model/author");

exports.createAuthor = async(req,res)=>{
    const author = await Author.create(req.body);
    res.status(201).json(author);
}

exports.getAllAuthor = async(req,res)=>{
    const author = await Author.find();
    res.json(author);
}

exports.getAuthorById = async(req,res) =>{
    const author = await Author.findById(req.params.id);
    res.json(author);
}

exports.updateAuthor = async(req,res) =>{
    const author = await Author.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json(author);
}

exports.deleteAuthor = async(req,res) =>{
    await Author.findByIdAndDelete(req.params.id);
    res.json({
        message:"successfully deleted"
    })
}
