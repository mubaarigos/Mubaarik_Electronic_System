
"use strict";
if(sessionStorage.getItem("mes_admin")==="yes") location.href="index.html";
document.getElementById("loginForm").addEventListener("submit",e=>{
 e.preventDefault();
 const user=document.getElementById("username").value.trim();
 const pass=document.getElementById("password").value;
 // Demo credentials. Change these in this file before using the demo.
 if(user==="admin" && pass==="admin123"){
  sessionStorage.setItem("mes_admin","yes"); location.href="index.html";
 }else document.getElementById("loginError").textContent="Username ama password waa khalad.";
});
