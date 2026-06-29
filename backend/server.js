const app = require("./src/app");
const connectMongoDb = require("./src/db/db");

app.listen(3000, () => {
    console.log("App is listening on port 3000");
})

connectMongoDb().then(() => {
    console.log("DB connected");
}).catch((err) => {
    console.log(err);
})