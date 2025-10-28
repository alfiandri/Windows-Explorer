type FolderDTO = {
    id: string;
    parentId?: string | null;
    name: string;
    [key: string]: any;
};

type FolderTreeNode = FolderDTO & {
    children: FolderTreeNode[];
};

export function buildTree(rows: FolderDTO[]): FolderTreeNode[] {
    const byId = new Map<string, FolderTreeNode>();
    const roots: FolderTreeNode[] = [];

    rows.forEach(r => byId.set(r.id, { ...r, children: [] }));


    for (const node of Array.from(byId.values())) {
        if (node.parentId) {
            const parent = byId.get(node.parentId);
            if (parent) parent.children.push(node);
        } else {
            roots.push(node);
        }
    }


    const sortRec = (nodes: FolderTreeNode[]) => {
        nodes.sort((a, b) => a.name.localeCompare(b.name));
        nodes.forEach(n => sortRec(n.children));
    };
    sortRec(roots);
    return roots;
}