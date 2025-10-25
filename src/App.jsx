import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Blogs from "./components/Blogs/Blogs";

function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [times, setTimes] = useState(0);

  const handleBookMark = (blog) => {
    console.log("bookmark clicked ", blog);
    const existing = bookmarks.find((b) => b.id === blog.id);

    if (existing) {
      return alert("blog is already have");
    } else {
      const newBookmarks = [...bookmarks, blog];
      setBookmarks(newBookmarks);
    }
  };

  const handleAddMarkAsRead = (time, id) => {
    // console.log("time added ", time, id);
    const totalTimes = times + time;
    setTimes(totalTimes);
    handleRemoveBookMark(id);
  };

  const handleRemoveBookMark = (id) => {
    const remainingBookMark = bookmarks.filter((mark) => mark.id !== id);
    setBookmarks(remainingBookMark);
  };

  return (
    <>
      <Navbar></Navbar>

      <div className="main-container flex">
        <div className="left-container w-[70%] text-center">
          <Blogs
            handleBookMark={handleBookMark}
            handleAddMarkAsRead={handleAddMarkAsRead}
          ></Blogs>
        </div>

        <div className="right-container w-[30%]  text-center">
          <h2 className="font-semibold">Total Reading Time : {times}</h2>
          <h2 className="font-semibold">Bookmark Count : {bookmarks.length}</h2>

          {/* bookmark here  */}
          {bookmarks.map((bookmark) => (
            <ol className="bg-amber-500 rounded-2xl p-2 mb-2" key={bookmark.id}>
              {bookmark.title}
            </ol>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
