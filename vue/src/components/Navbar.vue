<template>
  <div>
    <nav>
      <div class="container">
        <div class="logo">
          <img
            class="ter"
            src="../assets/60e4a1e73807564ccfe7fb93_logo-crypto-template.svg.svg"
            alt=""
          />
          <div class="ret">
            <img src="./aa.svg" alt="" />
          </div>
          <div class="link">
            <router-link :to="{name:'home'}">Home</router-link>
            <router-link :to="{name:'about'}">About</router-link>
            <router-link :to="{name:'prising'}">Pricing </router-link>
            <router-link :to="{name:'token'}">Tokens</router-link>
            <router-link :to="{name:'blog'}">Blog</router-link>
            <router-link :to="{name:'contact'}">Contact us</router-link>
          </div>
        </div>
        <div class="btn">
          <button>Download App</button>
          <div class="bob"><i class="bx bx-menu-alt-right"></i></div>
        </div>
      </div>
    </nav>
  </div>
</template>
<script>
export default {};
</script>
<style scoped>
nav {
  width: 100%;
}
nav .container {
  width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 10px 0px;
}
nav .container .logo img {
  border-right: 1px solid #555;
  padding-right: 10px;
}
nav .container .logo .ret {
  display: none;
}
nav .container .logo {
  display: flex;
  align-items: center;
  gap: 20px;
}
nav .container .link {
  display: flex;
  align-items: center;
  gap: 20px;
}
nav .container .link a {
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
  font-size: 17px;
}
nav .container .btn {
  display: flex;
  align-items: center;
  gap: 10px;
}
nav .container .btn button {
  padding: 5px 15px;
  font-size: 17px;
  font-weight: bold;
  border: none;
  border-radius: 15px;
  background-color: #0328ee;
  color: #ffffff;
}
nav .container .btn i {
  padding: 3px 3px;
  font-size: 25px;
  border-radius: 15px;
  background-color: #0328ee;
  color: #ffffff;
  display: none;
}
/* media /////////// */
@media screen and (max-width: 1250px) {
  nav {
    width: 100%;
  }
  nav .container {
    width: 96%;
    margin: 0 auto;
  }
}
/* 780px */
@media screen and (max-width: 780px) {
  nav .container .logo img {
    border-right: none;
    padding-right: 0px;
  }
  nav .container .logo .ter {
    display: none;
  }
  nav .container .logo .ret {
    display: block;
  }
  nav .container .link {
    display: none;
  }
  nav .container .btn button {
    display: none;
  }
  nav .container .btn i {
    display: block;
  }
}
</style>
