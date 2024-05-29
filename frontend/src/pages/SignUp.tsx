import UserContext from "../contexts/UserContext";
import { createUser, signinUser } from "../lib/api/user";
import React, { useState, useContext } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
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
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            sx={{ bgcolor: "#E9FAFF" }}
        >
            <Typography variant="h3" color="" marginBottom={2}>
                <b>Sign Up</b>
            </Typography>
            {error && (
                <Typography color="error" marginBottom={3}>
                    {error}
                </Typography>
            )}
            <Stack
                sx={{
                    width: "30ch",
                }}
            >
                <TextField
                    required
                    label="Username"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <TextField
                    required
                    label="Email"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                    required
                    label="Password"
                    variant="outlined"
                    type="password"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <TextField
                    required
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
            </Stack>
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
                variant="text"
                color="secondary"
                endIcon={<HomeIcon />}
                onClick={handleGoBackHome}
                size="large"
                sx={{ marginTop: 20 }}
            >
                Home
            </Button>
        </Box>
    );
};

export default SignUp;
