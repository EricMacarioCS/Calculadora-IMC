const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {

    guardarIMC: (dato) => ipcRenderer.invoke("guardar-imc", dato),

    leerHistorial: () => ipcRenderer.invoke("leer-historial")

});