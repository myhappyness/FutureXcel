import { useReducer } from "react";
import three from "../img/three.svg"; // SVG if needed for background or decoration
import { useNavigate } from "react-router-dom"; // add this

// ---------------- INITIAL STATE ----------------
const initialState = {
    mode: "login",             // "login" or "signup"
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    error: "",                 // for validation or backend errors
    serverResponse: "",        // store server success response
};

// ---------------- REDUCER ----------------
const reducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return { ...state, [action.field]: action.value }; // update input field
        case "SET_MODE":
            return { ...initialState, mode: action.mode };     // switch mode & reset form
        case "SET_ERROR":
            return { ...state, error: action.error };          // set error
        case "SERVER_RESPONSE":
            return { ...state, serverResponse: action.res };   // store server response
        case "RESET":
            return initialState;                               // reset all fields
        default:
            return state;
    }
};

// ---------------- VALIDATION ----------------
const validate = (state) => {
    if (state.mode === "login") {
        if (!state.email || !state.password) return "Email & password are required";
        return "";
    }

    // Signup validation
    if (!state.username.trim()) return "Username is required";
    if (state.username.length < 3) return "Username must be at least 3 characters";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(state.email)) return "Invalid email format";
    if (!/^(?=.*[A-Z])(?=.*\d).{6,}$/.test(state.password))
        return "Password must contain at least 1 uppercase letter & 1 number";
    if (state.password !== state.confirmPassword) return "Passwords do not match";

    return "";
};

