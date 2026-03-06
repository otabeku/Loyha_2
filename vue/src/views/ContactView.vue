<template>
  <div>
    <div class="main">
      <div class="container">
        <h1>Get in touch</h1>
        <div class="deder">
          <div class="div1">
            <form action="">
              <div class="sect">
                <div>
                  <h3>NAME</h3>
                  <input placeholder=" Full Name" type="text" />
                </div>
                <div>
                  <h3>Email</h3>
                  <input placeholder="email@example.com" type="email" />
                </div>
              </div>
              <br />
              <div class="sect">
                <div>
                  <h3>Company</h3>
                  <input placeholder="Company Name" type="text" />
                </div>
                <div>
                  <h3>Subject</h3>
                  <input placeholder="How can we help?" type="text" />
                </div>
              </div>
              <br />
              <h3>Message</h3>
              <textarea name="" placeholder="Your Message" id=""></textarea>
            </form>
          </div>
          <div class="div2">
            <h2>Want to reach us directly?</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id dui
              pharetra elementum sit id sagittis non donec egestas.
            </p>
            <br />
            <section>
              <div>
                <img src="../assets/div (20).svg" alt="" />
                <p>contact@example.com</p>
              </div>
              <div>
                <img src="../assets/div (20).svg" alt="" />
                <p>support@example.com</p>
              </div>
              <div>
                <img src="../assets/div (20).svg" alt="" />
                <p>press@example.com</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
    <!-- main2 -->
    <div class="main2">
      <div class="container">
        <div class="head">
          <h1>FAQ</h1>
        </div>
        <div class="box">
          <details>
            <summary>Question 1</summary>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id dui
              pharetra elementum sit id sagittis non donec egestas.
            </p>
          </details>
          <details>
            <summary>Question 2</summary>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id dui
              pharetra elementum sit id sagittis non donec egestas.
            </p>
          </details>
          <details>
            <summary>Question 3</summary>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id dui
              pharetra elementum sit id sagittis non donec egestas.
            </p>
          </details>
          <details>
            <summary>Question 4</summary>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id dui
              pharetra elementum sit id sagittis non donec egestas.
            </p>
          </details>
          <details>
            <summary>Question 5</summary>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id dui
              pharetra elementum sit id sagittis non donec egestas.
            </p>
          </details>
        </div>
      </div>
    </div>
    <!-- Foter -->
     <Foter/>
  </div>
</template>
<script>
import Foter from '@/components/Foter.vue';
export default {
    components:{
        Foter
    }
};
</script>
<style scoped>
.main {
  width: 100%;
}
.main .container {
  width: 1200px;
  margin: 0 auto;
  text-align: start;
  padding: 100px 0px;
}
.main .container .deder {
  display: flex;
  justify-content: space-around;
  gap: 20px;
  flex-wrap: wrap;
}
.main .container h1 {
  font-size: 60px;
  text-align: start;
}
.main .container form {
  width: 750px;
  padding: 15px;
  text-align: start;
  line-height: 30px;
}
.main .container form h3 {
  font-weight: 500;
}
.main .container form .sect {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  text-align: start;
}
.main .container form .sect input {
  width: 350px;
  border: none;
  background: #010d50;
  color: #fff;
  padding: 10px 10px;
  border-radius: 20px;
}
.main .container form textarea {
  width: 100%;
  height: 130px;
  border: none;
  background: #010d50;
  color: #fff;
  padding: 10px 10px;
  border-radius: 20px;
}
.main .container .div2 {
  width: 400px;
  line-height: 35px;
}
.main .container .div2 h2 {
  font-size: 30px;
}
.main .container .div2 section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.main .container .div2 section div {
  display: flex;
  align-items: center;
  gap: 10px;
}
/* main2 */
.main2 {
  width: 100%;
  height: 80vh;
}
.main2 .container {
  width: 1200px;
  margin: 0 auto;
  padding: 50px 0px;
}
.main2 .container .head h1 {
  font-size: 60px;
  text-align: center;
}
.main2 .container .box {
  width: 700px;
  margin: 0 auto;
display: flex;
flex-direction: column;
gap: 30px;
}
.main2 .container .box details {
  width: 100%;
}
.main2 .container .box details summary{
    font-size: 30px;
    padding: 10px 0px;
    border-bottom: 1px solid #555;
}
.main2 .container .box details p{
    font-size: 20px;
    padding: 10px 0px;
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
}

/* 780 */
@media screen and (max-width: 782px) {
  .main .container form {
    width: 90%;
    padding: 5px;
  }
  .main .container form .sect input {
    width: 90%;
  }
}
/* 740 */
@media screen and (max-width: 740px) {
  .main .container form .sect input {
    width: 100%;
  }
  .main2 .container .box{
    width: 100%;
  }
}
</style>
