import express, { Express, Request, Response } from 'express';
import bookRouter from './routers/book-router'

const app: Express = express();
app.use(express.json());
const port = 8000;

app.get('/', (_: Request, res: Response) => {
    res.send('<h1>Welcome to API Server</h1>');
});

app.use("/api/book", bookRouter)

app.listen(port, () => {
    console.log(`[server]: Server is running on http://localhost:${port}`);
});