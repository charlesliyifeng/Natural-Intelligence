import Home from "./pages/Home";
import Solution from "./pages/Solution";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

import React from "react";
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
    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/">
                <Route index element={<Home />} />
                <Route path="signin" element={<SignIn />} />
                <Route path="solution" element={<Solution />} />
                <Route path="signup" element={<SignUp />} />
            </Route>,
        ),
    );

    return (
        <div className="App">
            <ThemeProvider theme={theme}>
                <RouterProvider router={router} />{" "}
            </ThemeProvider>
        </div>
    );
};

export default App;
