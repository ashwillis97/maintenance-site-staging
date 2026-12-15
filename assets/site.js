// Shared behaviour for every page. Each block only runs if its part of the page exists.
(function(){var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();})();

(function(){
 var nav=document.getElementById("nav"),menu=document.getElementById("menu");if(!nav||!menu)return;
 menu.onclick=function(){menu.setAttribute("aria-expanded",nav.classList.toggle("open"));};
})();

(function(){
 var form=document.getElementById("form");if(!form)return;
 var EMAIL=form.dataset.email;
 form.onsubmit=function(e){
  e.preventDefault();
  var status=document.getElementById("status");
  if(!EMAIL){status.textContent="The enquiry form isn't switched on yet.";return;}
  var d=new FormData(form);
  var body="Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\nPhone: "+d.get("phone")+"\nLocation: "+d.get("location")+"\n\n"+d.get("message");
  location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Website enquiry")+"&body="+encodeURIComponent(body);
  status.textContent="Your email app should open. Press send there to finish.";
 };
})();

(function(){
 var box=document.querySelector(".slides");if(!box)return;
 var sl=[].slice.call(box.querySelectorAll(".slide")),dots=[].slice.call(box.querySelectorAll(".dots button")),i=0,t;
 function go(n){sl[i].classList.remove("on");dots[i].classList.remove("on");i=(n+sl.length)%sl.length;sl[i].classList.add("on");dots[i].classList.add("on");}
 function auto(){clearInterval(t);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)t=setInterval(function(){go(i+1);},5000);}
 box.querySelector(".prev").onclick=function(){go(i-1);auto();};
 box.querySelector(".next").onclick=function(){go(i+1);auto();};
 dots.forEach(function(d,n){d.onclick=function(){go(n);auto();};});
 auto();
})();

(function(){
 var imgs=[].slice.call(document.querySelectorAll(".hero-bg img"));
 if(imgs.length<2||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var i=0;setInterval(function(){imgs[i].classList.remove("on");i=(i+1)%imgs.length;imgs[i].classList.add("on");},6500);
})();

(function(){
 var items=[].slice.call(document.querySelectorAll(".gallery button"));if(!items.length)return;
 var lb=document.createElement("div");lb.className="lightbox";lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-label","Photo viewer");
 lb.innerHTML='<button class="lb-x" type="button" aria-label="Close">&times;</button><button class="arr lb-prev" type="button" aria-label="Previous photo">&#8249;</button><img alt=""><button class="arr lb-next" type="button" aria-label="Next photo">&#8250;</button>';
 document.body.appendChild(lb);
 var img=lb.querySelector("img"),cur=0,opener=null;
 function show(n){cur=(n+items.length)%items.length;var s=items[cur].querySelector("img");img.src=s.dataset.full||s.src;img.alt=s.alt;}
 function open(n,from){opener=from;show(n);lb.hidden=false;document.body.style.overflow="hidden";lb.querySelector(".lb-x").focus();}
 function close(){lb.hidden=true;document.body.style.overflow="";if(opener)opener.focus();}
 items.forEach(function(b,n){b.onclick=function(){open(n,b);};});
 lb.querySelector(".lb-x").onclick=close;
 lb.querySelector(".lb-prev").onclick=function(){show(cur-1);};
 lb.querySelector(".lb-next").onclick=function(){show(cur+1);};
 lb.onclick=function(e){if(e.target===lb)close();};
 document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1);});
})();
