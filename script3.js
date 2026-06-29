

const openAiKey = "f719d381c7cf7aaa339d3ffccf857aa7";
const newsApiKey = "140ac46679af48cbbd507329da7fb1ed";

const geminiApiKey = 
"api is removed because of security purpose as you can use your own to check webApp"; 
const geminiModel = "gemini-2.5-flash";



const search = document.querySelector("#inputField");

const searchSubmitButton = document.querySelector("#searchBtn");




const cityName = document.querySelector("#cityName");
const currentDate = document.querySelector("#currentDate");
const temperature = document.querySelector("#temperature");
const weatherMain = document.querySelector("#weatherMain");
const feelsLike = document.querySelector("#feelsLike");
const weatherIcon = document.querySelector("#weatherIcon");





const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const pressure = document.querySelector("#pressure");
const visibility = document.querySelector("#visibility");
const uvIndex = document.querySelector("#uvIndex");
const aqi = document.querySelector("#aqi");
const sunrise = document.querySelector("#sunrise");
const sunset = document.querySelector("#sunset");




const newsContainer = document.querySelector("#newsContainer");




const chatBox = document.querySelector("#chatBox");
const chatInput = document.querySelector("#chatInput");
const chatSendBtn = document.querySelector("#chatSendBtn");
let currentWeather = null;
let chatHistory = [];




function formatTemperature(temp){
    return `${(temp - 273.15).toFixed(0)}°C`;
}




function formatFeelsLike(temp){
    return `Feels Like ${formatTemperature(temp)}`;
}



function formatWind(speed){
    return `${(speed * 3.6).toFixed(1)} km/h`;

}


function formatVisibility(value){
    return `${(value / 1000).toFixed(1)} km`;

}



function formatPressure(value){
    return `${value} hPa`;

}


function formatHumidity(value){
    return `${value}%`;

}



function formatTime(time){
    return new Date(time * 1000).toLocaleTimeString("en-IN",{

        hour:"2-digit",

        minute:"2-digit"

    });

}



function formatDate(){
    return new Date().toLocaleDateString("en-IN",{

        weekday:"long",

        day:"numeric",

        month:"long"

    });

}



function getWeatherIcon(iconCode){
    const icons = {

        "01d":"fa-sun",
        "01n":"fa-moon",

        "02d":"fa-cloud-sun",
        "02n":"fa-cloud-moon",

        "03d":"fa-cloud",
        "03n":"fa-cloud",

        "04d":"fa-cloud",
        "04n":"fa-cloud",

        "09d":"fa-cloud-showers-heavy",
        "09n":"fa-cloud-showers-heavy",

        "10d":"fa-cloud-rain",
        "10n":"fa-cloud-rain",

        "11d":"fa-cloud-bolt",
        "11n":"fa-cloud-bolt",

        "13d":"fa-snowflake",
        "13n":"fa-snowflake",

        "50d":"fa-smog",
        "50n":"fa-smog"

    };

    return icons[iconCode] || "fa-cloud";

}



function buildWeatherData(data){

    return{

        //================ HERO ================

        hero:{

            cityName:data.name,

            country:data.sys.country,

            date:formatDate(),

            temperature:formatTemperature(data.main.temp),

            feelsLike:formatFeelsLike(data.main.feels_like),

            weatherMain:data.weather[0].main,

            weatherDescription:data.weather[0].description,

            weatherIcon:data.weather[0].icon

        },



        //================ STATS ================

        stats:{

            humidity:formatHumidity(data.main.humidity),

            wind:formatWind(data.wind.speed),

            pressure:formatPressure(data.main.pressure),

            visibility:formatVisibility(data.visibility),

            uvIndex:"N/A",

            aqi:"N/A",

            sunrise:formatTime(data.sys.sunrise),

            sunset:formatTime(data.sys.sunset)

        },


        raw:{

            city:data.name,

            country:data.sys.country,

            temperature:formatTemperature(data.main.temp),

            feelsLike:formatTemperature(data.main.feels_like),

            humidity:data.main.humidity,

            pressure:data.main.pressure,

            wind:formatWind(data.wind.speed),

            visibility:formatVisibility(data.visibility),

            weather:data.weather[0].main,

            description:data.weather[0].description,

            sunrise:formatTime(data.sys.sunrise),

            sunset:formatTime(data.sys.sunset)

        }


    };

}



function showLoading(){

    searchSubmitButton.disabled = true;

    searchSubmitButton.innerHTML = "Loading...";

}



function hideLoading(){

    searchSubmitButton.disabled = false;

    searchSubmitButton.innerHTML =
    `<i class="fa-solid fa-magnifying-glass"></i>`;

}


function showError(message){

    alert(message);

}



function getGreeting(){

    const hour = new Date().getHours();

    if(hour < 12){

        return "Good Morning";

    }

    else if(hour < 17){

        return "Good Afternoon";

    }

    else{

        return "Good Evening";

    }

}



