export async function fetchTree() {
    const res = await fetch("http://localhost:3001/api/v1/folders/tree");
    return res.json();
}


export async function fetchChildren(id: string, includeFiles = true) {
    const url = new URL(`http://localhost:3001/api/v1/folders/${id}/children`);
    if (includeFiles) url.searchParams.set("includeFiles", "1");
    const res = await fetch(url);
    return res.json();
}


export async function search(q: string) {
    const url = new URL("http://localhost:3001/api/v1/search/");
    url.searchParams.set("q", q);
    const res = await fetch(url);
    return res.json();
}