import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
const PostList = () => {
    const [posts, setPosts] = useState([]);
    
    const fetchPosts = () => {
        axios.get("http://localhost:3001/getposts")
            .then((response) => {
                setPosts(response.data);
            })
            .catch((error) => {
                console.error("Error fetching posts:", error);
            });
    };
    
    useEffect(() => {
        fetchPosts();
    }, []);
    const handleDelete=async (id)=>{
      await axios.delete(`http://localhost:3001/deletepost/${id}`);
      fetchPosts();
    }
    return (
        <div>
            <h2>Post List</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Body</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((post) => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td>
                                 <Link to={`/edit/${post.id}`} className="btn btn-warning btn-sm mr-2">Edit</Link>|
                                   <button onClick={()=>handleDelete(post.id)}   className="btn btn-danger btn-sm">Delete</button> 
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default PostList;