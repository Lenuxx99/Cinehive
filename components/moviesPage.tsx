"use client"
import PagesHeader from "@/components/header";
import { useState } from "react";
import Loginfenster from "./loginfenster";

export default function MoviesPage_() {
    const [loginFenster, setLoginFenster] = useState(false);
    const [loggedIn, setLoggedIn] = useState(false);
    const onClose = () => {
        setLoginFenster(false);
    };
    return (
        <div className="bg-[#111]">
            <PagesHeader setLoginFenster={setLoginFenster} />
            <Loginfenster loginfenster={loginFenster} onClose={onClose} setLoggedIn={setLoggedIn} />
            {loggedIn && (
                <div className="fixed bottom-4 left-4 bg-yellow-500 text-black px-4 py-2 rounded-lg shadow-lg animate-fade-in" style={{ zIndex: 5000 }}>
                    Login successfully!
                </div>
            )}
        </div>
    )
}