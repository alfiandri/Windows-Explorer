<script setup>
import FolderNode from "./FolderNode.vue";

const props = defineProps({
  nodes: {
    type: Array,
    default: () => []
  }
});
const emit = defineEmits(['select']);
</script>

<template>
    <ul class="space-y-1">
        <FolderNode v-for="n in props.nodes" :key="n.id" :node="n" @select="emit('select', $event)" />
    </ul>
</template>