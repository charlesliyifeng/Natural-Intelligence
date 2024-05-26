import Home from "./pages/Home";
import Forum from "./pages/Forum";
import Solution from "./pages/Solution";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ForumPageLayout from "./templates/ForumPageLayout";


import UserContext from "./contexts/UserContext";
import { User, newUser } from "./types/User";
import React, { useState } from "react";
import "./App.css";
import { Route, createBrowserRouter, RouterProvider, createRoutesFromElements } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { blue, orange } from "@mui/material/colors";

const theme = createTheme({
    palette: {
        primary: blue,
        secondary: orange,
    },
});

const App: React.FC = () => {
    const [user, setUser] = useState<User>(newUser());

    // fetch user from backend

    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/">
                <Route index element={<Home />} />
                <Route path="signin" element={<SignIn />} />
                <Route path="forum" element={<ForumPageLayout />}>
                    <Route index element={<Forum />} />
                </Route>
                <Route path="solution" element={<Solution />} />
                <Route path="signup" element={<SignUp />} />
            </Route>,
        ),
    );

    return (
        <div className="App">
            <ThemeProvider theme={theme}>
                <UserContext.Provider value={{ user, setUser }}>
                    <RouterProvider router={router} />
                </UserContext.Provider>
            </ThemeProvider>
        </div>
    );
};

export default App;
