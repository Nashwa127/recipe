const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const filePath = path.join(__dirname, "../data/recipe.json");

//Read JSON
function readJSON(filePath){
    try{
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    }catch(err){
        console.error(`Error reading JSON file. ${err}`);
        return [];
    }
}

//Write JSON
function writeJSON(filePath, data){
    try{
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    }catch(err){
        console.error(`Error writing to JSON file. ${err}`);
        return false;
    }
}

app.get("/api/getRecipe", (req, res) => {
    const data = readJSON(filePath);
    res.json(data);
});

app.post("/post/recipe", (req, res) => {
    const {title , instructions , ingredients , cookTime} = req.body;
    if(!title || !instructions ||!ingredients || !cookTime) res.status(400).json({error: "title , instructions , ingredients and cook time fields are mandatory!"}); //Validation
    const data = readJSON(filePath);
    const recipe = {
        id: Date.now(),
        title,
        ingredients,
        instructions,
        cookTime
    }
    data.push(recipe);
    writeJSON(filePath, data);
    res.status(201).json({success: "Data added", ...data});
})

module.exports = app;