import axios from "axios";

// sendRegisterDate

export const sendRegisterDate = async (userDate) => {
  try {
    let { data } = await axios.post(
      `https://linked-posts.routemisr.com/users/signup`,
      userDate
    );
    // console.log(data);
    return data;
  } catch (error) {
    console.log(error.response.data.error);
    return error.response.data;
  }
};

// LOgin
export const sendLoginDate = async (userDate) => {
  try {
    let { data } = await axios.post(
      `https://linked-posts.routemisr.com/users/signin`,
      userDate
    );
    // console.log(data);
    return data;
  } catch (error) {
    console.log(error.response.data.error);
    return error.response.data;
  }
};

// Get User Data

export const getUserDataApi = async () => {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/users/profile-data`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    // console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
};
