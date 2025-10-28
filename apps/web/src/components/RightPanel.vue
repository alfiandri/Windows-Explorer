<script setup lang="ts">
const props = defineProps<{ data: { folders: any[]; files: any[] } }>();
</script>


<template>
    <div>
        <h2 class="text-lg font-semibold mb-2">Contents</h2>
        <div class="grid grid-cols-2 gap-6">
            <div>
                <h3 class="font-medium mb-1">Folders</h3>
                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    <div v-for="f in props.data.folders" :key="f.id" class="p-3 border rounded">
                        📁 {{ f.name }}
                    </div>
                </div>
            </div>
            <div>
                <h3 class="font-medium mb-1">Files</h3>
                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    <div v-for="f in props.data.files" :key="f.id" class="p-3 border rounded">
                        📄 {{ f.name }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>