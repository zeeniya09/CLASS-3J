console.log("zeeniya");

/*const http=require("http");
function requestListener(req, res){
  console.log(req);
}
http.createServer(requestListener);*/



// ORRrr
//anonymous function--
// const http=require("http");
// http.createServer(function(req,res){
//   console.log(req);
// });


// orrrrr
//arrowFunction
const http = require("http");
const server = http.createServer((req,res)=>{
  console.log(req);
  // process.exit();
});
const PORT = 3003;
// ORR  ----> varName.listen(port number);
server.listen(PORT, ()=>{
  console.log(`Server running on address http://localhost:${PORT}`)
});