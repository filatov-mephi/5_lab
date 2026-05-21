const axios = require('axios');

axios.get('https://json.geoiplookup.io/')
    .then(function(response) {
        console.log(response.data);
    })
    .catch(function(error) {
        console.log('Ошибка:', error.message);
    });