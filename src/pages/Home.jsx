import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";
import PostModal from "../components/PostModal";
import Loader from "../components/Loader";

import {
  getPosts,
  searchPosts,
  getTags,
  getPostsByTag,
} from "../services/api";

function Home() {
  const [posts, setPosts] =
    useState([]);
  const [tags, setTags] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [
    selectedTag,
    setSelectedTag,
  ] = useState("");

  const [sort, setSort] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [loading, setLoading] =
    useState(false);

  const [
    selectedPost,
    setSelectedPost,
  ] = useState(null);

  const [dark, setDark] =
    useState(false);

  const limit = 10;
  const totalPages = 15;

  const fetchData = async () => {
    setLoading(true);

    const skip =
      (page - 1) * limit;

    const data =
      await getPosts(
        limit,
        skip
      );

    setPosts(data.posts);

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  useEffect(() => {
    const loadTags =
      async () => {
        const data =
          await getTags();

        setTags(data);
      };

    loadTags();
  }, []);

  useEffect(() => {
    const timer =
      setTimeout(async () => {
        if (
          search.trim() === ""
        ) {
          fetchData();
        } else {
          setLoading(true);

          const data =
            await searchPosts(
              search
            );

          setPosts(data.posts);

          setLoading(false);
        }
      }, 500);

    return () =>
      clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const loadPosts =
      async () => {
        if (
          selectedTag === ""
        ) {
          fetchData();
        } else {
          setLoading(true);

          const data =
            await getPostsByTag(
              selectedTag
            );

          setPosts(data.posts);

          setLoading(false);
        }
      };

    loadPosts();
  }, [selectedTag]);

  useEffect(() => {
    let sorted = [...posts];

    if (sort === "views") {
      sorted.sort(
        (a, b) =>
          b.views - a.views
      );
    }

    if (sort === "likes") {
      sorted.sort(
        (a, b) =>
          b.reactions.likes -
          a.reactions.likes
      );
    }

    setPosts(sorted);
  }, [sort]);

  return (
        <div className={`app ${dark ? "dark" : ""}`}>
          <button
            className="theme-btn"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀️" : "🌙"}
          </button>
      
          <div className="container">
            <h1>Posts Explorer</h1>
      
            <SearchBar
              search={search}
              setSearch={setSearch}
            />
      
            <FilterBar
              tags={tags}
              selectedTag={selectedTag}
              setSelectedTag={setSelectedTag}
              sort={sort}
              setSort={setSort}
            />
      
            {loading ? (
              <Loader />
            ) : (
              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    setSelectedPost={
                      setSelectedPost
                    }
                  />
                ))}
              </div>
            )}
      
            <Pagination
              page={page}
              setPage={setPage}
              totalPages={totalPages}
            />
      
            <PostModal
              post={selectedPost}
              onClose={() =>
                setSelectedPost(null)
              }
              dark={dark}
            />
          </div>
        </div>
      );
}

export default Home;