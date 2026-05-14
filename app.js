import express from 'express'
import * as db from './data/db.js'

const PORT = 3080

const app = express()

app.use(express.json())

app.get('/posts',(req,res)=>{
    const posts = db.getAllPosts();
    return res.status(200).json(posts)
})

app.get('/posts/:id',(req,res)=>{
    const post = db.getPostById(+req.params.id)
    if(!post)
    {
        return res.status(400).json({error: "Poszt nem található"})
    }
    return res.status(200).json(post)
})
app.post('/posts',(req,res)=>{
    const {title,content} = req.body
    if(!title||!content)
    {
        return res.status(400).json({error: "Poszt adat hiány"})
    }
    const saved = db.savePost(title,content)
    return res.status(201).json(saved.lastInsertRowid)
})
app.delete('/posts/:id',(req,res)=>{
    const post = db.getPostById(+req.params.id)
    if(!post)
    {
        return res.status(404).json({error: "Poszt nem található"})
    }
    db.deletePost(+req.params.id)
    return res.status(204).json({message:"No content"})
})

app.listen(PORT, ()=> {console.log(`Server runs on ${PORT}`)})