const axios = require('axios');

axios.get('https://vk.com')
    .then(function(response) {
        console.log(response.data);
    })
    .catch(function(error) {
        console.log('Ошибка:', error.message);
    });