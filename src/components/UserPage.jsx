
import { useEffect, useState } from "react";

const UserPage = () => {

    const [users, setUsers] = useState([]);

    const loadUser = async () => {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users`, {
            credentials: "include",
            method: "GET"
        })
        if (res.ok) {
            const data = await res.json();
            setUsers(data);
        } else {
            alert("No user data")
        }

    };

    useEffect(() => {
        loadUser();
    }, [])

    return (
        <div>
            {users.map((u) =>
                <div key={u._id}>{u.email}</div>
            )}
        </div>
    )
}

export default UserPage
