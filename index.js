let cityInput=document.querySelector(".city-input"),
searchBtn=document.querySelector(".search-btn"),
notFoundSection=document.querySelector(".not-found"),
searchCitySection=document.querySelector(".search-city"),
weatherInfoSection=document.querySelector(".weather-info"),
countryTxt=document.querySelector(".country-txt"),
tempText=document.querySelector(".temp-txt"),
conditionTxt=document.querySelector(".condition-txt"),
humidityValueTxt=document.querySelector(".humidity-value-txt"),
windValueTxt=document.querySelector(".wind-value-txt"),
weatherSummaryImg=document.querySelector(".weather-summary-img"),
currentDataTxt=document.querySelector(".current-date-txt"),
forecastItemContainer=document.querySelector(".forecast-items-container")


let apiKey="daa31d56196601f8358618f7b969024d"


searchBtn.addEventListener('click', ()=>{
    if(cityInput.value.trim() != ''){
    updateWeatherInfo(cityInput.value);
    cityInput.value='';
    cityInput.blur();
    }
})

cityInput.addEventListener('keydown', (event)=>{

    if(event.key=='Backspace'&&cityInput.value.trim() != ''){
    updateWeatherInfo(cityInput.value);
    cityInput.value='';
    cityInput.blur();
    }
})

async function getFetchData(endPoint, city){
      let apiUrl=`https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`

      let response= await fetch(apiUrl);

      return response.json()
}

function getWeatherIcon(id){
    // console.log(id)

    if(id<=232) return 'Thunderstorm.png'
    if(id<=321) return 'drizzle.png'
    if(id<=531) return 'rain.png'
    if(id<=622) return 'snow.png'
    if(id<=781) return 'cloudy.png'
   if(id<=800) return 'clearsky.png'
   else return 'cloud.png'
}

function getCurrentDate(){
    let currentDate=new Date();
    let options={
        weekday:'short',
        day:'2-digit',
        month:'short'
    }
    // console.log(currentDate);

    return currentDate.toLocaleDateString('en-GB', options)
}

async function updateWeatherInfo(city){
     let weatherData=await getFetchData('weather', city);

     if(weatherData.cod != 200){
        showDisplaySection(notFoundSection);
        return
     }
     console.log(weatherData);

     let {
        name:country,
        main:{temp, humidity},
        weather:[{id, main}],
        wind:{speed}
     }=weatherData;

     countryTxt.textContent = country;
     tempText.textContent=Math.round(temp)+'°C';
     conditionTxt.textContent = main;
     humidityValueTxt.textContent = humidity+'%';
     windValueTxt.textContent = speed+'M/s';

    currentDataTxt.textContent=getCurrentDate();
    // console.log(getCurrentDate());
     weatherSummaryImg.src=`./${getWeatherIcon(id)}`;

     await updateforecastInfo(city);

    showDisplaySection(weatherInfoSection);
}

async function updateforecastInfo(city){
    let forecastsData=await getFetchData('forecast',city);

    let timeTaken='12:00:00';
    let todayDate=new Date().toISOString().split('T')[0];

    forecastItemContainer.innerHTML='';
    forecastsData.list.forEach(forecastWeather=>{
        if(forecastWeather.dt_txt.includes(timeTaken)&&!forecastWeather.dt_txt.includes(todayDate)){
            //   console.log(forecastWeather);

            updateforecastItems(forecastWeather);
        }           
    })
    console.log(todayDate);
   
}

function updateforecastItems(weatherData){
    console.log(weatherData);
    let  {
        dt_txt:date,
        weather:[{id}],
        main:{temp}
    } = weatherData;

    let dateTaken=new Date(date);
    let dateOption={
        day:'2-digit',
        month:'short'
    }

    let dateResult=dateTaken.toLocaleDateString('en-US', dateOption)

    let forecastItem=`
      <div class="forecast-item">
                    <h5 class="forecast-item-date regular-txt">${dateResult}</h5>
                    <img src="./${getWeatherIcon(id)}"  class="forecast-item-img"/>
                    <h5 class="forecast-item-temp">${Math.round(temp)} °C</h5>
     </div>
    `

    forecastItemContainer.insertAdjacentHTML('beforeend', forecastItem)

}

function showDisplaySection(section){
  [weatherInfoSection, searchCitySection, notFoundSection].forEach(section=>section.style.display='none')

  section.style.display='flex'
}