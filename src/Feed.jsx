import React from "react";
import Stories from "./Stories";
import Posts from "./Posts";

function Feed() {
  return (
    <div>
      <div>
        <div>
          <Stories />
        </div>
      </div>
      <div className="mt-3">
        <Posts />
      </div>
    </div>
  );
}

export default Feed;
