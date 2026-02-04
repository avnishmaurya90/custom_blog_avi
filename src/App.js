import { Route, Routes, useParams } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import CreateBlog from './components/CreateBlog';
import Notfound from './components/Notfound';
import { useEffect, useState } from 'react';
import EditBlog from './components/EditBlog';

function App() {
  // const {id} = useParams();
  // const blog = blogs.find(b => b.id === id);
  // if(!blog){
  //   <Notfound/>
  // }
    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        const storedBlogs = localStorage.getItem("blogs");
        if (storedBlogs) {
            setBlogs(JSON.parse(storedBlogs));
        }

    }, []);

      const deleteBlog = (id) => {
        setBlogs(prev => {
            const updated = prev.filter(pre => pre.id !== id);
            localStorage.setItem("blogs", JSON.stringify(updated));
            return updated;
        }
        )
    }
  return (
    <div className="app">
      <Header/>

      <main className="container">
        <Routes>
          <Route path='/' element={<BlogList blogs={blogs}/>} />
          <Route path='/blog/:id' element={<BlogDetail deleteBlog={deleteBlog} blogs={blogs}/>} />
          <Route path='/create' element={<CreateBlog/>} />
          <Route path='/edit/:id' element={<EditBlog/>} />
          <Route path='*' element={<Notfound/>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
