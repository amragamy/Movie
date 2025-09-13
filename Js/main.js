// Stop loading before Starting
setTimeout(() => {
   // ------------------------------------- Elements -----------------------------------------------------
let aside = document.getElementById('aside');
let menu_icon = document.getElementById('menu_icon');
let close_icon = document.getElementById('close_icon');
let aside_lis = Array.from(document.querySelector('ul').children); 
let aside_info = document.querySelector('aside .info');
let box = document.getElementById('alert');
// ------------------------------------- End Aside Elements --------------------------------------------




// ------------------------------------ Start DOM(click on menu and close) --------------------------------------------
menu_icon.addEventListener('click', function(){
   let currentWidth = getComputedStyle(document.documentElement).getPropertyValue("--widthAside");
   aside.style.width = currentWidth;   
   close_icon.classList.toggle('d-none'); 
   menu_icon.classList.toggle('d-none');
   

   for(let i=0 ; i<aside_lis.length ; ++i){
     aside_lis[i].style.transitionDelay = "calc(var(--i) * 0.2s), calc(var(--i) * 0.2s), 0s";
     aside_lis[i].style.transform = "translateY(0px)";
     aside_lis[i].style.opacity = "1";
   }
   
   aside_info.style.transitionDelay = "calc(var(--i) * 0.2s)";
   aside_info.style.transform = "translateY(0px)";
});
close_icon.addEventListener('click', function(){
   let currentWidth = getComputedStyle(document.documentElement).getPropertyValue("--widthMenubar");
   aside.style.width = currentWidth;
   close_icon.classList.toggle('d-none'); 
   menu_icon.classList.toggle('d-none'); 
   
   for(let i=0 ; i < aside_lis.length ; ++i){
     aside_lis[i].style.transitionDelay = `0s`;
     aside_lis[i].style.transform = "translateX(-800px)";
     aside_lis[i].style.opacity = "0";
   }


   aside_info.style.transitionDelay = "0s";
   aside_info.style.transform = "translateY(2000px)";
   

   for(let i=0 ; i < aside_lis.length ; ++i){
   setTimeout(() => {
      aside_lis[i].style.transform = "translate(0px, 2000px)";
   }, 200);
   }
});
// ---------------------------------------- End DOM(click on menu and close) --------------------------------------------




//----------------------------------- getData & sartApp & DOM(click on aside_lis) & display ------------------------------
// getData
let movieData;
async function getMovieData(type = "movie/now_playing"){
   let response = await fetch(`https://api.themoviedb.org/3/${type}?api_key=126a5135dc297744d92e1cb231f9864c&language=en-US&page=1`);
   movieData = await response.json();
   return  await movieData;
}

// startApp
async function startApp(type){
   let data = await getMovieData(type);
   displayMovieData(data);
}
startApp();

// DOM
let currentChoice = "movie/now_playing";
for(let i=0 ; i<aside_lis.length ; ++i){
   aside_lis[i].addEventListener('click', function(e){
      if(e.target.innerHTML == "contact US") return; // to avoid "contact US"

      if(e.target.innerHTML == "now Playing"){
         startApp("movie/now_playing");
         currentChoice = "movie/now_playing";
         box.lastElementChild.innerHTML = e.target.innerHTML;
         box.lastElementChild.style.textTransform = 'capitalize';
      }
      else if(e.target.innerHTML == "top Rated"){
         startApp("movie/top_rated");
         currentChoice = "movie/top_rated";
         box.lastElementChild.innerHTML = e.target.innerHTML;
         box.lastElementChild.style.textTransform = 'capitalize';
      }
      else if(e.target.innerHTML == "trending"){
         startApp("trending/movie/week");
         currentChoice = "trending/movie/week";
         box.lastElementChild.innerHTML = e.target.innerHTML;
         box.lastElementChild.style.textTransform = 'capitalize';
      }
      else{
         startApp("movie/" + e.target.innerHTML);
         currentChoice = "movie/" + e.target.innerHTML;
         box.lastElementChild.innerHTML = e.target.innerHTML;
         box.lastElementChild.style.textTransform = 'capitalize';
      }

      box.style.transform = 'translatex(0px)';

      setTimeout(() =>{
         box.style.transform = 'translatex(200px)';
      },1200);
   });
}

// display
function displayMovieData(data){
   let card = "";
   for(let i=0 ; i<data.results.length ; ++i){
      card += `
      <div class="child col-12 col-sm-6 col-xl-4"> 
            <div class="image position-relative rounded-2 fw-bold">
                  <img class="w-100" src="https://image.tmdb.org/t/p/w500${data.results[i].poster_path}" alt="image">
                  <div class="overlay position-absolute top-0 left-0 h-100 d-flex flex-column align-items-center justify-content-center">
                     <h2 class="title text-center fw-bold">"+${data.results[i].original_title}+"</h2>
                     <p class="overview text-center">"+${data.results[i].overview}+"</p>
                     <p class="rate">rate: "+${data.results[i].vote_average}+"</p>
                     <p class="date">"+${data.results[i].release_date}+"</p>
                  </div>
            </div>
      </div>
      `
   } 

   document.getElementsByClassName('row')[0].innerHTML = card;
}
// ---------------------------------- End getData & sartApp & DOM(click on aside_lis) & display --------------------------




// ----------------------------------- Global Search ------------------------------------------
// getSearchData [Global]
async function getSearchDataGlobal(name = ""){
   let response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=126a5135dc297744d92e1cb231f9864c&query=${name}&language=en`);
   movieData = await response.json();
   return await movieData;
}

// Start display search data [Global]
async function startSearchGlobal(name){
   let data = await getSearchDataGlobal(name);
   displayMovieData(data);
}

// searchInput [Global]
let search_by_word = document.getElementById('by_word');

// DOM
search_by_word.addEventListener('keyup', function (e){
   startSearchGlobal(e.target.value);
   if(e.target.value == ""){
      startApp(currentChoice);
   }
});
// ------------------------------------ End Global Search ------------------------------------




// ----------------------------- Local Search ------------------------------------------------
// getSearchData [Local]
function startSearchLocal(value){
   let mathData = [];
   for(let i=0 ; i<movieData.results.length ; ++i){
      if(movieData.results[i].title.toLowerCase().includes(value.toLowerCase())){
         mathData.push(movieData.results[i]);
      }
   }
   displayLocal(mathData);
}

// Start display search data [Local]
function displayLocal(data){
   let card = "";
   for(let i=0 ; i<data.length ; ++i){
      card += `
      <div class="child col-md-4 col-12"> 
            <div class="image position-relative rounded-2 fw-bold">
                  <img class="w-100" src="https://image.tmdb.org/t/p/w500${data[i].poster_path}" alt="image">
                  <div class="overlay position-absolute top-0 left-0 h-100 d-flex flex-column align-items-center justify-content-center">
                     <h2 class="title text-center">"+${data[i].original_title}+"</h2>
                     <p class="overview text-center">"+${data[i].overview}+"</p>
                     <p class="rate">rate: "+${data[i].vote_average}+"</p>
                     <p class="date">"+${data[i].release_date}+"</p>
                  </div>
            </div>
      </div>
      `
   } 

   document.getElementsByClassName('row')[0].innerHTML = card;
}

// searchInput [Local]
let current_posts = document.getElementById('current-posts');

// DOM
current_posts.addEventListener('keyup', function (e){
   startSearchLocal(e.target.value);
   if(e.target.value == ""){
      startApp(currentChoice);
   }
});
// ----------------------------- End Local Search ---------------------------------------------
},2000);




// ------------------------------ Loading Layer -----------------------------------------------
let load_layer = document.getElementsByClassName('load-layer')[0];
setTimeout(()=>{
   load_layer.classList.add('d-none');
},1900);
// ------------------------------ End Loading Layer -----------------------------------------------




// ------------------------------ Scroll-UP -----------------------------------------------
let fixed_btn = document.getElementsByClassName('fixed-button')[0];
fixed_btn.addEventListener('click', function(){
   window.scrollTo({
      top:0,
      behavior: "smooth"
   })
});
window.onscroll = function (){
   if(scrollY >= 200){
      fixed_btn.style.display = 'block';
   }
   else{
      fixed_btn.style.display = 'none';
   }
}
// ------------------------------ End Button Scroll -----------------------------------------------