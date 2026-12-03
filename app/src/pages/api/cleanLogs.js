const fs = require("fs");
module.exports.cleanLogs = async() => {
    const fs = require('fs');
    const LOGS = ["./src/data/menu_logs.json", "./src/data/settings_logs.json"]
    const MAX_SIZE_MB = 1;

    const getCurrentDate = () => {
        const currentDate = new Date();

        const year = currentDate.getFullYear(); // get the year (YYYY)
        const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // get the month (mm)
        const day = String(currentDate.getDate()).padStart(2, '0'); // get the day (dd)

        return `-${year}-${month}-${day}`;
    }

    const checkFileSize = (file) => {
        var stats = fs.statSync(file)
        var fileSizeInBytes = stats.size;
        var fileSizeInMegabytes = fileSizeInBytes / (1024*1024);
        return fileSizeInMegabytes > MAX_SIZE_MB;
    }

    const createArchiveFile = (file) => {
        console.log("ARCHIVING FILE " + file)
        const newFileName = file.replace('.json', getCurrentDate()) + '.json'
        fs.rename(file, newFileName, (err) => {
            if (err) throw err;
        });

    }

    LOGS.forEach((log) => {
        if(fs.existsSync(log) && checkFileSize(log)) {
            createArchiveFile(log)
        }
    })

}