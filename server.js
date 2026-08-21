import express from "express"
import mysql2 from "mysql2"
import cors from "cors"

const app = express()
app.use(express.json())
app.use(cors())

app.get("/all-movies", (request, response) => {
    const selectCommand = "SELECT * FROM filmes_nathallylucas"

    sql.query(selectCommand, (error, data) => {
        if (error) {
            console.log(error)
            return
        }

        response.json(data)
    })
})

app.post("/create-movie", (request, response) => {
    const { title, age, gender, ageLimit, duration } = request.body
 
    const insertCommand = "INSERT INTO filmes_nathallylucas (title, age, gender, ageLimit, duration) VALUES (?, ?, ?, ?, ?)"
 
    sql.query(insertCommand, [title, age, gender, ageLimit, duration], (error) => {
        if (error) {
            console.log(error)
            return
        }
 
        response.status(201).json({
            message: "Filme criado com sucesso!"
        })
    })
})

app.delete("/delete-movie/:id", (request, response) => {
    const { id } = request.params
 
    const deleteCommand = "DELETE FROM filmes_nathallylucas WHERE id=?"
 
    sql.query(deleteCommand, [id], (error) => {
        if (error) {
            console.log(error)
            return
        }
 
        response.json({
            message: "Filme apagado com sucesso!"
        })
    })
})

app.put("/edit-movie/:id", (request, response) => {
    const { id } = request.params
    const { title, age, gender, ageLimit, duration } = request.body

    const updateCommand = "UPDATE filmes_nathallylucas SET title = ?, age = ?, gender = ?, ageLimit = ?, duration = ? WHERE id = ?"

    sql.query(updateCommand, [title, age, gender, ageLimit, duration, id], (error) => {
        if (error) {
            console.log(error)
            return
        }

        response.json({
            message: "Filme alterado com sucesso!"
        })
    })
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000!")
})

const sql = mysql2.createPool({
    host: "benserverplex.ddns.net",
    user: "alunos",
    password: "senhaAlunos",
    database: "alunos_filmes03TA"
})