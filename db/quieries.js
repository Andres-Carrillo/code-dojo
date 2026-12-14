const {prisma} = require("./db")

async function slugFindQuestion(titleSlug) {
    const question = prisma.question.findUnique({
        where:{slug:titleSlug}
    })

    return question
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

async function findDue(count = 4){
    return prisma.question.findMany({
        where: {next_due: {lte: new Date() }},
        orderBy: {next_due: "asc"},
        take: count,
    })
}

async function createUnitTest(question){

}

async function createTests(question){

}

async function slugFindTests(slug) {
    
}


module.exports = { createQuestion,slugFindQuestion,findDue }