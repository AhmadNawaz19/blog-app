import NavBar from "../../../component/navbar/Navbar";
import "./style.css";
export default function Page() {
    
  const users = new Array(20).fill("user");
  const arr = [];
  for (let i = 0; i < users.length; i += 3) {
    arr.push(users.slice(i, i + 3));
  }

  return (
      <div className="channelMain">
      <NavBar />
        {arr.map((user, idx) => {
          return <div className="userArr" key={idx}>
              {user.map((_, i) => {
                return <div className="searchUser" key={i}>
                  <div className="profile"></div>
                  <div className="name">
                    <h3>user Channel</h3>
                  </div>
                </div>;
              })}
            </div>
        })}
      </div>
  );
}
