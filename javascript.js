const apiKey = "5ef34c8b7e9fdfdb20da0c00ae325db3";


const searchBox=document.querySelector(".search input")
const searchbutton=document.querySelector(".search button")


async function Checkweather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},pk&units=metric&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    var data = await response.json();
    console.log(data);


    
document.querySelector(".city-name").innerHTML=data.name;
document.querySelector(".temperature").innerHTML=Math.round(data.main.temp)+"°c";
document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";

}
searchbutton.addEventListener("click",()=>{
    Checkweather(searchBox.value);
})
searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        Checkweather(searchBox.value);
    }
});





