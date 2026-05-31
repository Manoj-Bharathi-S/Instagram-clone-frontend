import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'



function Suggestions() {

    const [suggs,setSugg] = useState([]);
  
    useEffect(() =>{
      fetch('http://localhost:3000/suggestions').
      then((data) => data.json()).
      then((data) => setSugg(data)).
      catch((err) => console.log(err));
    },[]);

    const [profile,setProfile] = useState(null);

        useEffect(() =>{
      fetch('http://localhost:3000/profile').
      then((data) => data.json()).
      then((data) => setProfile(data)).
      catch((err) => console.log(err));
    },[]);
  return (
    <div>
      
        <div className="suggestions w-75 m-4">
          {profile ? (
            <div className="profile-card d-flex bg-light">
              <img className="sugg-profile my-3 mr-3" src={profile.user.profile_pic} alt="Profile Picture"/>
                <h5 className="my-4">{profile.user.username}</h5>
                <small className="ms-auto text-primary">switch</small>
            </div>
          ) : (
            <div>Loading...</div>
          )}
        </div>


        <div className="w-75 m-4 d-flex justify-content-between">
          <p>Suggestions For You</p>
          <b>See All</b>
        </div>

<div className="mt-3 mb-3 w-75 m-4 fw-bold">
        {suggs.map((sugg) => (
          <div className="my-3 d-flex bg-light" key={sugg.id}>
            <img className="sugg-profile" src={sugg.user.profile_pic} alt="Profile Picture" />
            <div>{sugg.user.username}</div>
            <p className="ms-auto text-primary">follow</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestions