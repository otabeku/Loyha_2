<template>
  <div>
    <div class="main">
      <div class="container">
        <h1>Pricing</h1>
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
        <div>
          <img src="../assets/div.svg" alt="" />
          <h1>Send & receive</h1>
        </div>
        <div>
          <img src="../assets/div (1).svg" alt="" />
          <h1>Trading Charts</h1>
        </div>
        <div>
          <img src="../assets/div (2).svg" alt="" />
          <h1>Wallet</h1>
        </div>
        <div>
          <img src="../assets/div (3).svg" alt="" />
          <h1>Real Time Trading</h1>
        </div>
      </div>
    </div>
    <!-- main3 -->
    <div class="main3">
      <div class="container">
        <div class="card">
          <button class="but">Basic</button>
          <br />
          <h1>$ 100 USD</h1>
          <br />
          <p>
            Lorem ipsum dolor sit amet, ametor consectetur adipiscing elit. Et
            nibh.
          </p>
          <br />
          <div class="ferfero">
            <h2>Features</h2>
            <section>
              <h5></h5>
              <p>Everything included in Basic</p>
            </section>
            <section>
              <h5></h5>
              <p>Trading up to $1MM per month</p>
            </section>
            <section>
              <h5></h5>
              <p>Windows & macOS App</p>
            </section>
            <section>
              <h5></h5>
              <p>Premium Support</p>
            </section>
          </div>
          <div class="butt">
            <button>contact us</button>
          </div>
        </div>
        <div class="card">
          <button class="but">Pro</button>
          <br />
          <h1>$ 100 USD</h1>
          <br />
          <p>
            Lorem ipsum dolor sit amet, ametor consectetur adipiscing elit. Et
            nibh.
          </p>
          <br />
          <div class="ferfero">
            <h2>Features</h2>
            <section>
              <h5></h5>
              <p>Everything included in Basic</p>
            </section>
            <section>
              <h5></h5>
              <p>Trading up to $1MM per month</p>
            </section>
            <section>
              <h5></h5>
              <p>Windows & macOS App</p>
            </section>
            <section>
              <h5></h5>
              <p>Premium Support</p>
            </section>
          </div>
          <div class="butt">
            <button>contact us</button>
          </div>
        </div>
        <div class="card">
          <button class="but">Expert</button>
          <br />
          <h1>$ 100 USD</h1>
          <br />
          <p>
            Lorem ipsum dolor sit amet, ametor consectetur adipiscing elit. Et
            nibh.
          </p>
          <br />
          <div class="ferfero">
            <h2>Features</h2>
            <section>
              <h5></h5>
              <p>Everything included in Basic</p>
            </section>
            <section>
              <h5></h5>
              <p>Trading up to $1MM per month</p>
            </section>
            <section>
              <h5></h5>
              <p>Windows & macOS App</p>
            </section>
            <section>
              <h5></h5>
              <p>Premium Support</p>
            </section>
          </div>
          <div class="butt">
            <button>contact us</button>
          </div>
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
.main2 {
  width: 100%;
}
.main2 .container {
  width: 1200px;
  margin: 0 auto;
  padding: 30px 0px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.main2 .container div {
  display: flex;
  align-items: center;
  gap: 20px;
}
/* main3 */
.main3 {
  width: 100%;
}
.main3 .container {
  width: 1200px;
  margin: 0 auto;
  padding: 50px 0px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.main3 .container .card {
  width: 320px;
  padding: 15px;
  background-color: #010d50;
  border-radius: 20px;
}
.main3 .container .card .but {
  background-color: #0328ee;
  border: none;
  border-radius: 20px;
  padding: 5px 20px;
  color: #fff;
  font-size: 20px;
}
.main3 .container .card h1 {
  font-size: 60px;
  font-weight: bold;
}
.main3 .container .card p {
  font-size: 20px;
}
.main3 .container .card .ferfero {
  line-height: 30px;
}
.main3 .container .card section {
  display: flex;
  align-items: center;
  gap: 10px;
}
.main3 .container .card h5 {
  width: 7px;
  height: 7px;
  background-color: #0328ee;
  border-radius: 100%;
}
.main3 .container .card .butt {
  display: flex;
  justify-content: center;
  padding-top: 20px;
}
.main3 .container .card .butt button {
  width: 90%;
  background-color: #0328ee;
  border: none;
  border-radius: 20px;
  padding: 10px 30px;
  color: #fff;
  font-size: 25px;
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
  .main2 {
    width: 100%;
  }
  .main2 .container {
    width: 96%;
    margin: 0 auto;
  }
  .main3 {
    width: 100%;
  }
  .main3 .container {
    width: 96%;
    margin: 0 auto;
  }
}
</style>
