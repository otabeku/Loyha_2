<template>
  <div>
    <footer>
      <div class="container">
        <div class="box">
          <div class="left">
            <img
              src="../assets/60e4a1e73807564ccfe7fb93_logo-crypto-template.svg.svg"
              alt=""
            />
            <br />
            <br />
            <br />
            <br />
            <br />
            <div>
              <h1>Menu</h1>
              <div class="seter">
                <div>
                  <router-link :to="{ name: 'home' }">Home</router-link>
                  <router-link :to="{ name: 'about' }">About</router-link>
                  <router-link :to="{ name: 'prising' }">Pricing</router-link>
                </div>
                <div>
                  <router-link :to="{ name: 'token' }">Tokens</router-link>
                  <router-link :to="{ name: 'blog' }">Blog</router-link>
                  <router-link :to="{ name: 'contact' }"
                    >Contact us</router-link
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="right">
            <div class="head">
              <i class="bx bxl-instagram"></i>
              <i class="bx bxl-facebook-square"></i>
              <i class="bx bxl-linkedin"></i>
            </div>
            <br />
            <br />
            <br />
            <br />
            <br />
            <div class="card">
              <h2>Download our Application</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sed nulla integer
              </p>
              <div>
                <button><i class="bx bxl-apple"></i>App Store</button>
                <button><i class="bx bxl-play-store"></i>PLAY STORE</button>
              </div>
            </div>
          </div>
        </div>
        <div class="fut">
          <p>All rights reserved</p>
        </div>
      </div>
    </footer>
  </div>
</template>
<script>
export default {};
</script>
<style scoped>
footer {
  width: 100%;
  background-color: #010d50;
  padding: 10px 0px;
}
footer .container {
  width: 1200px;
  margin: 0 auto;
}
footer .container .box {
  border-bottom: 1px solid #555;
  padding: 30px 0px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
footer .container .left div {
  width: 300px;
}
footer .container .left div .seter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  padding-top: 20px;
}
footer .container .left div .seter div {
  width: 200px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: start;
  gap: 30px;
}
footer .container .left a {
  text-decoration: none;
  color: #fff;
  font-size: 20px;
}
footer .container h1 {
  font-weight: 400;
  border-bottom: 1px solid #555;
  padding-bottom: 10px;
}
footer .container p {
  padding: 20px 0px;
}
footer .container .right .card {
  width: 400px;
  padding: 20px 30px;
  border-radius: 20px;
  background-color: #ffffff1a;
  line-height: 30px;
}
footer .container .right .card p {
  font-size: 20px;
  padding: 5px 0px;
}
footer .container .right .card div {
  display: flex;
  align-items: center;
  gap: 30px;
}
footer .container .right .card div button {
  border: none;
  border-radius: 20px;
  padding: 10px 20px;
  background-color: #0328ee;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 5px;
}
footer .container .right .head {
  display: flex;
  justify-content: end;
  align-items: start;
  gap: 15px;
}
footer .container .right .head i {
  background-color: #ffffff80;
  padding: 5px 6px;
  border-radius: 20px;
  font-size: 20px;
}
@media screen and (max-width:1250px) {
    footer{
        width: 100%;
    }
    footer .container{
        width: 96%;
        margin: 0 auto;
    }
}
@media screen and (max-width:750px) {
    footer .container .right{
        padding-top: 50px;
    }
}
@media screen and (max-width:450px) {
    footer .container .right .card{
      width: 90%;
      margin: 0 auto;
    }
    footer .container .right .card button{
        font-size: 10px;
        padding: 10px 10px;
    }
}
</style>
