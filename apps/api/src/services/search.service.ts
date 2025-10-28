import { prisma } from "../prisma";

export class SearchService {
    async search(q: string, limit = 50) {
        if (!q) return { folders: [], files: [] };
        const folders = await prisma.folder.findMany({
            where: { name: { contains: q, mode: "insensitive" } },
            select: { id: true, name: true, parentId: true },
            take: limit
        });
        const files = await prisma.file.findMany({
            where: { name: { contains: q, mode: "insensitive" } },
            select: { id: true, name: true, folderId: true, size: true },
            take: limit
        });
        return { folders, files };
    }
}