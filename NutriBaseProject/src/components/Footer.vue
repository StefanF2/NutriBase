<script setup>

import {RouterLink} from "vue-router";
</script>

<template>
  <footer class="footer">
   <div class="footer__container">
    <div ><RouterLink to="/" id="footer__link"><img class="footer_logo" src="../assets/Burger-Icon.png"><div class="footer__name">Nutri-Base</div></RouterLink></div>

     <nav class="footer__nav">
       <ul class="footer__nav__links">
         <li><RouterLink to="/">Home</RouterLink></li>
         <li><RouterLink to="/about">About us</RouterLink></li>
       </ul>
     </nav>
    <p><b>E-Mail:</b><br>stefan_filipov@sluz.ch<br>linas_keller@sluz.ch</p>
   </div>
  </footer>
</template>

<style scoped>
#test{
  font-size: 1.5rem;
}
.footer {
  background-color: black;
  color: white;
  padding: 1rem 0;
  border-top: 3px solid black;
  margin-top: 2rem;
}
.footer__container {
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  position: relative;
}
.footer__nav{
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.footer__nav ul{
  display: flex;
  list-style: none;
  gap: 1rem;
}
.footer a, .footer p{
  text-decoration: none;
  color: white;
  font-family: Century Gothic, Tahoma, sans-serif;
  font-size: 1.2rem;
  padding: 0 0.5rem 0 1.2rem;

}
#footer__link{
  font-size: 1.5rem;
  font-weight: 700;
}
.footer__nav__links li + li{
  border-left: 1px solid white;
}
.footer a:hover{
  text-decoration: underline;
}
.footer_logo{
  height: 75px;
  position: absolute;
  padding-top: 10px;
}
.footer__name{
  padding-left: 90px;
}
</style>