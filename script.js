const img = document.querySelector("img");
const btn = document.querySelector("#btn");
async function image() {
  const load = await fetch("https://picsum.photos/v2/list");
  const data = await load.json();
  
  const random = Math.floor(Math.random() * data.length);
img.src = data[random].download_url;
  
}
image();

btn.addEventListener("click", ()=>{
  image();
});