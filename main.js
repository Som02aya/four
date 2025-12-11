const express = require("express");
const crypto = require("crypto");
const path = require("path");
const fs = require("fs");

const app = express();
const filepath = path.resolve("./users.json");
const port = 5000;
//عندي مشكله في بوست مان مبيديش اي حاجه مسحته ونزلته تاني بقي اي حاجه برنها بيطلع نفس المسدج
/*<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <title>Error</title>
</head>

<body>
    <pre>Cannot GET /user%0A%0A%0A</pre>
</body>

</html>*/
app.use(express.json());
//api 1
app.post("/user", (req, res,next) => {
    console.log({ body: req.body });

    const { username, mail, password } = req.body;

    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);

    const checkuser = users.find(user => user.mail === mail);
    if (checkuser) {
        return res.status(409).json({ message: "user already exist" });
    }

    users.push({
        id: crypto.randomUUID(),
        mail,
        password,
        username
    });

    fs.writeFileSync(filepath, JSON.stringify(users), { encoding: "utf-8" });

    return res.status(200).json({ message: "user added successfuly" });
});
//api 2
app.patch("/user/:id", (req, res, next) => {
    const id = req.params.id.toString(); 
    const { username, mail, password } = req.body;
    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);
    const checkuserid = users.find(user => user.id === id);

    if (!checkuserid) {
        
        return res.status(404).json({ message: "user id cant be founded" });
    }

    if (username !== undefined) {
        checkuserid.username = username;
    }

    if (mail !== undefined) {
        checkuserid.mail = mail;
    }

    if (password !== undefined) {
        checkuserid.password = password;
    }

    
    fs.writeFileSync(filepath, JSON.stringify(users), { encoding: "utf-8" });

    
    return res.status(200).json({ message: "user updated successfuly" });
});

//api 3
app.delete("/user{/:id}", (req, res,next) => {
    const id = req.params.id || req.body.id;
    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);

    const checkuser = users.find(user => user.id === id);
    if (!checkuser) {

        return res.json({ message: "no user founded" });
    }

   users.forEach((u,i) => {
    if(u.id===id){
        users.splice(i,1)
    }
   });
    fs.writeFileSync(filepath, JSON.stringify(users), { encoding: "utf-8" });

    return res.status(200).json({ message: "user deleted successfuly" });
});
//api 4
app.get("/user/getByName", (req, res, next) => {
    console.log({ query: req.query });

    const { name } = req.query;

    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);

    const checkuser = users.find(user => user.username === name);

    if (!checkuser) {
        return res.status(404).json({ message: "no user founded" });
    }

    
    return res.status(200).json({ user: checkuser });
});
//api 5
app.get("/user", (req, res, next) => {

    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);

    return res.status(200).json({ users });
});
//api 6
app.get("/user/filter", (req, res, next) => { 
    const { minAge } = req.query;

    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);
    const checkuser = users.filter(u => u.age >= Number(minAge));

    if (!checkuser) {
        return res.status(404).json({ message: "no user founded" });
    }

    return res.status(200).json({ checkuser });
});
//api 7
app.get("/user/:id", (req, res, next) => {

    const id = req.params.id;   

    const readfile = fs.readFileSync(filepath, { encoding: "utf-8" });
    const users = JSON.parse(readfile);

    const checkuser = users.find(user => user.id === id);

    if (!checkuser) {
        return res.status(404).json({ message: "user not found" });
    }

    return res.status(200).json({ checkuser });
});

app.listen(port, () => { console.log(`server is running in port ${port}`); });
