import React, { useContext, useState } from "react";
import UserCard from '../components/UserCard/UserCard';
import useDebounce from '../hooks/useDebounce';
import './UsersPage.css'
import { UserContext } from "../contexts/UserContext";

export default function UsersPage() {
    const {users, loading, error} = useContext(UserContext);
    const [search, setSearch] = useState("");

    const debouncedSearch = useDebounce(search, 500);

    const filteredUsers = users.filter((user) => {
        const firstName = user.firstName.toLowerCase();
        const lastName = user.lastName.toLowerCase();
        const query = debouncedSearch.toLowerCase();

        return firstName.includes(query) || lastName.includes(query);
    });

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }


    // if (users.length === 0) {
    //     return <div>No users found.</div>;
    // }


    
  
  
    
    return (
        <div className="users-page">
            <h1 className="users-page__title">Users</h1>

            <div className="users-page__search-container">
                <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="users-page__search"/>
            </div>

            {filteredUsers.length === 0 ? (
                <div className="users-page__empty">No users match your search.</div>
            ) : (
            <div className='users-page__container'>
                {filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
            )}


        </div>
    )
}
