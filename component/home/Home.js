"use client";
import Sidebar from "../sideBar/Sidebar";
import "./style.css";

export default function Home() {
  const videos = new Array(20).fill("video");
  const arr = [];
  for (let i = 0; i < videos.length; i += 4) {
    arr.push(videos.slice(i, i + 4));
  }

  return (
    <div className="home">
      <Sidebar />
      <div className="content">
        {arr.map((video, idx) => {
          return (
            <div key={idx} className="videoRow">
              {video.map((_, i) => {
                return <div key={i} className="video">
                  <div className="vidoeCont"></div>
                  <div className="Profiel">
                    <div className="profileImg"></div>
                    <h5 className="userName">userNmae</h5>
                  </div>
                </div>;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
