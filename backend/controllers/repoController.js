const mongoose = require('mongoose');
const Repository = require('../models/repoModel');
const User = require('../models/userModel');
const Issue = require('../models/issueModel'); 
const { required } = require('yargs');

async function createRepository  (req,res){
    const{ owner, name, issues, content,description, visibility }= req.body;

    try {
      if(!name){
        return res.status(400).json({error: "Reposotiory name is required"});
      }    
      if(!mongoose.Types.ObjectId.isValid(owner)){
        return res.status(400).json({error:"Invalid user Id"});
      }
    
       const newRepository = new Repository({
            name, description,visibility,owner,content,issues,
       });

       const result = await newRepository.save();

       res.status(201).json({
        message:"Repository created!", 
        repositoryID: result._id,
       });
    } catch (error) {
         console.error("Error during repositiory creation : ",error.message);
         res.status(500).send("Server Error ");
    }
};

async function getAllRepositories(req,res){
    try {
        const repositiories = await Repository.find({})
        .populate("owner")
        .populate("issues");

        res.json(repositiories);
    } catch (error) {
         console.error("Error during fetching  repositiories : ",error.message);
         res.status(500).send("Server Error ");
    }
};

async function fetchRepositoryById  (req,res){
    const  { id }  = req.params;
    try {
        const repositiory = await Repository.find({_id: id }) 
        .populate("owner")
        .populate("issues");

        res.json(repositiory);
    } catch (error) {
         console.error("Error during fetching  repositiories  by id: ",error.message);
         res.status(500).send("Server Error ");
    }
};

async function fetchRepositoryByName  (req,res){
    const { name } = req.params;
    try {
        const repositiory =  await Repository.find({ name }) 
        .populate("owner")
        .populate("issues")

        res.json(repositiory);
    } catch (error) {
         console.error("Error during fetching  repositiories  by name: ",error.message);
         res.status(500).send("Server Error ");
    }
};

async function fetchRepositoryForCurrentUser  (req,res){
   const userId = req.user;
   try {
     const repositiories = await Repository({owner: userId});

     if(!repositiories || repositiories.length==0){
        return res.status(404).json({error:"User repository  not found"});
     }

     res.json({message:"Repostories found",repositiories});
   } catch (error) {
     console.error("Error during fetching user repositiories: ",error.message);
         res.status(500).send("Server Error ");
   }
};

async function updateRepositoryById  (req,res){
    const {id} = req.params;
    const {content,description} = req.body;

    try {
        const repositiory = await Repository.findById(id);
        if(!repositiory){
             return res.status(404).json({error:" repository  not found"});
        }

        repositiory.content.push(content);
        repositiory.description = description;

        const updatedRepository = await repositiory.save();

        res.json({
            message:"Repository updated successufully",
            repositiory: updatedRepository,
        })
    } catch (error) {
         console.error("Error during updating repositiories: ",error.message);
         res.status(500).send("Server Error ");
    }
};

async function toggleVisibilityById  (req,res){
     const {id} = req.params;
    

    try {
        const repositiory = await Repository.findById(id);
        if(!repositiory){
             return res.status(404).json({error:" repository  not found"});
        }

        repositiory.visibility = !repositiory.visibility;

        const updatedRepository = await repositiory.save();

        res.json({
            message:"Repository visibilty toggled successufully",
            repositiory: updatedRepository,
        })
    } catch (error) {
         console.error("Error during toggling  visibilty  ",error.message);
         res.status(500).send("Server Error ");
    }
};

async function deleteRepositoryById  (req,res){
   const  { id } = req.params;
   try {
    const repositiory = await Repository.findByIdAndDelete(id);

     if(!repositiory){
             return res.status(404).json({error:" repository  not found"});
        };

        res.json({message:"Repository deleted successfully"});

   } catch (error) {
       console.error("Error during deleting the  repositiories: ",error.message);
         res.status(500).send("Server Error ");
   }
};

module.exports = {
    createRepository,
    getAllRepositories,
    fetchRepositoryById,
    fetchRepositoryByName,
    fetchRepositoryForCurrentUser,
    updateRepositoryById,
    toggleVisibilityById,
    deleteRepositoryById
};