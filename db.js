//SETUP THE AZURE MONGOL DATANASE 
var mongoose = require("mongodb").MongoClient;
mongoose.connect(process.env.DB_URL, function (err, db) {
  db.close();
});

// Handle the database connection event
var dberror = mongoose.connection;
dberror.on('error', console.error.bind(console, 'error connecting to database:'));

dberror.once('open', function() {
  console.log("DataBase connection open");
});

/*var mongoose = require('mongoose');
mongoose.connect(process.env.DB_URL, { useMongoClient: true });*/

