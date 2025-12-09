let apiKey = "f6c633486cde5a1e7dd29e8fa552bb83"    // ключ 
let url = "https://api.openweathermap.org/data/2.5/weather" // бекенд данный ссылкасы

async function cityData( city ){       // backendden maalymat aluu   ( asinhronnyi funksia )
    try{
        const res = await fetch( ` ${url}?q=${city}&units=metric&lang=ar&appid=${apiKey}`)
        if( !res.ok ){
            alert( 'gorod ne nayden' )
        }
        const data = res.json()
        return data
    }
    catch( error ){
        console.log( ' oshibka pri zaprose dannyh ');
    }
}

// try, catch - bul oshibkany karmait jana koddu dalshe ulantat 

function cityGradus( gradus ){     // backenddegi maalymattardyn  (shaarlardyn)  gradusu
    if( gradus <= 0 ){
        return './img/snow.svg'
    }
    else if( gradus < 15 && gradus <= 30 ){
        return './img/rain.svg'
    }
    else{
        return './img/sunny.svg'
    }
}