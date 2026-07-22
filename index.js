const { faker } = require('@faker-js/faker');   // it is used for making fake data in bulk
const mysql = require("mysql2");                // it works as an interface b/w frontend and database
const express = require("express");             // requiring express
const app = express();              
const path = require("path");
const methodoverride = require("method-override");  // requiring method-override function

app.use(methodoverride("_method"));
app.use(express.urlencoded({extended:true}));       // it is used so that express can use entered data 
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const connection = mysql.createConnection({         // this is used for establishing connection b/w mysql and backend
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: "12345678"
});


//  This is used for single or multiple entries but not dynaically and not for bulk entries
// let q = "INSERT INTO user (id,username,email,password) VALUES ?";
// let user1 = ["123","user_abc","123@","abc"];
// let users = [["123b","user_abcb","123@b","abcb"],
//              ["123c","user_abcc","123@c","abcc"]];


// This is format of establishing and storing data in database 
// try{
//     connection.query(q,[users],(err,result) =>{
//         if (err) throw err;
//         console.log(result);
//     });
// }catch(err){
//     console.log(err);
// }

// connection.end();     // This is used to terminate connection (manually karna padta h)

// This is used to insert data of single person
// let getRandomUser = () => {
//   return {
//     id: faker.string.uuid(),
//     username: faker.internet.username(),
//     email: faker.internet.email(),
//     password: faker.internet.password(),
//   };
// }
// console.log(getRandomUser());



// This is used to insert data in bulk : added 101 random users
// let q = "INSERT INTO user (id,username,email,password) VALUES ?";

// let getRandomUser = () => {
//   return [
//       faker.string.uuid(),
//       faker.internet.username(),
//       faker.internet.email(),
//       faker.internet.password(),
//   ];
// };

// let data = [];
// for(let i=0;i<=100;i++){
//     data.push((getRandomUser()));
// }

// try{
//     connection.query(q,[data],(err,result) => {
//         if (err) throw err;
//         console.log(result);
//     });
// }catch(err){
//     console.log(err);
// }

// connection.end();



// route 
let getRandomUser = () => {
  return [
      faker.string.uuid(),
      faker.internet.username(),
      faker.internet.email(),
      faker.internet.password(),
  ];
};

app.get("/",(req,res) =>{
    let q = `SELECT count(*) FROM user`;
    try{
        connection.query(q, (err , result) =>{
            if (err) throw err;
            let count = result[0]["count(*)"];
            res.render("home.ejs",{count});
        });
    } catch(err){
      console.log(err);
      res.send("some error in DB");
    }
});


// show user route
app.get("/user",(req,res) =>{
    let q = `select * from user`;
    try{
        connection.query(q, (err , users) =>{
            if (err) throw err;
            res.render("showUsers.ejs",{users});
        });
    } catch(err){
      console.log(err);
      res.send("some error in DB");
    }
});

// Edit post via id using get request
app.get("/user/:id/edit",(req,res) => {
    let { id } = req.params;
    let q = `select * from user where id='${id}'`;

    try{
        connection.query(q, (err , result) => {
            if (err) throw err;
            let user = result [0];
            res.render("edit.ejs",{ user });
        });
    } catch(err){
      console.log(err);
      res.send("some error in DB");
    }
});

// Update route using patch
app.patch("/user/:id",(req,res) =>{
    let { id } = req.params;
    let{password:formPass ,username:newUsername} = req.body;
    let q = `select * from user where id='${id}'`;

    try{
        connection.query(q, (err , result) => {
            if (err) throw err;
            let user = result [0];
            if(formPass != user.password){
                res.send("WRONG pass");
            }
            else{
                let q2 = `update user set username='${newUsername}' where id='${id}'`;
                connection.query(q2 , (err,result) =>{
                    if(err) throw err;
                    res.redirect("/user");
                });
            }
        });
    } catch(err){
      console.log(err);
      res.send("some error in DB");
    }
});

// add new user to database
app.get("/user/add",(req,res) =>{
    res.render("add.ejs");
})

app.post("/user",(req,res) =>{
    let {id,username,email,password} = req.body;

    try{
        connection.query(q,(err,result) =>{
            if(err) throw err;
            let q = "insert into user (id,username,email,password) values ?";
            let addeduser = [`${id}`,`${username}`,`${email}`,`${password}`];
            connection.query(q,addeduser,(err,result) =>{
                if (err) throw err;
                console.log(result);
            });
        });
    }catch(err) {
        console.log(err);
    }
});

let user1 = ["123","user_abc","123@","abc"];

app.listen("8080",() =>{
    console.log("server is listning to port 8080");
});



// connection.end();    // not needed
