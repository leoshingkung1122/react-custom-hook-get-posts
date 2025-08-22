import { useState, useEffect } from "react";
import axios from "axios";

export const useBlogPosts = () => {
  const [posts, setPosts] = useState([]);
  const [isError, setIsError] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getPosts = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        const results = await axios("http://localhost:4000/posts");
        setPosts(results.data.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
      }
    };
    getPosts();
  }, []);
  return { posts, isLoading, isError };
};
