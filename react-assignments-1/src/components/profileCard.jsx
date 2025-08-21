import React from "react";



function ProfileCard({name,email}){
    return (
        <div className="card">
            <h1>{name}</h1>
            <p>Email : {email}</p>
        </div>
    )
}

export default ProfileCard;