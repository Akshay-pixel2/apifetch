import React, { useState, useEffect } from 'react'
import axios from 'axios'


function UserDetails() {
    const [users, setUsers] = useState([]);

    async function getData() {
        const response = await axios.get("https://dummyjson.com/users");
        setUsers(response.data.users);


    }
    useEffect(() => {
        getData();
    }, []
    )
    const updatedData = users.filter((users)  => users.hair.type==="Wavy" );

    return (
        <>
            <div className="container mt-3">
                <div className="card">
                    <div className="card-header">
                        <h3>Table of Users</h3>
                    </div>
                    <div className="card-body">
                        <table className="table table-bordered table-responsive table-hover">
                            <thead>
                                <tr>
                                    <th>Id</th>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>Age</th>
                                    <th>Hair color</th>
                                    <th>Hair type</th>
                                </tr>
                            </thead>
     
                            <tbody>
                                {updatedData.map((user, index) => {
                                    return(
                                    <tr key={index}>
                                        <td>{user.id}</td>
                                        <td>{user.firstName}</td>
                                        <td>{user.lastName}</td>
                                        <td>{user.age}</td>
                                        <td>{user.hair.color}</td>
                                        <td>{user.hair.type}</td>
                                    </tr>
                                    )
                                }
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>



        </>
    )

}

export default UserDetails