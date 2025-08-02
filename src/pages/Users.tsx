import axios from "axios";
import { useEffect, useState } from "react";
import { User } from "../components/UseEffect/UserList/types";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (response.data == null) throw new Error("Bad request");
        setUsers(response.data);
      })
      .catch((error: Error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  if (loading) return <p>Is loading ...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <ul>
      {users.map(({ id, username, email }: User) => (
        <li key={id}>
          {username}/{email}
        </li>
      ))}
    </ul>
  );
}

export default Users;