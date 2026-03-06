<template>
  <div>
    <div class="main">
      <div class="container">
        <h1>Tokens</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat
          <br />
          nulla suspendisse tortor aenean dis placerat. Scelerisque
        </p>
      </div>
    </div>
    <!-- main2 -->
     <div class="main2">
      <div class="container">
        <div class="blok1">
          <h1>Name</h1>
          <li><img src="" alt="ras">Bitcoin <button>BTC</button></li>
          <ul>
            <li><img src="" alt="ras">Bitcoin <button>BTC</button></li>
            <li><img src="" alt="ras">Bitcoin <button>BTC</button></li>
            <li><img src="" alt="ras">Bitcoin <button>BTC</button></li>
          </ul>
        </div>
        <div class="blok2">
          <h1>Description</h1>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </li>
          <ul>
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </li>
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </li>
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </li>
          </ul>
        </div>
        <div class="blok3">
          <h1>Market Cap</h1>
          <li>$252,844,036,453 USD</li>
          <ul>
            <li>$252,844,036,453 USD</li>
            <li>$252,844,036,453 USD</li>
            <li>$252,844,036,453 USD</li>
          </ul>
        </div>
        <div class="blok4">
          <h1>Volume</h1>
          <li>$30,504,879,301 USD</li>
          <ul>
            <li>$30,504,879,301 USD</li>
            <li>$30,504,879,301 USD</li>
            <li>$30,504,879,301 USD</li>
          </ul>
        </div>
        <div class="blok5">
          <h1>Website</h1>
          <li><a href="#">Visit Website</a></li>
          <ul>
            <li><a href="#">Visit Website</a></li>
            <li><a href="#">Visit Website</a></li>
            <li><a href="#">Visit Website</a></li>
          </ul>
        </div>
      </div>
     </div>
    <!-- futer -->
    <Foter />
  </div>
</template>
<script>
import Foter from "@/components/Foter.vue";
export default {
  components: {
    Foter,
  },
};
</script>
<style scoped>
.main {
  width: 100%;
}
.main .container {
  width: 1200px;
  margin: 0 auto;
  padding: 100px 0px;
  text-align: center;
}
.main .container h1 {
  font-size: 50px;
}
.main .container p {
  font-size: 20px;
}

/* main2 */
.main2{
  width: 100%;
}
.main2 .container{
  width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}
.main2 .container li{
  list-style: none;
}
.main2 .container h1{
  padding: 10px 0px;
  border-bottom: 1px solid #555;
}

/* media */
@media screen and (max-width: 1250px) {
  .main {
    width: 100%;
  }
  .main .container {
    width: 96%;
    margin: 0 auto;
  }
}
</style>
