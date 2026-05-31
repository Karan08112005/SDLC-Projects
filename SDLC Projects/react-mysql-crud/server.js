const express = require('express');
const mysql = require('mysql');
const bodyparser = require('body-parser');
const cors = require('cors');

const app = express();
const port=3001;

//Middleware

app.use(cors());
app.use(bodyparser.json());

//Create connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'cruddb'
});

//Connect
db.connect(err =>{
    if(err){
        throw err;
    }
    console.log('MySql Connected...');
}
);

//create database employee_db;

//select * from posts;


//create table post

app.get('/createposttable', (req,res)=>{
    let sql = 'CREATE TABLE posts(id int AUTO_INCREMENT, title VARCHAR(255), body VARCHAR(255), PRIMARY KEY(id))';
    db.query(sql, (err,result)=>{
        if(err) {
            console.error(err);
            return res.status(500).send('Error creating table');
        }
        console.log(result);
        res.send('Posts table created...');
    });
});
//Insert post
app.post('/addpost', (req,res)=>{
    let post = {title: req.body.title, body: req.body.body};
    let sql = 'INSERT INTO posts SET ?';
    db.query(sql, post, (err,result)=>{
        if(err) {
            console.error(err);
            return res.status(500).send('Error adding post');
        }
        console.log(result);
        res.send('Post added...');
    });
});
//get posts
app.get('/getposts', (req,res)=>{
    let sql = 'SELECT * FROM posts';
    db.query(sql, (err,results)=>{
        if(err) {
            console.error(err);
            return res.status(500).send('Error fetching posts');
        }
        console.log(results);
        res.json(results);
    }
    );
});
//get post by id

app.get('/getpost/:id',(req,res)=>{
    let sql=`select * from posts where id=${req.params.id}`;
    db.query(sql,(err,result)=>{
        if(err) {
            console.error(err);
            return res.status(500).send('Error fetching post');
        }
        res.json(result);
    })
})
//update post
app.put('/updatepost/:id',(req,res)=>{
    const {id}=req.params;
    const {title,body}=req.body;
    const sql=`update posts set title=?,body=? where id=?`;
    db.query(sql,[title,body,id],(err,result)=>{
        if(err) {
            console.error(err);
            return res.status(500).send('Error updating post');
        }
        res.send('post updated..')
    })
})
//delete post
app.delete('/deletepost/:id',(req,res)=>{
    const {id}=req.params;
    const sql=`delete from posts where id=?`;
    db.query(sql,[id],(err,result)=>{
          if(err) {
              console.error(err);
              return res.status(500).send('Error deleting post');
          }
          res.send('posted deleted')
    })
})
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});