function updateBackground(weather){

    const body = document.body;

    body.classList.remove(

        "clear",

        "clouds",

        "rain",

        "thunder",

        "snow",

        "mist"

    );



    switch(weather.toLowerCase()){

        case "clear":

            body.classList.add("clear");

            break;



        case "clouds":

            body.classList.add("clouds");

            break;



        case "rain":

        case "drizzle":

            body.classList.add("rain");

            break;



        case "thunderstorm":

            body.classList.add("thunder");

            break;



        case "snow":

            body.classList.add("snow");

            break;



        case "mist":

        case "fog":

        case "haze":

        case "smoke":

            body.classList.add("mist");

            break;

    }

}






async function getWeatherReport(apiKey, city){

    try{

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City Not Found");

        }

        const data = await response.json();

        console.log("Weather API");

        console.log(data);

        return buildWeatherData(data);

    }

    catch(error){

        console.error(error);

        showError(error.message);

        return null;

    }

}


async function getWeatherNews(apiKey, city){

    try{

        newsContainer.innerHTML =

        `
            <div class="news-empty">

                <i class="fa-solid fa-spinner fa-spin"></i>

                <h2>

                    Loading Latest Weather News...

                </h2>

            </div>
        `;



        const url =
        `https://newsapi.org/v2/everything?q=${city}%20weather&language=en&pageSize=6&sortBy=publishedAt&apiKey=${apiKey}`;

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("Unable To Fetch News");

        }

        const data = await response.json();

        console.log("News API");

        console.log(data);

        return data;

    }

    catch(error){

        console.error(error);

        showError(error.message);

        return null;

    }

}


