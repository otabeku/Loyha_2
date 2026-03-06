<template >
  <div>
    <nav>
      <div class="container">
        <Navbar/>
        <RouterView />
      </div>
    </nav>
  </div>
</template>
<script>
import Navbar from './components/Navbar.vue';
export default {
  components:{
    Navbar
  },
}
</script>
<style scoped>
  
</style>