require('dotenv').config();
module.exports.preBuildMenu = async() => {
    const cmsUrl = process.env.NEXT_PUBLIC_API_URL
    const fs = require('fs');
    const axios = require('axios').default;
    await axios.get(cmsUrl + '/v2/menu?location=topbar')
        .then((res) => {
            if(res.data) {
                const data = res.data
                const logsData = [{
                    'timestamp': (new Date).toISOString(),
                    'url': cmsUrl + '/v2/menu?location=topbar',
                    'status': 'success',
                    'data': res.data
                }]
                fs.writeFileSync("./src/data/menu.json", JSON.stringify(data))
                fs.appendFileSync("./src/data/menu_logs.json", JSON.stringify(logsData))
            } else {
                const errorData = [{
                    'timestamp': (new Date).toISOString(),
                    'url': cmsUrl + '/v2/menu?location=topbar',
                    'status': 'error',
                    'data': JSON.stringify(res)
                }]
                fs.appendFileSync("./src/data/menu_logs.json", JSON.stringify(errorData))
            }
        })
        .catch((error) => {
            const errorData = [{
                'timestamp': (new Date).toISOString(),
                'status': 'error',
                'data': JSON.stringify(error)
            }]
            fs.appendFileSync("./src/data/menu_logs.json", JSON.stringify(errorData))
        });
}
