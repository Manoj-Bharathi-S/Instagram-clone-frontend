import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react'

function Posts() {

  const [posts,setPosts] = useState([]);

  useEffect(() =>{
    fetch('http://localhost:3000/posts').
    then((data) => data.json()).
    then((data) => setPosts(data)).
    catch((err) => console.log(err));
  },[]);
  return (
    <div className='d-flex justify-content-center'>
        {posts.length > 0 ? (
          <div>
            {console.log(posts)}
            {posts.map((post) => (
              <div className="my-3" key={post.id}>
                <div className="mt-3 mb-3 fw-bold d-flex">
                  <img className="post-profile" src={post.user.profile_pic} alt="Profile Picture"/>
                  <div>{post.user.username}</div>
                </div>
                <div>
                  <img className="post-image" src={post.image} alt="Post Image" />
                </div>
                <div>
                  <i className="bi bi-heart"></i>
                  <i className="bi bi-send"></i>
                  <i className="bi bi-chat"></i>
                </div>
                <div><b>{post.likes} likes</b></div>
                <p>{post.caption}</p>
                </div>
            )
            )}
          </div>
        ):(
          <div>
            Loading...
          </div>
        )}
    </div>
  )
}

export default Posts