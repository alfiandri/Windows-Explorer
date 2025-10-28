import { prisma } from "../prisma";


export class FileRepository {
    async getFilesInFolder(folderId: string, limit = 100, offset = 0) {
        return prisma.file.findMany({
            where: { folderId },
            orderBy: { name: "asc" },
            take: limit,
            skip: offset,
            select: { id: true, name: true, folderId: true, size: true }
        });
    }
}