<script setup lang="ts">
import { ref } from "vue";


const props = defineProps<{ node: any }>();
const emit = defineEmits<{ (e: "select", id: string): void }>();


const open = ref(true);
function toggle() { open.value = !open.value; }
</script>


<template>
    <li>
        <div class="flex items-center gap-2">
            <button class="w-6" @click="toggle" aria-label="toggle">
                <span v-if="props.node.children?.length">{{ open ? '▾' : '▸' }}</span>
                <span v-else>•</span>
            </button>
            <button class="hover:underline" @click="emit('select', props.node.id)">{{ props.node.name }}</button>
        </div>
        <ul v-if="open && props.node.children?.length" class="ml-6 mt-1 space-y-1">
            <FolderNode v-for="c in props.node.children" :key="c.id" :node="c" @select="emit('select', $event)" />
        </ul>
    </li>
</template>