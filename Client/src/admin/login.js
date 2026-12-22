import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const handleLogin = (event) => {
        event.preventDefault();
        navigate("/dashboard");
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h1>Admin Login</h1>
                <h2>Sign In</h2>
                <label>Email</label>
                <input type="email" placeholder="Enter your Email Address" required />
                <label>Password</label>
                <input type="password" placeholder="Enter your password" required />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
