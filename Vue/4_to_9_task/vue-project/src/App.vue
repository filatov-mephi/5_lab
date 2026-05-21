<script setup>
import Clicker from './components/Clicker.vue';

function onUserClicked(number) {
    alert('Clicker ' + number + ' clicked!');
}
</script>

<template>
    <h1>100 independence clickers</h1>
    
    <Clicker 
        v-for="n in 100" 
        :key="n" 
        :amount="1"
        @button-clicked="onUserClicked(n)"
    >
        <button>Clicker  number {{ n }}</button>
    </Clicker>
</template>