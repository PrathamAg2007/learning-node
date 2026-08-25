const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.end('Welcome to our home page');
        return; //using return is necessary as res.end ends it (or u can use if else statements)
    } 
    if(req.url === '/about'){
        res.end('Here is our short history');
        return;
    }
    res.end(`Oops! We can't seem to find the page you are looking for`);
})

// res.write('hello')
// res.end()
// is same as writing res.end('hello') directly

//req is what is sent by the client and res is what we send back to the client

server.listen(5000); //5000 is random port number, we can use any port number which is not in use by other applications