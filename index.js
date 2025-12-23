const http =require("http");

const server = http.createServer((req,res)=>{
    res.write("Hello! It's day 1 of learning backend");
    res.end();
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});