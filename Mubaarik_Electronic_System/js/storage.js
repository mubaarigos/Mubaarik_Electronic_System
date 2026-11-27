
"use strict";
const DB = {
  get(key, fallback=[]) { try { return JSON.parse(localStorage.getItem("mes_"+key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { localStorage.setItem("mes_"+key, JSON.stringify(value)); },
  uid() { return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
};
const DEFAULT_PRODUCTS = [
 {id:"p1",name:"Apple iPhone 15",category:"Phones",price:699,stock:8,description:"Apple smartphone",image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=700"},
 {id:"p2",name:"Samsung Galaxy S24",category:"Phones",price:649,stock:6,description:"Samsung smartphone",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700"},
 {id:"p3",name:"HP Laptop 15",category:"Laptops",price:550,stock:5,description:"Laptop for work and study",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700"},
 {id:"p4",name:"Wireless Headphones",category:"Accessories",price:45,stock:15,description:"Comfortable wireless audio",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"},
 {id:"p5",name:"Smart Watch",category:"Accessories",price:89,stock:10,description:"Smart watch",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"},
 {id:"p6",name:"Digital Camera",category:"Cameras",price:420,stock:3,description:"Digital camera",image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700"}
];
function initDB(){
 if(!localStorage.getItem("mes_products")) DB.set("products",DEFAULT_PRODUCTS);
 if(!localStorage.getItem("mes_orders")) DB.set("orders",[]);
 if(!localStorage.getItem("mes_sales")) DB.set("sales",[]);
 if(!localStorage.getItem("mes_settings")) DB.set("settings",{rate:10000,currency:"USD"});
}
function settings(){return DB.get("settings",{rate:10000,currency:"USD"});}
function money(usd, currency=settings().currency){
 const rate=Number(settings().rate)||10000;
 if(currency==="SLSH") return "Sl.Sh "+Math.round(Number(usd)*rate).toLocaleString("en-US");
 return "$"+Number(usd||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
initDB();
