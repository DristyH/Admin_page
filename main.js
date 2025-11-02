const chart = document.querySelector("#chart").getContext('2d');
// new chart instance 
new chart(chart, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'apr', 'may', 'jun', 'Juk', 'aug', 'sep', 'oct', 'nov', 'dec'],

        datasets: [
            {
                labels: 'BTC',
                data: [1234,5678, 9123, 4567, 8912],
                borderColor: 'red',
                borderWidth: 2
            },
            {
                labels: 'ETH',
                data: [1234,5678, 9123, 4567, 8912],
                borderColor: 'blue',
                borderWidth: 2
            }
        ]
    },
    options: {
        responsive: true
    }
})