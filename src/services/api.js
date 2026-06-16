const BASE_URL = "https://dummyjson.com/posts";

export const getPosts = async (limit, skip) => {
  const response = await fetch(
    `${BASE_URL}?limit=${limit}&skip=${skip}`
  );

  return response.json();
};

export const searchPosts = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search?q=${query}`
  );

  return response.json();
};

export const getTags = async () => {
  const response = await fetch(
    `${BASE_URL}/tag-list`
  );

  return response.json();
};

export const getPostsByTag = async (tag) => {
  const response = await fetch(
    `${BASE_URL}/tag/${tag}`
  );

  return response.json();
};