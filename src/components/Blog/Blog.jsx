import React from "react";
import { FaBookmark } from "react-icons/fa";

const Blog = ({ blog, handleBookMark, handleAddMarkAsRead }) => {
  const {
    id,
    title,
    author_img,
    cover,
    author,
    posted_date,
    reading_time,
    hashtags,
  } = blog;
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img src={cover} alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="flex justify-around items-center">
            <img className="w-15" src={author_img} alt="" />
            <h2>{author}</h2>
            <FaBookmark onClick={() => handleBookMark(blog)} size={25} />
          </div>
          <h2 className="card-title">{title}</h2>

          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>

          <div className="flex my-4">
            {hashtags.map((hash, index) => (
              <button key={index} className="border-2 px-2 mr-2 rounded">
                {hash}
              </button>
            ))}
          </div>

          <div className="flex items-center card-actions justify-end">
            <p className="font-semibold">
              reading time : {reading_time} minutes
            </p>
            <button
              onClick={() => handleAddMarkAsRead(reading_time, id)}
              className="btn btn-primary"
            >
              mark as read
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
