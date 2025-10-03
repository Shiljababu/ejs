import express from "express"
const app = express()

app.set("view engine","ejs")

app.get('/',(req , res)=>{
    res.render("home",
        {title:"Home Page",
            message:"Welcome to EJS"
        }
    )
})

app.get('/about',(req , res)=>{
    const user = {
        name : "Anu",
        age : 24,
        hobbies:["Coding","reading","traveling"]
    }

    res.render("about", {
        title:"About Page",
        user
    })
})


const PORT = process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log(`Server is running in http://localhost:${PORT}`);
    
})

