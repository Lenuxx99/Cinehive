"use client"
import '../styles/menuPage.css';
import Header from "@/components/header";
import Loginfenster from "@/components/loginfenster";
import { useState } from 'react';
export default function HomePage() {
    
    const [loginFenster, setLoginFenster] = useState(false);
    const [loggedIn, setLoggedIn] = useState(false);
    const onClose = () => {
        setLoginFenster(false);
    };

    return (
        <div style = {{backgroundColor : "#111"}}>
            <Header setLoginFenster={setLoginFenster} />
            <Loginfenster loginfenster={loginFenster} onClose={onClose} setLoggedIn={setLoggedIn} />
            {loggedIn && (
                <div className="fixed bottom-4 left-4 bg-yellow-500 text-black px-4 py-2 rounded-lg shadow-lg animate-fade-in" style={{ zIndex: 5000 }}>
                    Login successfully!
                </div>
            )}
        </div>
    );
}