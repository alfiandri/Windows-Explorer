import { Elysia, t } from "elysia";
import { SearchService } from "../../services/search.service";

const svc = new SearchService();

export const searchRoute = new Elysia({ prefix: "/api/v1/search" })
    .get("/", ({ query }) => svc.search(query.q ?? "", 50), {
        query: t.Object({ q: t.Optional(t.String()) })
    });