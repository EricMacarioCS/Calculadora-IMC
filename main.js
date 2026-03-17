const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const dataFile = path.join(__dirname, "imc-data.json");

function createWindow() {
    const win = new BrowserWindow({
        width: 600,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    win.loadFile("index.html");
}

app.whenReady().then(() => {
    createWindow();
});


ipcMain.handle("leer-historial", () => {
    if (!fs.existsSync(dataFile)) return [];
    const data = fs.readFileSync(dataFile);
    return JSON.parse(data);
});


ipcMain.handle("guardar-imc", (event, nuevoIMC) => {

    let historial = [];

    if (fs.existsSync(dataFile)) {
        historial = JSON.parse(fs.readFileSync(dataFile));
    }

    historial.push(nuevoIMC);

    fs.writeFileSync(dataFile, JSON.stringify(historial, null, 2));

    return historial;
});