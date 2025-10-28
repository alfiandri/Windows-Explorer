<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { fetchTree, fetchChildren, search } from './api';

const rightData = ref<{ folders: any[]; files: any[] }>({ folders: [], files: [] });
const q = ref("");
const searching = ref(false);
const results = ref<{ folders: any[]; files: any[] } | null>(null);
const selectedId = ref<string | null>(null);
const tree = ref<any[]>([]);


onMounted(async () => {
    tree.value = await fetchTree();
});


async function onSelect(id: string) {
    selectedId.value = id;
    rightData.value = await fetchChildren(id, true);
}


async function onSearch() {
    searching.value = true;
    results.value = await search(q.value);
    searching.value = false;
}
</script>


<template>
    <div class="h-screen flex flex-col">
        <header class="p-3 border-b flex items-center gap-2">
            <h1 class="text-xl font-semibold">Windows Explorer</h1>
            <div class="ml-auto flex items-center gap-2">
                <input v-model="q" placeholder="Search folders/files" class="border rounded px-2 py-1 w-72" />
                <button class="px-3 py-1 border rounded" @click="onSearch">Search</button>
            </div>
        </header>


        <main class="flex flex-1 min-h-0">
            <aside class="w-1/3 border-r overflow-auto p-2">
                <FolderTree :nodes="tree" @select="onSelect" />
            </aside>
            <section class="flex-1 overflow-auto p-4">
                <RightPanel v-if="selectedId && !results" :data="rightData" />


                <div v-else-if="results">
                    <h2 class="font-medium mb-2">Search Results</h2>
                    <div class="text-sm mb-2" v-if="searching">Searching…</div>
                    <div class="grid grid-cols-2 gap-6">
                        <div>
                            <h3 class="font-semibold mb-1">Folders</h3>
                            <ul class="list-disc list-inside">
                                <li v-for="f in results.folders" :key="f.id">
                                    <button class="underline" @click="onSelect(f.id); results = null">
                                        {{ f.name }}
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="font-semibold mb-1">Files</h3>
                            <ul class="list-disc list-inside">
                                <li v-for="f in results.files" :key="f.id">{{ f.name }}</li>
                            </ul>
                        </div>
                    </div>
                </div>


                <div v-else class="text-gray-500">Select a folder to view its contents.</div>
            </section>
        </main>
    </div>
</template>