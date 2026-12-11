<script setup>

import {RouterLink} from "vue-router";
</script>

<template>
 <footer class="footer">
   <div class="footer__container">
    <div class="footer__link"><RouterLink to="/">Nutri-Base</RouterLink></div>

     <nav class="footer__nav">
       <ul>
         <li><RouterLink to="/">Home</RouterLink></li>
         <li><RouterLink to="/about">About us</RouterLink></li>
       </ul>
     </nav>
    <p>Email <br>Stefan: <br>stefan_filipov@sluz.ch <br>Linas: linas_keller@sluz.ch</p>
   </div>
 </footer>
</template>

<style scoped>
.footer {
  background-color: black;
  color: white;
  padding: 2rem 0;
  border-top: 3px solid black;
}
.footer__container {
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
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
}
.footer__link{
  font-size: 1.5rem;
  font-weight: 700;
}
.footer a:hover{
  text-decoration: underline;
}

</style>