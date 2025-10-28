import { Elysia, t } from "elysia";
import { FolderService } from "../../services/folder.service";


const svc = new FolderService();


export const foldersRoute = new Elysia({ prefix: "/api/v1/folders" })
    .get("/tree", async () => svc.tree())
    .get(
        "/:id/children",
        async ({ params, query }) => {
            const includeFiles = query.includeFiles === "1" || query.includeFiles === "true";
            return svc.children(params.id, includeFiles);
        },
        {
            params: t.Object({ id: t.String() }),
            query: t.Object({ includeFiles: t.Optional(t.String()) })
        }
    );