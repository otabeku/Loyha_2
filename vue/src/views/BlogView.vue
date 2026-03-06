<template>
  <div>
    <div class="main">
      <div class="container">
        <div class="head">
          <h1>Blog</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat
            <br />
            nulla suspendisse tortor aenean dis placerat.
          </p>
        </div>
        <br />
        <br />
        <div class="boxs">
          <div class="one">
            <button>Featured</button>
            <h1>Cryptocurrency Explained With Pros and Cons for Investment</h1>
            <p>
              Lorem ipsum dolor sit ametero irseo, consectetur adipiscing elit.
              Scelerisque viverra donec diammeo.
            </p>
          </div>
          <div class="two">
            <img src="../assets/div (1).png" alt="" />
          </div>
        </div>
      </div>
    </div>
    <!-- main2 -->
    <div class="main2">
      <div class="container">
        <h1>
          <img src="../assets/div (21).svg" alt="" />Subscribe to our crypto
          <br />
          news weekly newsletter!
        </h1>
        <form action="">
          <input placeholder="Enter email address" type="email" />
          <button>SUbscribe</button>
        </form>
      </div>
    </div>
    <!-- main3 -->
    <div class="main3">
      <div class="container">
        <div class="head">
          <h1>Latest Posts</h1>
          <section>
            <button>All</button>
            <button>Apps</button>
            <button>Products</button>
            <button>Tutorial</button>
          </section>
        </div>
        <div class="box">
          <Blokcha />
          <Blokcha />
          <Blokcha />
          <Blokcha />
          <Blokcha />
          <Blokcha />
        </div>
      </div>
    </div>
    <!-- Foter -->
     <Foter/>
  </div>
</template>
<script>
import Foter from "@/components/Foter.vue";
import Blokcha from "@/components/Blokcha.vue";
export default {
  components: {
    Blokcha,
    Foter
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
  padding: 30px 0px;
}
.main .container .head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.main .container .head h1 {
  font-size: 40px;
}
.main .container .head p {
  font-size: 20px;
}
.main .container .boxs {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}
.main .container .boxs .one {
  width: 500px;
  padding: 67px 20px;
  background: #010d50;
  line-height: 40px;
  border-top-left-radius: 20px;
  border-bottom-left-radius: 20px;
}

.main .container .boxs .one h1 {
  font-size: 30px;
}
.main .container .boxs .one p {
  font-size: 20px;
}
.main .container .boxs .one button {
  padding: 10px 30px;
  border: none;
  border-radius: 20px;
  background-color: #0328ee;
  color: #fff;
}
.main .container .boxs .two img {
  border-top-right-radius: 20px;
  border-bottom-right-radius: 20px;
}
/* main2 */
.main2 {
  width: 100%;
  background-color: #0328ee;
  color: #fff;
}
.main2 .container {
  width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding: 50px 0px;
}
.main2 .container h1 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 40px;
}
.main2 .container form {
  position: relative;
}
.main2 .container form input {
  width: 400px;
  padding: 10px;
  border: none;
  border-radius: 20px;
}
.main2 .container form button {
  padding: 7px 10px;
  border: none;
  border-radius: 20px;
  color: #fff;
  background-color: #031fb4;
  position: absolute;
  top: 3px;
  right: 3px;
}
/* main3 */
.main3 {
  width: 100%;
}
.main3 .container {
  width: 1200px;
  margin: 0 auto;
  padding: 50px 0px;
}
.main3 .container .head {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding: 30px 0px;
}
.main3 .container .head h1 {
  font-size: 50px;
}
.main3 .container .head section {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.main3 .container .head button {
  padding: 5px 10px;
  font-size: 20px;
  border: none;
  color: #fff;
  background-color: #ffffff1a;
  border-radius: 30px;
  transition: all 0.6s ease-in;
}
.main3 .container .head button:hover {
  background: #031fb4;
}
.main3 .container .box {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-items: center;
  gap: 30px;
}

/* Media ///////////// */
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
@media screen and (max-width: 1140px) {
  .main .container .boxs .two {
    display: flex;
    justify-content: center;
  }
  .main .container .boxs {
    flex-direction: column-reverse;
  }
  .main .container .boxs .two img {
    border-top-right-radius: 20px;
    border-top-left-radius: 20px;
    border-bottom-right-radius: 0px;
  }
  .main .container .boxs .one {
    width: 585px;
    padding: 67px 20px;
    background: #010d50;
    line-height: 40px;
    border-top-left-radius: 0px;
    border-bottom-right-radius: 20px;
    border-bottom-left-radius: 20px;
  }
  .main .container .boxs .one button {
    position: relative;
    top: -85px;
    left: 20px;
  }
}
/* 965 */
@media screen and (max-width: 965px) {
  .main2 .container form button {
    width: 100%;
    top: 50px;
    right: 0;
  }
}
/* 775 */
@media screen and (max-width: 673px) {
    .main3 .container .head {
        justify-content: center;
    }
  .main3 .container .head button {
    width: 100%;
  }
}
/* 620 */
@media screen and (max-width: 620px) {
  .main .container .boxs .two img {
    width: 90%;
    margin: 0 auto;
  }
  .main .container .boxs .one {
    width: 90%;
  }
  .main .container .boxs .one h1 {
    font-size: 20px;
  }
  .main .container .boxs .one p {
    font-size: 17px;
  }
  .main2 .container h1 {
    font-size: 25px;
  }
}
/* 425 */
@media screen and (max-width: 425px) {
  .main2 .container form input {
    width: 300px;
  }
}
</style>
