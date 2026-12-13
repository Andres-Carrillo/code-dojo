const {prisma} = require("./db")

async function slugFindQuestion(titleSlug) {
    const question = prisma.question.findUnique({
        where:{slug:titleSlug}
    })

    return question
}

async function slugFindTests(slug) {
    
}

async function createQuestion(problem){
    // const slug = question.titleSlug

    // const exists = await prisma.question.findUnique({
    //     where:{slug:slug}
    // });

    // if (!exists){
    await prisma.question.create({
        data:{
            slug:       problem.titleSlug,
            title:      problem.title,
            level:      problem.difficulty,
            statement:  problem.question,
            tags: problem.topicTags.map(t => t.name),
            next_due: new Date(),
            meta_data: {}
        }
    })
    // }

}

async function createUnitTest(question){

}

async function createTests(question){

}

module.exports = { createQuestion,slugFindQuestion }