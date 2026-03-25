import React, { useState } from 'react'
import './UserCard.css'
export default function UserCard({user}) {

    return (
        <div className="user-card">
            <img className="user-card__image" src={user.image} alt={user.firstName} />

            <h2 className="user-card__name">
                {user.firstName} {user.lastName}
            </h2>

            <p className="user-card__info">Возраст: {user.age}</p>
            <p className="user-card__info">Email: {user.email}</p>
            <p className="user-card__info">Phone: {user.phone}</p>
            <p className="user-card__info">Birth Date: {user.birthDate}</p>
        </div>
    )
}



