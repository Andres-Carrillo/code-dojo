const express = require("express")
const app = express();
const { ChatOllama } = require("@langchain/ollama")
const { z } = require("zod");
const {createQuestion, slugFindQuestion, findDue} = require("./db/quieries")

const TestCases = z.object({
    cases: z.array(z.object({
        input: z.string().describe('A JSON object mapping each parameter name to its value, e.g. {"s1":"aabcc","s2":"dbbca","s3":"aadbbcbcac"}'),
        expected: z.string().describe("JSON of the return value, e.g. true"),
        why:z.string(),
    })).length(5),
})


const model = new ChatOllama({model :"qwen2.5-coder:7b"}).withStructuredOutput(TestCases)
async function getTotalCount(tag_filters){
    const params = new URLSearchParams({...tag_filters,limit:1})

    const data = await (await fetch(`http://localhost:3002/problems?${params}`)).json()

    return data.totalQuestions
}

const PORT = 3000

const problem_set = async () => {
    const total = await getTotalCount({tags:"hash"})
    const skip = Math.floor(Math.random() * total) + 1
    return (await fetch(`http:/localhost:3002/problems?tags=hash&limit=4&skip=${skip}`)).json()
}


// console.log(await problem_set())

app.set("view engine","ejs")
app.use(express.static("public"))
app.use("/monaco", express.static("node_modules/monaco-editor/min"))

app.get("/",async (req,res) =>{
    DATA = await findDue();
    // const free = DATA.problemsetQuestionList.filter(p => !p.isPaidOnly)
    
    for (const problem of DATA){
        const slug = problem.slug
        const exists = await slugFindQuestion(slug)
        
        if (!exists){
            const details = await (await (fetch(`http://localhost:3002/select?titleSlug=${slug}`))).json()
            const merged = {...problem,...details}

            await createQuestion(merged)
            console.log(`problem statement??? ${merged.question}`)
        }

    }

    res.render("dashboard", { problem_set: DATA })
})

app.get("/problem/:slug",async (req,res) =>{
    const slug = req.params.slug;
    const exists = await slugFindQuestion(slug)
    
    if(exists){
       res.render("problem",{question:exists}) 
    }
    console.log(`re-route to problem/${slug}`)
    // res.render("problem",{slug})
})

app.listen(PORT, async (error) =>{
    if(error){ throw error}

    console.log("Welcome to the Dojo")
    // const response = await (await fetch("http:/localhost:3002/problems?tags=hash&limit=4")).json()

    // console.log(response)

    // console.log(`response from leet code wrapper:{$response}`)

})