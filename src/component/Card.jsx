import React from 'react'
import {Bookmark} from 'lucide-react'
const Card = (props) => {
  return (
    
    <div>
        <div className='card'>
            <div className="top">
                <img src={props.brandlogo} alt={props.name} />
                <button>save<Bookmark /></button>
            </div>
       
        <div className="center">
            <h3>{props.company}<span>{props.datePosted}</span></h3>
             <h2>{props.post}</h2>
             <div className="tag">
                <h5>{props.tag1}</h5>
               <h5>{props.tag2}</h5>
               </div>
              
               </div>

              

        <div className="bottom">
             
               <hr></hr>
            
                <div>
                   <h3>{props.pay}</h3>
                   <h6>{props.location}</h6>
                </div>
        <button>Apply Now</button>
        </div>
        
       
      
    </div>
    </div>
    
    
  )
}

export default Card
