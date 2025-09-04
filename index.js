const express = require('express')
const exphbs = require('express-handlebars')
const session = require('express-session')
const FileStore = require('session-file-store')(session)
const flash = require('express-flash')

const app = express()

const conn = require('./db/conn')

// Models
const Tought = require('./models/Toughts')
const User = require('./models/User')

//Controller
const ToughtController = require('./controllers/ToughtController')

// Routes
const tougthsRoutes = require('./routes/toughtsRoutes')
const authRouter = require('./routes/authRouter')


// Definindo template engine
app.engine('handlebars', exphbs())
app.set('view engine', 'handlebars')

//Decodificando corpo da requisição
app.use(
  express.urlencoded({
    extended: true,
  }),
)

app.use(express.json())

// Session Midlleware
app.use(
  session({
    name: 'session',
    secret: 'nosso_secret',
    resave: false,
    saveUninitialized: false,
    store: new FileStore({
      logFn: function () { },
      path: require('path').join(require('os').tmpdir(), 'sessions'),
    }),
    cookie: {
      secure: false,
      maxAge: 360000,
      expires: new Date(Date.now() + 360000),
      httpOnly: true
    }
  })
)

// flash messages
app.use(flash())

// set seesion to res
app.use((req, res, next) => {

  if (req.session.userid) {
    res.locals.session = req.session
  }

  next()
})

// path static files
app.use(express.static('public'))

// Rotas
app.use('/toughts', tougthsRoutes)
app.use('/', authRouter)

// Rota padrão
app.get('/', ToughtController.showToughts)

conn
  .sync()
  .then(() => {
    app.listen(3000)
  })
  .catch((err) => console.log(err))
