import UserContext from "../contexts/UserContext";
import React, { useState, useContext } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import HomeIcon from "@mui/icons-material/Home";
import { useNavigate } from "react-router-dom";

const SignUp: React.FC = () => {
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const handleSignUp = () => {
        // sign-up stuff from backend (to be update)
        const user = { id: 1, username: name };
        setUser(user);
        navigate("/SignIn");
    };

    const handleGoBackHome = () => {
        navigate("/");
    };

    return (
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100vh">
            <Typography variant="h4" marginBottom={3}>
                Sign Up
            </Typography>
            <TextField
                label="Name"
                variant="outlined"
                fullWidth
                margin="normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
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
            <TextField
                label="Password"
                variant="outlined"
                type="password"
                fullWidth
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <Button variant="contained" color="primary" endIcon={<SendIcon />} onClick={handleSignUp}>
                Sign Up
            </Button>
            <Button
                variant="outlined"
                color="secondary"
                endIcon={<HomeIcon />}
                onClick={handleGoBackHome}
                sx={{ marginTop: 2 }}
            >
                Home
            </Button>
        </Box>
    );
};

export default SignUp;
