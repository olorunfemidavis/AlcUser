var config = {}

config.endpoint = process.env.DOCUMENTDB_ENDPOINT;
config.primaryKey = process.env.DOCUMENTDB_KEY;

config.database = {
    "id": "UserDB"
};

config.collection = {
    "id": "UserColl"
};

config.documents = {
    "Olorunfemi": {
        "id": "Olorunfemi.1",
        "lastName": "Ajibulu"     
    }
};


// EXPORT CONFIG
module.exports = config;