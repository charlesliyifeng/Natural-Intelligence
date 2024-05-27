// src/pages/SignUp.tsx

import UserContext from "../contexts/UserContext";
import { UserDetails, newUserDetails } from "../types/User";
import React, { useState, useContext } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const SignUp: React.FC = () => {
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);
    const [userDetails, setUserDetails] = useState<UserDetails>(newUserDetails());

    const handleSignUpClick = () => {
        // ...
        setUser({ id: userDetails.id, username: userDetails.name });
        navigate("/signin");
    };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            paddingTop={10}
        >
            <Typography
                variant="h4"
                marginBottom={3}
                sx={{
                    fontFamily: "Georgia",
                    fontWeight: "bold",
                    fontStyle: "italic",
                    color: "#0979CC",
                }}
            >
                Sign Up
            </Typography>
            <Box display="flex" flexDirection="column" gap={2} width="300px">
                <TextField
                    label="Name"
                    variant="outlined"
                    fullWidth
                    value={userDetails.name}
                    onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                />
                <TextField
                    label="Email"
                    variant="outlined"
                    fullWidth
                    value={userDetails.email}
                    onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                />
                <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    value={userDetails.password}
                    onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
                />
                <Button variant="contained" color="primary" onClick={handleSignUpClick}>
                    Sign Up
                </Button>
            </Box>
        </Box>
    );
};

export default SignUp;
