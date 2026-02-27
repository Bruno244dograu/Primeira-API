const express = require('express')

const app = express()

app.get('/', (req, res)  =>  {
    res.json({message:"oiaaa"})
})

app.listen(3000,  () => {
    console.log("O Servidor esta rodando na porta 3000")
})