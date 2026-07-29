<template>
  <div class="home-view">
    <TaskList />
  </div>
</template>

<script setup>
import TaskList from '../components/task/TaskList.vue'
</script>

<style scoped>
.home-view {
  min-height: 100%;
  background: #f5f7fa;
}
</style>