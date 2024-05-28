import UserContext from "../contexts/UserContext";
import { createUser, signinUser } from "../lib/api/user";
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
    const [confirmPassword, setConfirmPassword] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");

    const handleSignUp = async () => {
        /*
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        */
        try {
            await createUser({ email, username, password });
            const user = await signinUser({ email, password });
            setUser(user);
            navigate("/");
        } catch (err) {
            setError("Failed to sign up, please try again.");
        }
    };

    const handleGoBackHome = () => {
        navigate("/");
    };

    return (
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100vh">
            <Typography variant="h4" marginBottom={3}>
                Sign Up
            </Typography>
            {error && (
                <Typography color="error" marginBottom={3}>
                    {error}
                </Typography>
            )}
            <TextField
                label="Username"
                variant="outlined"
                fullWidth
                margin="normal"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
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
                label="Confirm Password"
                variant="outlined"
                type="password"
                fullWidth
                margin="normal"
                value={confirmPassword}
                onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (password !== e.target.value) {
                        setError("Passwords do not match.");
                    }
                }}
            />
            <Button
                variant="contained"
                color="primary"
                endIcon={<SendIcon />}
                onClick={handleSignUp}
                sx={{ marginTop: 2 }}
                disabled={!email || !username || !password || password !== confirmPassword}
            >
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
