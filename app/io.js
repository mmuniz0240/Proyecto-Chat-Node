const socketPort =  2000;
import { Server } from "socket.io";
import http from 'http';
const webServer = http.createServer();

webServer.listen(socketPort, (err, res) => {
  if (err) console.log(`ERROR: Connecting APP ${err}`);
  else console.log(`Server is running on port ${socketPort}`);
});

const io = new Server(webServer, {
    cors: {
      /*Prueba con mi pc
      origin: "*",
      */
      origin: "http://localhost:3002",
    },
});

export default io;