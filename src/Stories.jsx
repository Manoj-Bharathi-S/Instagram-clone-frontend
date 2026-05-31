import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
function Stories() {


    const [stories,setStories] = useState([]);
    const navigate = useNavigate();

    useEffect(() =>{
      fetch('http://localhost:3000/stories').
      then((data) => data.json()).
      then((data) => setStories(data)).
      catch((err) => console.log(err));
    },[]);
          var tot = stories.length;

  return (
    <div>
      {stories.length > 0 ? (
        <div className="story d-flex">
          {console.log(stories)}
          
          {stories.map((story) => (
            <div className="my-2 mx-1" key={story.id} onClick={() => {navigate(`/story/${parseInt(story.id)}/${tot}`)}}>
              <div className="gradient-border">
                <img className="story-profile" src={story.user.profile_pic} alt="Profile Picture"/>
              </div>
              <p className="text-truncate" style={{ width: "50px" }}> {story.user.username}</p>
            </div>
          ))}
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}

export default Stories