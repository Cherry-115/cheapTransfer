
fetch("./cities.json")
    .then((res) => res.json())
    .then((text) => {
        self.postMessage(text)

    })
