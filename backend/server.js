import 'dotenv/config';
import express from "express";
import cors from "cors";
import getTaskRoutes from "./src/routes/taskRoutes.js";

const corsOptions = {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    optionSuccessStatus: 200
}

const app = express();
app.use(express.json());
app.use(cors(corsOptions));

getTaskRoutes(app);

app.listen(3000, () => {
    console.log("Servidor escutando na porta 3000...");
});