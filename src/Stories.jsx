import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

function Stories() {


    const [stories,setStories] = useState([]);
  
    useEffect(() =>{
      fetch('http://localhost:3000/posts').
      then((data) => data.json()).
      then((data) => setStories(data)).
      catch((err) => console.log(err));
    },[]);
  return (
    <div>
        {stories.length > 0 ? (
          <div className='d-flex'>
            {console.log(stories)}
            {stories.map((story) => (
              <div className="my-3" key={story.id}>
                <div className="mt-3 mb-3">
                  <img className="story-profile" src={story.user.profile_pic} alt="Profile Picture"/>
                  <div className="fw-bold">{story.user.username.length > 5 ? `${story.user.username.slice(0, 5)}...` : story.user.username}</div>
                </div>
      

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

export default Stories