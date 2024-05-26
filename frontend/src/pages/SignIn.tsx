import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const SignIn: React.FC = () => {
    const navigate = useNavigate();
    const [nusId, setNusId] = useState("");
    const [password, setPassword] = useState("");

    const handleSignInClick = () => {
        //Navigate to the home page after sign-in
        navigate("/");
    };

    const handleSignUpClick = () => {
        navigate("/signup");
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
                Sign In
            </Typography>
            <Box display="flex" flexDirection="column" gap={2} width="300px">
                <TextField
                    label="NUS ID"
                    variant="outlined"
                    fullWidth
                    value={nusId}
                    onChange={(e) => setNusId(e.target.value)}
                />
                <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <Button variant="contained" color="primary" onClick={handleSignInClick}>
                    Sign In
                </Button>
                <Button variant="contained" color="primary" onClick={handleSignUpClick}>
                    Sign Up
                </Button>
            </Box>
        </Box>
    );
};

export default SignIn;
