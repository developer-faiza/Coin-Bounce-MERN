import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_INTERNAL_API_PATH,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const login = async data => {
  let response;
  try {
    response = await api.post('/login', data);
  } catch (error) {
    return error;
  }
  return response;
};

export const signup = async data => {
  let response;
  try {
    response = await api.post('/register', data);
  } catch (error) {
    return error;
  }
  return response;
};
export const signout = async () => {
  let response;
  try {
    response = await api.post('/logout');
  } catch (error) {
    return error;
  }
  return response;
};

export const getAllBlogs = async () => {
  let response;
  try {
    response = await api.get('/blog/all');
  } catch (error) {
    return error;
  }
  return response;
};

export const submitBlog = async data => {
  let response;
  try {
    response = await api.post('/blog', data);
  } catch (error) {
    return error;
  }
  return response;
};

export const getBlogById = async id => {
  let response;
  try {
    response = await api.get(`/blog/${id}`);
  } catch (error) {
    return error;
  }
  return response;
};

export const getCommentById = async id => {
  let response;
  try {
    response = await api.get(`/comment/${id}`, {
      validationStatus: false
    });
  } catch (error) {
    return error;
  }
  return response;
};

export const postComment = async data => {
  let response;
  try {
    response = await api.post('/comment', data);
  } catch (error) {
    return error;
  }
  return response;
};

export const deleteBlog = async id => {
  let response;
  try {
    response = await api.delete(`/blog/${id}`);
  } catch (error) {
    return error;
  }
  return response;
};

export const updateBlog = async data => {
  let response;
  try {
    response = await api.put('/blog', data);
  } catch (error) {
    return error;
  }
  return response;
};
api.interceptors.response.use(
  response => response,

  async error => {
    const originalReq = error.config;

    if (error.response?.status === 401 && !originalReq?._isRetry) {
      originalReq._isRetry = true;

      try {
        await axios.get(`${process.env.REACT_APP_INTERNAL_API_PATH}/refresh`, {
          withCredentials: true
        });

        return api.request(originalReq);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
