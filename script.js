const key =
"dbb80a9ac3500ffb637acc0e80d33477";

async function getWeather(cityInput){

let city =

cityInput ||

document
.getElementById(
"city"
)
.value;

try{

let response =

await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`

);

let data =

await response.json();

showCurrent(
data
);

let forecast =

await fetch(

`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&units=metric`

);

let forecastData =

await forecast.json();

showForecast(
forecastData
);

}

catch{

weather.innerHTML=
"Error";

}

}

function showCurrent(data){

setBackground(

data.weather[0].main

);

weather.innerHTML=

`

<h2>

${data.name}

</h2>

<img

src=

"https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"

>

<h1>

${Math.round(
data.main.temp
)}°C

</h1>

<p>

${data.weather[0].main}

</p>

<div class="temp-box">

<div>

↑ H:

${Math.round(
data.main.temp_max
)}°C

</div>

<div>

↓

${Math.round(
data.main.temp_min
)}°C

</div>

</div>

`;

}

function showForecast(data){

forecast.innerHTML="";

let days=

[
"Sun",
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat"
];

for(
let i=0;
i<5;
i++
){

let item=
data.list[
i*8
];

let d=

new Date(
item.dt_txt
);

forecast.innerHTML+=

`

<div>

<p>

${days[
d.getDay()
]}

</p>

<img

src=

"https://openweathermap.org/img/wn/${item.weather[0].icon}.png"

>

<p>

${Math.round(
item.main.temp
)}°C

</p>

</div>

`;

}

}

function setBackground(weather){

document.body.className="";

if(
weather==="Clear"
)

document.body.classList.add(
"sunny"
);

else if(
weather==="Clouds"
)

document.body.classList.add(
"clouds"
);

else if(
weather==="Rain"
)

document.body.classList.add(
"rain"
);

else if(
weather==="Snow"
)

document.body.classList.add(
"snow"
);

}

function getCurrentLocation(){

navigator
.geolocation
.getCurrentPosition(

async(pos)=>{

let lat=
pos.coords.latitude;

let lon=
pos.coords.longitude;

let r=

await fetch(

`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`

);

let d=
await r.json();

getWeather(
d.name
);

}

);

}