import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import axiosInstance from "../helper/axiosInstance";

const initialState = {
  isLoggedIn: localStorage.getItem("isLoggedIn") || false,
  data: JSON.parse(localStorage.getItem("data")) || {},
  role: localStorage.getItem("role") || "",
};

export const createAccount = createAsyncThunk(
  "/auth/signup/request-otp",
  async (data, { rejectWithValue }) => {
    try {
      let res = axiosInstance.post("auth/signup/request-otp", data);

      await toast.promise(res, {
        loading: "Wait! Creating your account",
        success: (response) => response?.data?.message,
        error: (error) => error?.response?.data?.message || "Failed to create account",
      });

      res = await res;
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong" });
    }
  }
);


// function to handle enter otp
export const verifyOtp = createAsyncThunk("/auth/signup/verify-otp", async (data) => {
  try {
    let res = axiosInstance.post("auth/signup/verify-otp", data);

    toast.promise(res, {
      loading: "Wait! for sent otp",
      success: (data) => {
        return data?.data?.message;
      },
      error: "Failed to sent otp",
    });

    // getting response resolved here
    res = await res;
    return res.data;
  } catch (error) {
    toast.error(error?.response?.data?.message);
  }
});

// function to handle set password
export const signupPassword = createAsyncThunk("/auth/signup/set-password", async (data) => {
  try {
    let res = axiosInstance.post("auth/signup/set-password", data);

    toast.promise(res, {
      loading: "Wait! for signup",
      success: (data) => {
        return data?.data?.message;
      },
      error: "password not sent",
    });

    // getting response resolved here
    res = await res;
    return res.data;
  } catch (error) {
    toast.error(error?.response?.data?.message);
  }
});

// function to handle login
export const login = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
  try {
    let res = axiosInstance.post("/auth/login", data);

    await toast.promise(res, {
      loading: "Loading...",
      success: (response) => response?.data?.message || "Login successful",
      error: "Failed to log in",
    });

    res = await res; // Await the API response

    // Handle case when login fails (success: false)
    if (!res.data.success) {
      toast.error(res.data.message || "Login failed");
      return rejectWithValue(res.data);
    }

    return res.data;
  } catch (error) {
    toast.error(error.message || "Something went wrong");
    return rejectWithValue(error.response?.data || { message: error.message });
  }
});

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    let res = axiosInstance.post("/user/logout");

    await toast.promise(res, {
      loading: "Loading...",
      success: (data) => {
        return data?.data?.message;
      },
      error: "Failed to log out",
    });

    // getting response resolved here
    res = await res;
    return res.data;
  } catch (error) {
    toast.error(error.message);
  }
});




export const getUserData = createAsyncThunk("/user/details", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token"); // Get token from localStorage
    if (!token) {
      throw new Error("No token available");
    }

    const res = await axiosInstance.get("/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res?.data;
  } catch (error) {
    toast.error(error.message || "Failed to fetch user data");
    return rejectWithValue(error.response?.data || { message: error.message });
  }
});



const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // For user login
      .addCase(login.fulfilled, (state, action) => {
        const { user, token } = action.payload;

        localStorage.setItem("data", JSON.stringify(user));
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("role", user.role);
        localStorage.setItem("token", token); // Store token

        state.isLoggedIn = true;
        state.data = user;
        state.role = user.role;
      })
      // For user logout
      .addCase(logout.fulfilled, (state) => {
        localStorage.clear();
        state.isLoggedIn = false;
        state.data = {};
      })

      // For user details
      .addCase(getUserData.fulfilled, (state, action) => {
        const { user, token } = action.payload;

        localStorage.setItem("data", JSON.stringify(user));
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("role", user.role);

        if (token) {
          localStorage.setItem("token", token); // Update token if new one is provided
        }

        state.isLoggedIn = true;
        state.data = user;
        state.role = user.role;
      });
  },
});


export const {} = authSlice.actions;
export default authSlice.reducer;