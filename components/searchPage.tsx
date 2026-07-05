
"use client";

import { useState } from "react";
import Header from "@/components/header";
import "@/styles/searchList.css";
import SearchList from "@/components/searchList"
import Footer from "@/components/footer"
import Loginfenster from "@/components/loginfenster";
export default function SearchPage_({ userinput }: { userinput: string }) {
    const [loginFenster, setLoginFenster] = useState(false);
    const [loggedIn, setLoggedIn] = useState(false);
    const onClose = () => {
        setLoginFenster(false);
    };
    return (
        <div className="bg-[#111]">
            <Header setLoginFenster={setLoginFenster} />
            <Loginfenster loginfenster={loginFenster} onClose={onClose} setLoggedIn={setLoggedIn} />
            {loggedIn && (
                <div className="fixed bottom-4 left-4 bg-yellow-500 text-black px-4 py-2 rounded-lg shadow-lg animate-fade-in" style={{ zIndex: 5000 }}>
                    Login successfully!
                </div>
            )}
            <SearchList userInput={userinput} />
            <Footer />
        </div>
    )
}