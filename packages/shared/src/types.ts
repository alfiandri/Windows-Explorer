export type FolderDTO = {
    id: string;
    name: string;
    parentId: string | null;
};


export type FileDTO = {
    id: string;
    name: string;
    folderId: string;
    size?: number | null;
};


export type FolderTreeNode = FolderDTO & {
    children: FolderTreeNode[];
};