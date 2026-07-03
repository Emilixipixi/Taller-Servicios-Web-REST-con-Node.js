const express = require('express');
const app = express();
const PUERTO = 3001;

app.use(express.json());

app.use("/laptops", (req, res, next) => {
    console.log("Headers: ", req.headers);
    console.log("Body: ", req.body);
    console.log("Primero Ingresando a Middleware");
    next();
});

app.get("/laptops", (request, response) => {
    const laptops = [
        { id: 101, marca: "Dell", procesador: "Intel core i7", memoria: "32 GB", disco: "512 GB SSD" },
        { id: 102, marca: "HP", procesador: "AMD Ryzen 5", memoria: "8 GB", disco: "256 GB SSD" },
        { id: 103, marca: "Apple", procesador: "M2", memoria: "16 GB", disco: "512 GB SSD" },
        { id: 104, marca: "Asus", procesador: "Intel core i3", memoria: "8 GB", disco: "1 TB HDD" },
        { id: 105, marca: "Lenovo", procesador: "Intel core i5", memoria: "16 GB", disco: "1 TB SSD" }
    ];
    console.log("Segundo Ingresando a Metodo GET");
    response.json(laptops);
});

app.post("/laptops", (req, res) => {
    req.body.id = 100;
    res.send(req.body);
});

app.get("/laptops/:idParam", (req, res) => {
    const id = req.params.idParam;
    const laptopFija = {
        id: parseInt(id),
        marca: "Lenovo",
        procesador: "Intel core i5",
        memoria: "16 GB",
        disco: "1 TB"
    };
    res.send(laptopFija);
});

app.put("/laptops/:idParam", (req, res) => {
    const id = req.params.idParam;
    console.log("Id recuperado de url: ", id);
    res.send(req.body);
});

app.delete("/laptops/:id", (req, res) => {
    const id = req.params.id;
    console.log("Objeto eliminado con id: ", id);
    res.send("Laptop eliminada con id: " + id);
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto " + PUERTO);
});