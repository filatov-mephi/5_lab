<script setup>
import { ref } from 'vue';

const props = defineProps(['amount']);
const emit = defineEmits(['button-clicked']);

const count = ref(0);

function increment() {
    count.value += props.amount; 
    emit('button-clicked'); 
}
</script>

<template>
    <div style="border: 1px solid #ccc; padding: 10px; margin: 5px; display: inline-block;">
        
        <span @click="increment">
            <slot></slot>
        </span>
        
        <p>Счет: {{ count }}</p>
    </div>
</template>