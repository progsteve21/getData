import { useEffect, useState } from "react";
// import axios from "axios";

import axios from "axios";

const url = "https://api.github.com/users";

const FetchData = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await axios(url);
      const { data } = res;
      //   console.log(data);
      setUsers(data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const remove = (id) => {
    console.log(id);
    setUsers(users.filter((user) => user.id !== id));
  };

  if (isLoading) {
    return (
      <div className="container">
        <section>
          <div className="loading"></div>
        </section>
      </div>
    );
  }

  return (
    <div className="container">
      <section>
        <h3>github users</h3>
        <ul className="users">
          {users.map((user) => {
            const { id, login, avatar_url, html_url } = user;
            return (
              <li key={id}>
                <img src={avatar_url} alt={login} />
                <div>
                  <h5>{login}</h5>
                  <a href={html_url}>profile</a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default FetchData;
