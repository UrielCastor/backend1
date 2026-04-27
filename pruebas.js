import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" })
    res.end("hola coderhouyse")
});

server.listen(3000, () => {
    console.log("servidor corriendo en el puerto 3000")
})
