import express from 'express';
import chatAI from './routes/chatAI.js';
import messages from './routes/messages.js';
import mongoose from 'mongoose';
import session from 'express-session';
import io from './io.js';

//creamos una aplicación de tipo "express"
var app = express();

mongoose.connect(
  `mongodb://root:pass12345@mongodb:27017/tutorial?authSource=admin`,
  { useCreateIndex: true, useUnifiedTopology: true, useNewUrlParser: true },
  (err, res) => {
    if (err) console.log(`ERROR: connecting to Database.  ${err}`);
    else console.log(`Database Online`);
  }
);

app.use(session({
  secret: "thisismysecrctekeyfhrgfgrfrty84fwir767",
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24, secure: false, },
  resave: false
}));

app.set("view engine", "ejs");
//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//Acceso a la carpeta public directamente desde el navegador
app.use(express.static('public'));


//Asociamos a http://localhost/base los comportamiento de las URLS, definidas en el archivo 'routes/base'
app.use('/', chatAI);

app.use('/api', messages);

//Hacemos que nuestra aplciación escuche a traves del puerto 3000
app.listen(3000, function () {
  console.log('Example app listening on port 3000!');
});

io.on("connection", (socket) => {
  socket.on("joinRoom", async (channelId) => {
    socket.join(channelId);
  });

  socket.on("messageSend", async (data) => {
    const out = {
      username: data.username,
      message: data.message,
      Timestamp: data.Timestamp,
      Type: data.Type
    };

    socket.broadcast.to(data.channelId).emit("newMessage", out);
  });

  socket.on("leaveRoom", (channelId) => {
    socket.leave(channelId);
  });
});