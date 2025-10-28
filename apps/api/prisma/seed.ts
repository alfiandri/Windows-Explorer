import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


async function main() {
    // Root folders
    const rootA = await prisma.folder.create({ data: { name: "Home" } });
    const rootB = await prisma.folder.create({ data: { name: "Projects" } });


    const pics = await prisma.folder.create({ data: { name: "Pictures", parentId: rootA.id } });
    const docs = await prisma.folder.create({ data: { name: "Documents", parentId: rootA.id } });


    const proj1 = await prisma.folder.create({ data: { name: "Windows Explorer", parentId: rootB.id } });


    await prisma.file.createMany({
        data: [
            { name: "resume.pdf", folderId: docs.id, size: 120_000 },
            { name: "logo.png", folderId: pics.id, size: 45_000 },
            { name: "README.md", folderId: proj1.id, size: 2_048 }
        ]
    });


    // Build closure rows
    const folders = await prisma.folder.findMany();
    const map = new Map(folders.map(f => [f.id, f.parentId]));
        for (const f of folders) {
            // self link
            await prisma.folderClosure.create({ data: { ancestorId: f.id, descendantId: f.id, depth: 0 } });
            // ascend parents
            let p = map.get(f.id);
            let depth = 1;
            while (p) {
                await prisma.folderClosure.create({ data: { ancestorId: p, descendantId: f.id, depth } });
                p = map.get(p);
                depth++;
            }
        }
    }
    
    main().then(() => prisma.$disconnect(), () => prisma.$disconnect());