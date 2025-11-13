const connectToMongo = require('./db');
const express = require('express')
const cors = require('cors')
 
connectToMongo();
const app = express()

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'))
app.use('/api/note', require('./routes/note'))

app.listen(4000, () => {
  console.log('iNotebook server starting at 4000')
})