// ---------------- COMPONENT ----------------
export default function Auth() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const navigate = useNavigate(); // useNavigate hook

    // Toggle between login & signup
    const toggleMode = () =>
        dispatch({ type: "SET_MODE", mode: state.mode === "login" ? "signup" : "login" });

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1️⃣ Validate fields first
        const error = validate(state);
        if (error) return dispatch({ type: "SET_ERROR", error });

        // 2️⃣ Prepare request body
        const reqBody =
            state.mode === "signup"
                ? { username: state.username, email: state.email, password: state.password }
                : { email: state.email, password: state.password };
        try {
            const res = await fetch(
                `${import.meta.env.VITE_BACKEND_URL + state.mode}`, // login or signup
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(reqBody),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                return dispatch({ type: "SET_ERROR", error: data.msg || "Something went wrong" });
            }

            // ------------------ LOGIN ------------------
            if (state.mode === "login") {
                // Store JWT in localStorage
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                navigate("/"); // redirect to index page
            }

            dispatch({ type: "RESET" });
            dispatch({ type: "SERVER_RESPONSE", res: data });
            console.log(data.msg || `${state.mode === "login" ? "Logged in" : "Signed up"} successfully`)
        } catch (err) {
            dispatch({ type: "SET_ERROR", error: "Network error" });
        }
    };

    return (
        <div className="w-full min-h-screen relative overflow-hidden bg-[#0a0f1f] sgv">

            {/* ---------------- HEADER ---------------- */}
            <header className="w-full px-8 py-4 flex justify-between items-center text-white backdrop-blur-md bg-black/30 border-b border-white/10">
                <h1 className="font-bold text-lg">Built by Shadow</h1>
            </header>

            {/* ---------------- MAIN PANEL ---------------- */}
            <div className="w-full flex items-center justify-center flex-1 px-6 py-12">
                <div className="relative w-full max-w-4xl h-[500px] rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden flex">

                    {/* ---------------- LEFT PANEL — FORM ---------------- */}
                    <form onSubmit={handleSubmit} className={`absolute top-0 left-0 w-1/2 h-full p-10 flex flex-col justify-center items-center transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${state.mode === "login" ? "translate-x-0" : "translate-x-full"}`}>
                        <h2 className="text-3xl font-semibold text-white mb-8 text-center">{state.mode === "login" ? "Welcome Back" : "Create Account"}</h2>

                        <div className="flex flex-col gap-4 w-full">
                            {state.mode === "signup" && (
                                <input type="text" placeholder="Full Name" value={state.username}
                                    onChange={(e) => dispatch({ type: "SET_FIELD", field: "username", value: e.target.value })}
                                    className="w-full px-3 py-2 bg-white/10 text-white rounded-md outline-none focus:bg-white/20 transition placeholder-gray-300"
                                />
                            )}
                            <input type="email" placeholder="Email" value={state.email}
                                onChange={(e) => dispatch({ type: "SET_FIELD", field: "email", value: e.target.value })}
                                className="w-full px-3 py-2 bg-white/10 text-white rounded-md outline-none focus:bg-white/20 transition placeholder-gray-300"
                            />
                            <input type="password" placeholder="Password" value={state.password}
                                onChange={(e) => dispatch({ type: "SET_FIELD", field: "password", value: e.target.value })}
                                className="w-full px-3 py-2 bg-white/10 text-white rounded-md outline-none focus:bg-white/20 transition placeholder-gray-300"
                            />
                            {state.mode === "signup" && (
                                <input type="password" placeholder="Confirm Password" value={state.confirmPassword}
                                    onChange={(e) => dispatch({
                                        type: "SET_FIELD",
                                        field: "confirmPassword",
                                        value: e.target.value,
                                    })
                                    }
                                    className="w-full px-3 py-2 bg-white/10 text-white rounded-md outline-none focus:bg-white/20 transition placeholder-gray-300"
                                />
                            )}
                        </div>

                        {state.error && <p className="text-red-400 mt-2">{state.error}</p>}

                        <button className="mt-8 w-full py-2 bg-gradient-to-r from-cyan-400 to-cyan-600 hover:opacity-90 text-white rounded-md shadow-lg transition">{state.mode === "login" ? "Login" : "Sign Up"}</button>
                    </form>

                    {/* ---------------- info page ---------------- */}
                    <div className={`absolute top-0 right-0 w-1/2 h-full flex flex-col justify-center items-center text-center px-8 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${state.mode === "login" ? "translate-x-0" : "-translate-x-full"}`}>
                        {/* <h2 className="text-4xl text-white font-bold mb-3">{state.mode === "login" ? "New Here?" : "Welcome Back!"}</h2> */}

                        {/* Profile Icon */}
                        <div className="w-30 h-30 mb-6 rounded-full flex items-center justify-center">
                            <svg width="217px" height="217px" viewBox="-2.4 -2.4 28.80 28.80" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000" strokeWidth="0.00024">
                                <path opacity="0.4" d="M12 22.01C17.5228 22.01 22 17.5329 22 12.01C22 6.48716 17.5228 2.01001 12 2.01001C6.47715 2.01001 2 6.48716 2 12.01C2 17.5329 6.47715 22.01 12 22.01Z" fill="#fafafa"></path>
                                <path d="M12 6.93994C9.93 6.93994 8.25 8.61994 8.25 10.6899C8.25 12.7199 9.84 14.3699 11.95 14.4299C11.98 14.4299 12.02 14.4299 12.04 14.4299C12.06 14.4299 12.09 14.4299 12.11 14.4299C12.12 14.4299 12.13 14.4299 12.13 14.4299C14.15 14.3599 15.74 12.7199 15.75 10.6899C15.75 8.61994 14.07 6.93994 12 6.93994Z" fill="#fafafa"></path>
                                <path d="M18.7807 19.36C17.0007 21 14.6207 22.01 12.0007 22.01C9.3807 22.01 7.0007 21 5.2207 19.36C5.4607 18.45 6.1107 17.62 7.0607 16.98C9.7907 15.16 14.2307 15.16 16.9407 16.98C17.9007 17.62 18.5407 18.45 18.7807 19.36Z" fill="#fafafa"></path>
                            </svg>
                        </div>

                        <p className="text-gray-300 mb-6 max-w-sm text-sm leading-relaxed">
                            {state.mode === "login"
                                ? "Create your account to explore all our powerful tools."
                                : "Log in to continue your journey with us."}
                        </p>
                        <button onClick={toggleMode} className="px-6 py-2 text-sm border border-white/40 bg-white/10 backdrop-blur-lg text-white rounded-md hover:bg-white/20 transition-all shadow-lg">{state.mode === "login" ? "Create Account" : "Login Instead"}</button>
                    </div>
                </div>
            </div>

            {/* ---------------- FOOTER ---------------- */}
            <footer className="w-full py-4 text-center text-gray-400 border-t border-white/10 backdrop-blur-md bg-black/20">
                Built by Shadow — All Rights Reserved
            </footer>
        </div>
    );
}
