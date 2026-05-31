import React,{useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
const CreatePost=()=>{
  const [title,setTitle]=useState("");
  const [body,setBody]=useState("");
  const navigate=useNavigate();

  //data inserted into the database

  const handleSubmit=(e)=>{
    e.preventDefault();
    axios.post("http://localhost:3001/addpost",{title,body})
    .then((response)=>{
      console.log(response.data);
      navigate("/");
    })
    .catch((error)=>{
      console.error("Error creating post:",error);
    });
  }
  return(
    <div className="container mt-4">
        <h2>Create Post</h2>
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="title" className="form-label">Title</label>
                <input type="text" className="form-control" id="title" value={title} onChange={(e)=>setTitle(e.target.value)} required/>
            </div>
            <div className="mb-3">
                <label htmlFor="body" className="form-label">Body</label>
                <textarea className="form-control" id="body" value={body} onChange={(e)=>setBody(e.target.value)} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Create</button>
        </form>
    </div>
  );
}
  
export default CreatePost;