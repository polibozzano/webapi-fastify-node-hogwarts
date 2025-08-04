import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
    origin: "*",
});

interface WizardsParams {
    id: string
};

const houses = [
    {
        id: 1,
        name: "Gryffindor",
        founder: "Godric Gryffindor",
        animal: "Lion"
    },
    {
        id: 2,
        name: "Slytherin",
        founder: "Salazar Slytherin",
        animal: "Snake"
    },
    {
        id: 3,
        name: "Ravenclaw",
        founder: "Rowena Ravenclaw",
        animal: "Eagle"
    },
    {
        id: 4,
        name: "Hufflepuff",
        founder: "Helga Hufflepuff",
        animal: "Badger"
    }
]

const wizards = [
    {
        id:1,
        name: "Tom Riddle",
        house: "Slytherin" 
    }, 
    {
        id: 2,
        name: "Luna Lovegood",
        house: "Ravenclaw"
    },
    {
        id: 3,
        name: "Cedric Diggory",
        house: "Hufflepuff"
    },
    {
        id: 4,
        name: "Neville Longbottom",
        house: "Gryffindor"
    },
    {
        id: 5,
        name: "Bellatrix Lestrange",
        house: "Slytherin"
    },
    {
        id: 6,
        name: "Garrick Ollivander",
        house: "Ravenclaw"
    },
    {
        id: 7,
        name: "Minerva McGonagall",
        house: "Gryffindor"
    },
    {
        id: 8,
        name: "Cho Chang",
        house: "Ravenclaw"
    }
]

server.get("/houses", async(request, response) => {
    response.type("application/json").code(200);
    return {houses};
});

server.get("/wizards", async(request, response) => {
    response.type("application/json").code(200);
    return {wizards};
});

server.get<{Params: WizardsParams}>("/wizards/:id", async(request, response) => {
    const id = parseInt(request.params.id);
    const wizard = wizards.find((d) => d.id === id);

    if(!wizard){
        response.type("application/json").code(404);
        return { message: "Wizard Not Found"}
    } else {
        response.type("application/json").code(200);
        return { wizard };
    }
})

server.listen({port: 3333}, () => {
    console.log("Server init")
})