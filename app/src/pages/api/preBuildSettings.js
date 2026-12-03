require('dotenv').config();
module.exports.preBuildSettings = async() => {
    const cmsUrl = process.env.NEXT_PUBLIC_API_URL
    const fs = require('fs');
    const axios = require('axios').default;
    await axios.get(cmsUrl + '/acf/v3/options/option')
        .then((res) => {
            if(res.data) {
                const data = res.data
                const logsData = [{
                    'timestamp': (new Date).toISOString(),
                    'url': cmsUrl + '/v2/menu?location=topbar',
                    'status': 'success',
                    'data': res.data
                }]
                fs.writeFileSync("./src/data/settings.json", JSON.stringify(data))
                fs.appendFileSync("./src/data/settings_logs.json", JSON.stringify(logsData))
            } else {
                const errorData = [{
                    'timestamp': (new Date).toISOString(),
                    'url': cmsUrl + '/v2/menu?location=topbar',
                    'status': 'error',
                    'data': JSON.stringify(res)
                }]
                fs.appendFileSync("./src/data/settings_logs.json", JSON.stringify(errorData))
            }
        })
        .catch((error) => {
            const errorData = [{
                'timestamp': (new Date).toISOString(),
                'status': 'error',
                'data': JSON.stringify(error)
            }]
            fs.appendFileSync("./src/data/settings_logs.json", JSON.stringify(errorData))
        });
}
