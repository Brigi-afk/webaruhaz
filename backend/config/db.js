const mysql = require("mysql2");

const connection = mysql.createConnection({
host: "localhost",
port: 3306,
user: "root",
password: "",
database: "webshop"

});

connection.connect((err) => {
if (err) {
console.error("Adatbázis hiba:", err);
return;
}
console.log("Adatbázis csatlakozva!");
});

module.exports = connection;