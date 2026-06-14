import express, { application } from "express";
import { service } from "./src/service/queueService";
import morgan from 'morgan';
const app = express();
const port = 8080;
app.use(express.json());

app.use(morgan("dev"))

app.get("/health", (req, res) => {
    res.send("Working");
});

app.post("/api/v1/produce",(req,res)=>{
    const msg=service.produce(req.body)
    return res.status(200).json(msg);
})
app.get("/api/v1/consume",(req,res)=>{
    return res.status(200).json(service.consume())
})
app.get("/api/v1/status",(req,res)=>{
    return res.status(200).json(service.status())
})
app.listen(port, () => {
    console.log(`Listening on port ${port}...`);
});