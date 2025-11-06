const express = require("express");
const app = express();
const port = 8000;
const path = require("path");
const {v4 : uuidv4} = require('uuid');
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended : true}));
app.use(methodOverride("_method"));

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));


let posts = [
    {
        id : uuidv4(),
        username : "yuvraj",
        content : "asdveeggs bla bla"
    },
    {
        id : uuidv4(),
        username : "dattat",
        content : "oga booga vla"
    },
    {  
        id : uuidv4(),
        username : "himan",
        content : "oga booga bla blyaat"
    }
]

app.get("/posts/new", (req,res) => {
    res.render("new.ejs");
});

app.get("/posts/:id",(req,res) => {
    let {id} = req.params;
    console.log(id);
    let post = posts.find((p) => id === p.id);
    console.log(post);
    res.render("show.ejs", {post});
    // res.send("request working");
});


app.post("/posts", (req,res)=>{
    // console.log(req.body);
    let { username , content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    // res.send("request is working");
    res.redirect("/posts");
});

app.get("/posts", (req,res) => {
    // res.send("server working well");
    res.render("index.ejs", {posts});
});

app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    // res.send("patch request working");
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", {post});
});

app.delete("/posts/:id", (req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p)=> id !== p.id);
    // res.send("delete successfull");
    res.redirect("/posts");
})

app.listen(port,()=>{
    console.log("listening on port : 8000");
});


