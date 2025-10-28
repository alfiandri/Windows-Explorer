import { Elysia } from "elysia";
import { foldersRoute } from "./routes/v1/folders.route";
import { searchRoute } from "./routes/v1/search.route";

const port = process.env.PORT ? Number(process.env.PORT) : 3001;

const app = new Elysia()
    .use(foldersRoute)
    .use(searchRoute)
    .get("/health", () => ({ ok: true }))
    .listen(port);


console.log(`API running at http://localhost:${port}`);