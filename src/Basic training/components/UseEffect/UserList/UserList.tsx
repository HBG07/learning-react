import { useEffect, useState } from "react";
import { User } from "./types";

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  /**
   * Ejecuta algo dentro de nuestro componente.
   * Normalmente es una llamada a API.
   */
  useEffect(() => {
    /**
     * El fetch recibe una respuesta que es convertida a JSON,
     * después esta data es la que se puede asignar.
     */
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Error");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-blue-200">Loading ...</p>;
  if (error !== "")
    return <p className="text-red-200">We have an error: {error}</p>;

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((user: User) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
