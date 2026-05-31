import React from 'react'
import { useParams,Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ViewStory() {
  const {id,tot} = useParams();

  const [story,setStory] = useState(null);

  useEffect(() =>{
    fetch(`http://localhost:3000/stories/${id}`).
    then((data) => data.json()).
    then((data) => setStory(data)).
    catch((err) => console.log(err));
  },[id]);

  const navigate = useNavigate();


  if(id > tot || id < 1){
    navigate('/');
  }
    return <div>
                {story ? <div >
                                <div className="d-flex align-items-center justify-content-center vh-100">
                                   <Link to={`http://localhost:5173/story/${parseInt(id)-1}/${tot}`}><i className="bi bi-arrow-left"></i></Link>
                                    <img className="w-25" src={story.image} alt="Story"/>
                                    <Link to={`http://localhost:5173/story/${parseInt(id)+1}/${tot}`}><i className="bi bi-arrow-right"></i></Link>
                                </div>
                                
                        </div> : 
                        <div>Loading...</div>}
            </div>;
}

export default ViewStory