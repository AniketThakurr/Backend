require('dotenv').config()
const express = require('express')
const app = express()
const PORT = 3000

app.get('/',(req,res) => {
    res.send('server is running!')
})

app.get('/twitter',(req,res) => {
    res.send('aniketdotcom')
})

app.get('/login',(req,res) => {
    res.send('<h1>Hello ji login kro ji<h1>')
})
app.listen(process.env.PORT,() => {
    console.log(`server is running on Port ${process.env.PORT}`)
})