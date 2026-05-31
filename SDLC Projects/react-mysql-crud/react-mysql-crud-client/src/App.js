import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import CreatePost from "./CreatePost";
import PostList from "./PostList";
import EditPost from "./EditPost";
import NavigationBar from "./NavBar";

const App=()=>{
  return(
    <Router>
      <NavigationBar/>
      <Routes>
        <Route path="/" element={<PostList/>}/>
        <Route path="/create" element={<CreatePost/>}/>
        <Route path="/edit/:id" element={<EditPost/>}/>
      </Routes>
    </Router>
  );
}

export default App;