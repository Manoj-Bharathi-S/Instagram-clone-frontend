import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'

function Profile() {

    const [profile,setProfile] = useState(null);
    const [following,setFollowing] = useState([]);
    const [unfollowed,setUnfollowed] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:3000/profile')
        .then((data) => setProfile(data.data))
        .catch((err) => console.log(err))


        axios.get('http://localhost:3000/following')
        .then((data) => setFollowing(data.data))
        .catch((err) => console.log(err))
    },[unfollowed])


    function handleOnChange(e){
        setProfile(prev =>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }

    const handleUnFollow = async (id) => {

        axios.delete(`http://localhost:3000/following/${id}`)
        .then(setUnfollowed(!unfollowed))
        // .then(alert("unfollowed"))
        .catch(err => console.log(err))

  }



    const handleUpdate = async () => {
            axios.put('http://localhost:3000/profile',profile)
            .then(console.log('updated'))
            .catch(err => console.log(err))
}
  return (
    <div>
        { profile ? 
            <div>
            <div className="d-flex">
            <img className="profile-photo" src={profile.profile_pic} alt="Story"/>
            <h5 className="profile-name mx-3">{profile.username}</h5>
            
          
        </div>
        
        
         <input type="text"
                    value={profile.username}
                    name="username"
                    className="form-control mt-3 mx-3"
                    onChange={handleOnChange}
            />

            <input 
                    type="text"
                    value={profile.profile_pic}
                    name="profile_pic"
                    className="form-control mt-3 mx-3"
                    onChange={handleOnChange}  
            />
            <button className="btn btn-primary my-2 mx-3" onClick={handleUpdate}>Update</button>
            </div>
        :
        <div>Loading...</div>
        }


        { following.length > 0 ? 
            (
                
                    <div>
                    <div className="my-3 mx-3"><h3>Following</h3></div>
                {following.map((follow) => (

                    <div className="d-flex" key={follow.id}>

                        <img className="profile-photo" src={follow.profile_pic} alt="Story"/>
                        <h5 className="profile-name mx-3">{follow.username}</h5>
                        
                        <button 
                            type="button"
                            className="text-primary p-0 border-0 bg-transparent fw-bold" 
                            onClick={() => handleUnFollow(follow.id)}
                        >
                            Unfollow
                        </button>

                    </div>

                ))}</div>
                
            )
        :
        <div>Loading...</div>
        }
    </div>
  )
}

export default Profile