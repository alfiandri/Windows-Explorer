import { FolderRepository } from "../repositories/folder.repository";
import { FileRepository } from "../repositories/file.repository";
import { buildTree } from "../utils/buildTree";

export class FolderService {
    constructor(
        private folders = new FolderRepository(),
        private files = new FileRepository()
    ) { }


    async tree() {
        const rows = await this.folders.getAllFolders();
        return buildTree(rows as any);
    }


    async children(folderId: string, includeFiles = false) {
        const subFolders = await this.folders.getChildren(folderId);
        if (!includeFiles) return { folders: subFolders, files: [] };
        const files = await this.files.getFilesInFolder(folderId, 500, 0);
        return { folders: subFolders, files };
    }
}