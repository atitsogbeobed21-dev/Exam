
import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Step 2 and 3: a function load() that fetches the users
  function load() {
    setLoading(true);
    setError("");

    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong");
        setLoading(false);
      });
  }

  // Step 4: useEffect that calls load() one time
  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      {/* Step 1: Loading... */}
      {loading && <p>Loading...</p>}

      {/* Step 3: the error */}
      {error && <p role="alert">Something went wrong</p>}

      {/* Step 2: the list of names */}
      {!loading && !error && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}

      {/* Step 5: the Reload button */}
      <button onClick={load}>Reload</button>
    </div>
  );
}

export { UserList };

