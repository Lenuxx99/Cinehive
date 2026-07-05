// app/donation/page.tsx
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/footer";
export default function DonationPage() {
    return (
        <div>
            <main className="bg-black text-yellow-400 min-h-screen py-6 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header mit Logo */}
                <div className="flex items-center justify-center mb-8">
                    <Link
                        href="/"
                        className="flex items-center gap-1 p-3 text-2xl font-bold text-yellow-450"
                    >
                        <Image
                            src="/bee1.png"
                            alt="CineHive Logo"
                            width={40}
                            height={40}
                        />
                        <span>CineHive</span>
                    </Link>
                </div>

                {/* Titel */}
                <h1 className="text-3xl font-bold text-center mb-2">
                    Help Support CineHive
                </h1>
                <p className="text-gray-300 text-center mb-10">
                    Your donations help keep this project free and independent. We rely on
                    community support to cover server costs and development time.
                </p>

                {/* 2-Spalten Layout */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Left: Privacy Info */}
                    <div className="bg-neutral-900 rounded-lg p-6 shadow-lg">
                        <h2 className="text-xl font-bold mb-4">
                            🔒 Privacy-First Donations
                        </h2>
                        <p className="text-gray-300 mb-4">
                            While we now accept multiple cryptocurrencies for convenience, we
                            strongly recommend using Monero (XMR) for maximum privacy.
                        </p>
                        <ul className="space-y-2 text-gray-200">
                            <li>✅ Complete Financial Privacy (XMR only)</li>
                            <li>✅ Multiple Payment Options: XMR, BTC, LTC, DOGE</li>
                            <li>✅ Secure & Direct Transactions</li>
                        </ul>
                    </div>

                    {/* Right: Donate Box */}
                    <div className="bg-neutral-900 rounded-lg p-6 shadow-lg text-center">
                        <h2 className="text-xl font-bold mb-4">💳 Ready to Donate?</h2>
                        <p className="text-gray-300 mb-6">
                            Donate using: XMR, BTC, LTC, DOGE
                        </p>
                        <Link
                            href="/donation/crypto"
                            className="inline-block bg-yellow-400 text-black font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 hover:scale-105 transform transition duration-200"
                        >
                            DONATE WITH CRYPTO
                        </Link>

                        <div className="my-6 text-gray-400">OR</div>

                        <p className="text-gray-300 mb-4">Need a wallet first?</p>
                        <div className="flex justify-center space-x-4">
                            <a
                                href="https://cakewallet.com/"
                                target="_blank"
                                className="bg-gray-700 text-yellow-400 px-4 py-2 rounded hover:bg-gray-600"
                            >
                                CAKE WALLET
                            </a>
                            <a
                                href="https://trustwallet.com/"
                                target="_blank"
                                className="bg-gray-700 text-yellow-400 px-4 py-2 rounded hover:bg-gray-600"
                            >
                                TRUST WALLET
                            </a>
                        </div>

                        {/* Hinweis */}
                        <p className="text-xs text-red-400 mt-4">
                            ⚠️ Trust Wallet does not support Monero (XMR). 
                            Please use Cake Wallet if you want to donate privately with Monero.
                        </p>

                        <p className="text-xs text-gray-400 mt-2">
                            Your donation is processed securely. We never see your personal
                            wallet details. For maximum privacy, we recommend Monero (XMR).
                        </p>
                    </div>
                </div>

                {/* Steps Section */}
                <div className="bg-neutral-900 rounded-lg p-6 shadow-lg mt-10">
                    <h2 className="text-xl font-bold mb-6">
                        📌 How to Donate in 3 Simple Steps
                    </h2>
                    <ol className="list-decimal list-inside space-y-2 text-gray-200">
                        <li>Get a Crypto Wallet</li>
                        <li>Acquire Cryptocurrency</li>
                        <li>Send Donation to Our Wallet Address</li>
                    </ol>
                </div>
            </div>
           
        </main>
         <Footer />
        </div>

        
    );
}