async function loadCurrentLocationWeather(){

    if(!navigator.geolocation){

        return;

    }



    navigator.geolocation.getCurrentPosition(

        async(position)=>{

            try{

                showLoading();

                const lat = position.coords.latitude;

                const lon = position.coords.longitude;



                const url =
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${openAiKey}`;



                const response = await fetch(url);

                const data = await response.json();



                const impData = buildWeatherData(data);

                currentWeather = impData;

                renderHero(impData);

                renderStats(impData);

                updateBackground(

                    impData.hero.weatherMain

                );



                const newsData =
                await getWeatherNews(

                    newsApiKey,

                    impData.hero.cityName

                );



                renderNews(newsData);



            }

            catch(error){

                console.log(error);

            }

            finally{

                hideLoading();

            }

        },

        (error)=>{

            console.log(error);

        }

    );

}


async function searchWeather(){

    const city = search.value.trim();



    if(city === ""){

        showError(

            "Please Enter City Name"

        );

        return;

    }



    try{

        showLoading();



        const impData =
        await getWeatherReport(

            openAiKey,

            city

        );
        currentWeather = impData;


        if(!impData){

            return;

        }



        renderHero(

            impData

        );



        renderStats(

            impData

        );



        updateBackground(

            impData.hero.weatherMain

        );



        const newsData =
        await getWeatherNews(

            newsApiKey,

            city

        );



        renderNews(

            newsData

        );



        console.log(

            getGreeting()

        );

    }

    catch(error){

        console.log(error);

    }

    finally{

        hideLoading();

    }

}





function renderHero(impData){

    cityName.textContent =
    `${impData.hero.cityName}, ${impData.hero.country}`;

    currentDate.textContent =
    impData.hero.date;

    temperature.textContent =
    impData.hero.temperature;

    weatherMain.textContent =
    impData.hero.weatherMain;

    feelsLike.textContent =
    impData.hero.feelsLike;



    weatherIcon.className =
    `fa-solid ${getWeatherIcon(impData.hero.weatherIcon)} weather-icon`;

}


function renderStats(impData){

    humidity.textContent =
    impData.stats.humidity;

    wind.textContent =
    impData.stats.wind;

    pressure.textContent =
    impData.stats.pressure;

    visibility.textContent =
    impData.stats.visibility;

    uvIndex.textContent =
    impData.stats.uvIndex;

    aqi.textContent =
    impData.stats.aqi;

    sunrise.textContent =
    impData.stats.sunrise;

    sunset.textContent =
    impData.stats.sunset;

}


function renderNews(newsData){

    if(
        !newsData ||
        !newsData.articles ||
        newsData.articles.length===0
    ){

        renderEmptyNews();

        return;

    }



    newsContainer.innerHTML = "";



    newsData.articles.forEach(article=>{

        newsContainer.innerHTML +=

        `

        <div class="news-card">

            <div class="news-card-top">

                <i class="fa-solid fa-newspaper"></i>

                <span>

                    ${article.source.name}

                </span>

            </div>



            <h3>

                ${article.title}

            </h3>



            <p>

                ${
                    article.description ??
                    "No description available."
                }

            </p>



            <div class="news-card-bottom">

                <span>

                    ${formatNewsDate(article.publishedAt)}

                </span>



                <button
                    onclick="window.open('${article.url}','_blank')">

                    Read More

                </button>

            </div>

        </div>

        `;

    });

}



function renderEmptyNews(){

    newsContainer.innerHTML=

    `

    <div class="news-empty">

        <i class="fa-solid fa-newspaper"></i>

        <h2>

            No Weather News Found

        </h2>

        <p>

            Try searching another city.

        </p>

    </div>

    `;

}


function renderLoadingNews(){

    newsContainer.innerHTML=

    `

    <div class="news-empty">

        <i class="fa-solid fa-spinner fa-spin"></i>

        <h2>

            Loading News...

        </h2>

    </div>

    `;

}


function renderNewsError(){

    newsContainer.innerHTML=

    `

    <div class="news-empty">

        <i class="fa-solid fa-circle-exclamation"></i>

        <h2>

            Failed To Load News

        </h2>

    </div>

    `;

}


function formatNewsDate(date){

    const newsDate = new Date(date);

    return newsDate.toLocaleDateString(

        "en-IN",

        {

            day:"numeric",

            month:"short",

            year:"numeric"

        }

    );

}



chatSendBtn.addEventListener("click", () => {

    sendMessage();

});

chatInput.addEventListener("keydown", (event) => {

    if(event.key === "Enter"){

        sendMessage();

    }

});



function removeMarkdown(text){

    return text

        .replace(/\*\*(.*?)\*\*/g,"$1")

        .replace(/\*(.*?)\*/g,"$1")

        .replace(/`(.*?)`/g,"$1")

        .replace(/#{1,6}\s/g,"")

        .trim();

}


function scrollChatBottom(){

    chatBox.scrollTop = chatBox.scrollHeight;

}




function addUserMessage(message){

    chatBox.innerHTML +=

    `

    <div class="user-message">

        ${message}

    </div>

    `;

    scrollChatBottom();

}




function addBotMessage(message){

    chatBox.innerHTML +=

    `

    <div class="bot-message">

        ${removeMarkdown(message)}

    </div>

    `;

    scrollChatBottom();

}





function showTyping(){

    chatBox.innerHTML +=

    `

    <div
        class="bot-message"
        id="typingMessage">

        <span class="typing-dots">

            Thinking...

        </span>

    </div>

    `;

    scrollChatBottom();

}


function hideTyping(){

    const typingMessage =

    document.querySelector("#typingMessage");

    if(typingMessage){

        typingMessage.remove();

    }

}






async function askGemini(question){

    if(!currentWeather){

        return "Please search a city first so I can answer based on the current weather.";

    }

    const prompt = `

You are SkyCast AI.

Answer ONLY weather related questions.

Current Weather

City : ${currentWeather.raw.city}

Country : ${currentWeather.raw.country}

Temperature : ${currentWeather.raw.temperature}

Feels Like : ${currentWeather.raw.feelsLike}

Condition : ${currentWeather.raw.weather}

Description : ${currentWeather.raw.description}

Humidity : ${currentWeather.raw.humidity}%

Pressure : ${currentWeather.raw.pressure} hPa

Wind : ${currentWeather.raw.wind}

Visibility : ${currentWeather.raw.visibility}

Sunrise : ${currentWeather.raw.sunrise}

Sunset : ${currentWeather.raw.sunset}

User Question:

${question}

Rules:

1. Answer in simple English.

2. Maximum 120 words.

3. Don't make fake weather predictions.

4. If information is unavailable, clearly say so.

`;

    const response = await fetch(

        `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiApiKey}`,

        {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                contents:[

                    {

                        role:"user",

                        parts:[

                            {

                                text:prompt

                            }

                        ]

                    }

                ]

            })

        }

    );

    if(!response.ok){

        throw new Error("Failed To Connect Gemini");

    }

    const data = await response.json();

    return data.candidates[0].content.parts[0].text;

}




async function sendMessage(){

    const question = chatInput.value.trim();

    if(question===""){

        return;

    }

    addUserMessage(question);

    chatInput.value="";

    chatSendBtn.disabled = true;

    showTyping();

    try{

        const answer = await askGemini(question);

        hideTyping();

        addBotMessage(answer);

    }

    catch(error){

        console.log(error);

        hideTyping();

        addBotMessage(

            "Sorry! Something went wrong while contacting Gemini."

        );

    }

    finally{

        chatSendBtn.disabled = false;

        chatInput.focus();

    }

}






searchSubmitButton.addEventListener("click", () => {

    searchWeather();

});




search.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchWeather();

    }

});


function initializeApp() {

    console.log("--------------------------------");

    console.log("🌤 SkyCast AI Started");

    console.log("--------------------------------");



    loadCurrentLocationWeather();

}



initializeApp();