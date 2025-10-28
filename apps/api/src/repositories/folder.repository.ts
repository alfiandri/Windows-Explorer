import { prisma } from "../prisma";


export class FolderRepository {
    async getAllFolders() {
        const rows = await prisma.folder.findMany({
            select: { id: true, name: true, parentId: true }
        });
        return rows;
    }


    async getChildren(folderId: string) {
        const children = await prisma.folder.findMany({
            where: { parentId: folderId },
            select: { id: true, name: true, parentId: true },
            orderBy: { name: "asc" }
        });
        return children;
    }
}