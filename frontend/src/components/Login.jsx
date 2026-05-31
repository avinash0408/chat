import { useState } from "react";
import { login, register } from "../services/api";

export default function Login({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            let response;
            if (isRegister) {
                response = await register(username, email, password);
            } else {
                response = await login(username, password);
            }
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("username", response.data.username);
            onLogin(response.data.username);
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };
    return (
        <div style={{ maxWidth: 400, margin: "100px auto", padding: 20 }}>
            <h2>{isRegister ? "Register" : "Login"}</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <input placeholder="Username" value={username}
                        onChange={e => setUsername(e.target.value)} required />
                </div>
                {isRegister && (
                    <div>
                        <input placeholder="Email" type="email" value={email}
                            onChange={e => setEmail(e.target.value)} required />
                    </div>
                )}
                <div>
                    <input placeholder="Password" type="password" value={password}
                        onChange={e => setPassword(e.target.value)} required />
                </div>
                <button type="submit">{isRegister ? "Register" : "Login"}</button>
            </form>
            <p onClick={() => setIsRegister(!isRegister)} style={{ cursor: "pointer", color: "blue" }}>
                {isRegister ? "Already have an account? Login" : "Don't have an account? Register"}
            </p>
        </div>
    );
}