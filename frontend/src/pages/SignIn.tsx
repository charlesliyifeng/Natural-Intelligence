import UserContext from "../contexts/UserContext";
import React, { useState, useContext } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const SignIn: React.FC = () => {
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignIn = () => {
        // sign-in stufff to be updated
        const user = { id: 1, name: "Handsome" };
        setUser(user);
        navigate("/");
    };

    const handleSignUpNavigation = () => {
        navigate("/signup");
    };

    const handleGoBackHome = () => {
        navigate("/");
    };

    return (
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100vh">
            <Typography variant="h4" marginBottom={3}>
                Sign In
            </Typography>
            <TextField
                label="Email"
                variant="outlined"
                fullWidth
                margin="normal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
                label="Password"
                variant="outlined"
                type="password"
                fullWidth
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <Button variant="contained" color="primary" onClick={handleSignIn}>
                Sign In
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleSignUpNavigation} sx={{ marginTop: 2 }}>
                Sign Up now
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleGoBackHome} sx={{ marginTop: 2 }}>
                Home
            </Button>
        </Box>
    );
};

export default SignIn;
