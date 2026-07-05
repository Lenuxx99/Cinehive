"use client";
import { useState } from "react";
import Footer from "@/components/footer";
type Coin = {
    name: string;
    symbol: string;
    address: string;
    preferred?: boolean;
    logo: string;
};

const coins: Coin[] = [
    {
        name: "Monero",
        symbol: "XMR",
        address: "84KSKCqJwdcjBwYRoRJer8Td1vxkQcxb8X9pH24Fv1WiYDGv4xiiyfxQuPMmj6VCRCCFvk2AiT6e8GWVa4swq61d51zFez8",
        preferred: true,
        logo: "/logos/xmr.png",
    },
    {
        name: "Bitcoin",
        symbol: "BTC",
        address: "bc1qvz90fsrarhkt70kt4ngnqrrchphnfpja366u5m",
        logo: "/logos/btc.png",
    },
    {
        name: "Dogecoin",
        symbol: "DOGE",
        address: "DAMKXUYHBUs1dHvAmgUB2Guu2CHPBq1ViK",
        logo: "/logos/doge.png",
    },
    {
        name: "Litecoin",
        symbol: "LTC",
        address: "ltc1qnzs0wl8t4yaslu0y05jn8em8qq38n2e3pw3j2m",
        logo: "/logos/ltc.png",
    },
];

export default function CryptoDonationPage() {
    const [selected, setSelected] = useState<Coin | null>(null);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert("Address copied to clipboard ✅");
    };

    return (
        <div>
            <main className="bg-black text-yellow-400 min-h-screen py-12 px-6">
                <div className="max-w-2xl mx-auto text-center">
                    <h1 className="text-2xl font-bold mb-8">
                        Choose a payment method to tip{" "}
                        <span className="text-yellow-300">CineHive</span>:
                    </h1>

                    {/* Auswahl Buttons */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {coins.map((coin) => (
                            <button
                                key={coin.symbol}
                                onClick={() => setSelected(coin)}
                                className={`p-4 rounded-lg border-2 flex flex-col items-center transition cursor-pointer ${selected?.symbol === coin.symbol
                                    ? "border-yellow-400 bg-neutral-800"
                                    : "border-neutral-600 bg-neutral-900 hover:border-yellow-300"
                                    }`}
                            >
                                <img
                                    src={coin.logo}
                                    alt={coin.name}
                                    className="w-10 h-10 mb-2 rounded-full"
                                />
                                <div className="text-lg font-semibold">{coin.name}</div>
                                {coin.preferred && (
                                    <span className="text-xs text-yellow-300 mt-1">Preferred</span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Adresse + QR-Code */}
                    {selected && (
                        <div className="bg-neutral-900 p-6 rounded-lg shadow-lg">
                            <h2 className="text-xl font-bold mb-4">
                                Send {selected.name} ({selected.symbol})
                            </h2>

                            <div className="flex items-center justify-center gap-2 mb-4">
                                <p className="text-gray-300 break-all">{selected.address}</p>
                                <button
                                    onClick={() => copyToClipboard(selected.address)}
                                    className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-300 cursor-pointer"
                                >
                                    Copy
                                </button>
                            </div>

                            {/* QR Code */}
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?data=${selected.address}&size=200x200`}
                                alt={`${selected.name} QR`}
                                className="mx-auto"
                            />

                            {/* Hinweis für Monero */}
                            {selected.symbol === "XMR" && (
                                <p className="mt-4 text-xs text-red-400">
                                    ⚠️ Trust Wallet does not support Monero (XMR). Please use Cake
                                    Wallet instead.
                                </p>
                            )}
                        </div>
                    )}

                    <p className="mt-10 text-gray-500 text-sm">
                        🔒 Your donation is processed securely. For maximum privacy, we
                        recommend using Monero (XMR).
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
