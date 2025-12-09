let weatherApp = document.querySelector( '.wearher-app' )

function renderCity( data ){
    let weatherCard = document.createElement( 'div')
    weatherCard.classList.add( 'weather-card' )

    let info = document.createElement( 'div' )
    info.classList.add( 'info' )

    let weatherIcon = document.createElement( 'div' )
    weatherIcon.classList.add( 'weather-icon' )

    let temp = Math.round( data.main.temp )
    let iconSrc = cityGradus( temp )
    weatherIcon.innerHTML = ` img src=" ${ iconSrc }" /> `

    let cityName = `<h2> ${ data.name }</h2> `
    let temperatura = ` <p class="temperatura"> ${ temp }°C</p> `
    let description = ` <p class="desciption"> ${ data.weather[0].description } </p>`
    let speed = ` <p class="speed"> ${ data.wind.speed } km/h </p>`

    info.innerHTML = cityName + temperatura + description + speed
    weatherCard.append( info, weatherIcon )
    weatherApp.append( weatherCard )
}