"use client";
import { useState } from "react";
import { createAvatar } from "@dicebear/core";
import { adventurer } from "@dicebear/collection";
import { Eye, EyeOff } from "lucide-react"; // optional, Icons
import "@/styles/loginfenster.css";
import { useAuthContext } from "@/app/providers";
type LoginFensterProps = {
    loginfenster: boolean;
    onClose: () => void;
    setLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function LoginFenster({ loginfenster, onClose, setLoggedIn }: LoginFensterProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [signup, setSignup] = useState(false);
    const [avatar, setAvatar] = useState<string | null>(null);
    const [signupUsername, setSignupUsername] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupPassword, setSignupPassword] = useState("");
    const [error, setError] = useState("");
    const [passerror, setPassError] = useState("");
    const [loginError, setLoginError] = useState("");
    const [userisgiven, setUserisgiven] = useState("");
    const [showToast, setShowToast] = useState(false);
    const { user, loading, refreshUser } = useAuthContext();
    // innerhalb deiner Komponente:
    const [showPassword, setShowPassword] = useState(false);
    function validateEmail(email: string) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    function validatePassword(password: string) {
        return password.length >= 6;
    }
    if (!loginfenster) return null;
    async function handleSignup() {
        if (!validateEmail(signupEmail)) {
            setError("Please enter a valid email address!");
            return;
        }
        if (!validatePassword(signupPassword)) {
            setPassError("At least 6 characters long!");
            return;
        }

        setError("");
        setPassError("");

        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: signupUsername.toLowerCase(),
                email: signupEmail.toLowerCase(),
                password: signupPassword,
                avatar: avatar ?? "Sarah",
            }),
        });

        const data = await res.json();

        if (res.ok) {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
            setSignup(false); // zurück zum Login-Fenster
        } else {
            setUserisgiven(data.error || "Something went wrong. Please try again.");
        }
    }

    async function handleLogin() {
        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: username.toLowerCase(),
                password: password
            }),
        });

        const data = await res.json();
        if (res.ok) {
            refreshUser();
            onClose();
            setLoggedIn(true);
            setTimeout(() =>setLoggedIn(false),2000)
        } else {
            setLoginError(data.error);
        }
    }
    // Beispiel: Seeds für 6 feste Avatare
    const presetSeeds = ["Sarah", "Easton", "Ryker", "Eden", "Oliver", "Mason", "Caleb", "Brooklynn", "Sara"];

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter") {
            if (signup) {
                handleSignup();
            } else {
                handleLogin();
            }
        }
    };
    return (
        <div
            className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
            onKeyDown={handleKeyDown}
            tabIndex={0}
        >
            {!signup ? (
                // ------------------ LOGIN ------------------
                <div className="p-6 bg-[#111] text-white rounded-2xl shadow-2xl w-80 relative animate-fadeIn">
                    <button
                        onClick={() => {
                            onClose();
                            setSignup(false);
                            setLoginError("");
                            setUsername("");
                            setPassword("");
                            setSignupUsername("");
                            setSignupEmail("");
                            setSignupPassword("");
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-white cursor-pointer"
                    >
                        ✕
                    </button>

                    <h2 className="text-2xl font-bold mb-6 text-center text-[goldenrod]">
                        Login
                    </h2>

                    {/* Username */}
                    <div className="mb-4">
                        <label className="block text-sm mb-1 text-gray-300">Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            maxLength={50}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] text-white outline-none focus:ring-2 focus:ring-[darkgoldenrod] placeholder-gray-500 text-sm"
                        />
                    </div>
                    {/* Password */}
                    <label className="block text-sm mb-1 text-gray-300">Password</label>
                    <div className="mb-6 relative">
                        <div className="relative flex items-center">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                maxLength={50}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] text-white outline-none focus:ring-2 focus:ring-[darkgoldenrod] placeholder-gray-500 pr-10 text-sm"
                                autoComplete="new-password"
                            />
                            {/* Toggle-Button */}
                            <button
                                type="button"
                                onClick={() => setShowPassword((s) => !s)}
                                aria-pressed={showPassword}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-300 hover:text-white"
                            >
                                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                            </button>
                        </div>

                        {loginError && (
                            <p className="mt-2 text-sm text-red-500 bg-red-900/30 px-2 py-1 rounded-md">
                                {loginError}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-3 mb-4">
                        <button
                            onClick={() => handleLogin()}
                            className="flex-1 bg-[goldenrod] hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold shadow-md cursor-pointer"
                        >
                            Login
                        </button>
                        <button
                            onClick={() => {
                                onClose()
                                setLoginError("");
                                setSignup(false);
                                setUsername("");
                                setPassword("");
                                setSignupUsername("");
                                setSignupEmail("");
                                setSignupPassword("");
                                setLoginError("");
                            }}
                            className="flex-1 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold cursor-pointer"
                        >
                            Cancel
                        </button>
                    </div>

                    <p className="text-center text-sm text-gray-400">
                        Don’t have an account?{" "}
                        <button
                            onClick={() => {
                                setSignup(true);
                                setLoginError("");
                                setUsername("");
                                setPassword("");
                            }}
                            className="text-[goldenrod] font-semibold hover:underline cursor-pointer"
                        >
                            Sign Up
                        </button>
                    </p>
                </div>
            ) : (
                // ------------------ SIGNUP ------------------
                <div className="p-6 bg-[#111] text-white rounded-2xl shadow-2xl w-80 relative animate-fadeIn">
                    <button
                        onClick={() => {
                            onClose();
                            setSignup(false);
                            setUsername("");
                            setPassword("");
                            setSignupUsername("");
                            setSignupEmail("");
                            setSignupPassword("");
                            setLoginError("");
                        }}
                        className="absolute top-3 right-3 text-gray-400 hover:text-white cursor-pointer"
                    >
                        ✕
                    </button>

                    <h2 className="text-2xl font-bold mb-6 text-center text-[goldenrod]">
                        Sign Up
                    </h2>

                    {/* Preset Avatars (DiceBear) */}
                    <div className="flex flex-col items-center mb-6">
                        <p className="text-xs text-gray-400 mb-3">Choose your avatar</p>
                        <div className="grid grid-cols-3 gap-3">
                            {presetSeeds.map((seed, idx) => {
                                return (
                                    <div
                                        key={idx}
                                        className={`w-16 h-16 rounded-full cursor-pointer transition ${avatar === seed
                                            ? "ring-2 ring-[goldenrod]"
                                            : "hover:ring-2 hover:ring-gray-500"
                                            }`}
                                        onClick={() => setAvatar(seed)}
                                        dangerouslySetInnerHTML={{ __html: createAvatar(adventurer, { seed, size: 70 }).toString() }}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {/* Username */}
                    <div className="mb-4">
                        <label className="block text-sm mb-1 text-gray-300">Username</label>
                        <input
                            type="text"
                            placeholder="Choose a username"
                            value={signupUsername}
                            maxLength={50}
                            onChange={(e) => setSignupUsername(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] text-white outline-none focus:ring-2 focus:ring-[darkgoldenrod] placeholder-gray-500 text-sm"
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-sm mb-1 text-gray-300">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={signupEmail}
                            maxLength={50}
                            onChange={(e) => setSignupEmail(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] text-white outline-none focus:ring-2 focus:ring-[darkgoldenrod] placeholder-gray-500 text-sm"
                        />
                        {error && (
                            <p className="mt-2 text-sm text-red-500 bg-red-900/30 px-2 py-1 rounded-md">
                                {error}
                            </p>
                        )}
                    </div>
                    <label className="block text-sm mb-1 text-gray-300">Password</label>
                    {/* Password */}
                    <div className="mb-6 relative">
                        <div className="relative flex items-center">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                value={signupPassword}
                                maxLength={50}
                                onChange={(e) => setSignupPassword(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-[#1a1a1a] text-white outline-none focus:ring-2 focus:ring-[darkgoldenrod] placeholder-gray-500 pr-10 text-sm"
                                autoComplete="new-password"
                            />
                            {/* Toggle-Button rechts im Feld */}
                            <button
                                type="button"
                                onClick={() => setShowPassword((s) => !s)}
                                aria-pressed={showPassword}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-300 hover:text-white"
                            >
                                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                            </button>
                        </div>

                        {passerror && (
                            <p className="mt-2 text-sm text-red-500 bg-red-900/30 px-2 py-1 rounded-md">
                                {passerror}
                            </p>
                        )}
                    </div>

                    <button onClick={() => {
                        handleSignup();
                        // setSignupUsername("");
                        // setSignupEmail("");
                        // setSignupPassword("");
                        setLoginError("");
                    }}
                        className="w-full bg-[goldenrod] hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold shadow-md cursor-pointer">
                        Sign Up
                    </button>

                    {userisgiven && (
                        <p className="text-red-500 text-sm font-medium mt-2">{userisgiven}</p>
                    )}
                    <p className="text-center text-sm text-gray-400 mt-4">
                        Already have an account?{" "}
                        <button
                            onClick={() => {
                                setSignup(false);
                                setLoginError("");
                                setSignupUsername("");
                                setSignupEmail("");
                                setSignupPassword("");
                                setUserisgiven("");
                                setPassError("");
                                setError("");
                            }}
                            className="text-[goldenrod] font-semibold hover:underline cursor-pointer"
                        >
                            Login
                        </button>
                    </p>
                </div>
            )}
            {showToast && (
                <div className="fixed bottom-4 left-4 bg-yellow-500 text-black px-4 py-2 rounded-lg shadow-lg animate-fade-in" style={{ zIndex: 5000 }}>
                    Signup completed successfully!
                </div>
            )}
        </div>
    );
}
