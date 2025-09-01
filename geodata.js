function isJapan(s) { return s.name == "Tokyo"}

const worker = new Worker("./worker.js");

const inputAria = document.querySelector("textarea");
inputAria.disabled = true;

var json;
worker.addEventListener("message", (e) => {    
    json = e.data;
    inputAria.disabled = false;
    json.find(isJapan)
    
})

