const express = require (`express`);
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
    {id:1, lastName:`Macaraig`, firstName:`Marc Christian`,section:`BSIT 4A`,status:`P`},
    {id:2, lastName:`Macaraig`, firstName:`Chiano`,section:`BSIT 4A`,status:`A`},
];


app.get(`/users`,(req,res) => {

    const {lastName,firstName,section,status} = req.body;

    const userIndex =  users.findIndex(user=> user.firstname === firstName && user.lastName === lastName);

    if (userIndex !== -1){
        user[userIndex].status = status;
        console.log(`Updated attendance for ${lastName}${firstName} to: ${status}`);
        res.status(200).json({message:`Attendance for ${lastName} ${firstName} has been updated tp ${status}.`});
        
    }
    
    else{
    
        const newUser = {
            id: user.length +1,
            lastName,
            firstName,
            section,
            status
        };

        users.push(newUser);
        console.log(`New user added: ${lastName}${firstName} with status:${status}`);
        res.status(201).json({message: `New student ${lastName}${firstName} has been added with the status: ${status}.`})
    };

});

app.get(`/users`, (req,res)=> {
    res.status(200).json(users);
});


app.get(`/`,(req,res)=> {
    res.send(`Server is up and running!`);
});


app.listen(PORT,()=> {
    console.log(`Server listening at https://localhost:${PORT}`);
});

module.exports = app;