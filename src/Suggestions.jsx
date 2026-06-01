import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios';


function Suggestions() {

    const [suggs,setSugg] = useState([]);
    const [profile,setProfile] = useState(null);


    useEffect(() =>{
      console.log("use Effect called")
      fetch('http://localhost:3000/suggestions').
      then((data) => data.json()).
      then((data) => setSugg(data)).
      catch((err) => console.log(err));


      fetch('http://localhost:3000/profile').
      then((data) => data.json()).
      then((data) => setProfile(data)).
      catch((err) => console.log(err));
    },[]);





    const handleFollow = async (id,username,profile_pic) => {

          axios.post('http://localhost:3000/following',{"id":id,"username":username,"profile_pic":profile_pic})
          .then(alert("followed"))
          .catch(err => console.log(err))

    }

  return (
    <div>
      
        <div className="suggestions w-75 m-4">
          {profile ? (
            <div className="profile-card d-flex bg-light">
              <img className="sugg-profile my-3 mr-3" src={profile.profile_pic} alt="Profile Picture"/>
                <h5 className="my-4">{profile.username}</h5>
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
            <button 
                type="button"
                className="ms-auto btn-secondary text-primary p-0 border-0 bg-transparent fw-bold" 
                onClick={() => handleFollow(sugg.user.id, sugg.user.username,sugg.user.profile_pic)}
              >
                follow
              </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestions