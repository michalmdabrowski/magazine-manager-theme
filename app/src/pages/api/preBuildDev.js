const {preBuildMenu} = require("./preBuildMenu.js")
const {preBuildSettings} = require("./preBuildSettings.js")
const {cleanLogs} = require("./cleanLogs.js");

cleanLogs();
preBuildMenu();
preBuildSettings();
