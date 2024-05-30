import UserContext from "../contexts/UserContext";
import { createUser, signinUser, checkEmailExists } from "../lib/api/user";
import React, { useState, useContext } from "react";
import { Box, Button, Stack, TextField, Typography, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import HomeIcon from "@mui/icons-material/Home";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

const SignUp: React.FC = () => {
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");

    const validatePassword = (password: string) => {
        const lengthValid = password.length >= 8;
        const hasLetters = /[a-zA-Z]/.test(password);
        const hasNumbers = /[0-9]/.test(password);
        return lengthValid && hasLetters && hasNumbers;
    };

    const handleSignUp = async () => {
        if (!validatePassword(password)) {
            setError("Password must be at least 8 characters long and include both letters and numbers.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            const emailExistance = await checkEmailExists(email);
            if (emailExistance) {
                setError("Email is already registered. Please use a different email to sign up.");
                return;
            }
            await createUser({ email, username, password });
            const user = await signinUser({ email, password });
            setUser(user);
            navigate("/SignIn");
        } catch (err) {
            setError("Failed to sign up, please try again.");
        }
    };

    const handleGoBackHome = () => {
        navigate("/");
    };

    const handleGoSignin = () => {
        navigate("/SignIn");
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
            <IconButton onClick={handleGoSignin} sx={{ position: "absolute", top: 20, left: 20 }}>
                <ArrowBackIcon />
            </IconButton>
            <Typography
                variant="h3"
                color=""
                marginBottom={2}
                sx={{
                    textShadow: `
                1px 1px 1px rgba(0, 0, 0, 0.1),
                2px 2px 2px rgba(0, 0, 0, 0.2),
                3px 3px 3px rgba(0, 0, 0, 0.3)`,
                }}
            >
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
                    onChange={(e) => {
                        setPassword(e.target.value);
                        if (!validatePassword(e.target.value)) {
                            setError(
                                "Password must be at least 8 characters long and include both letters and numbers.",
                            );
                        } else {
                            setError("");
                        }
                    }}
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
                        } else if (!validatePassword(password)) {
                            setError(
                                "Password must be at least 8 characters long and include at least 1 letter and 1 number.",
                            );
                        } else {
                            setError("");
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
