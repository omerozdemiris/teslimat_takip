import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Depo Takip Sistemi
                    </h1>
                    <p className="text-gray-600">
                        Şoförler için teslimat yönetim platformu
                    </p>
                </div>

                <div className="space-y-4">
                    <Link
                        to="/register"
                        className="w-full bg-black text-white py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center font-medium"
                    >
                        Kayıt Ol
                    </Link>

                    <Link
                        to="/login"
                        className="w-full bg-gray-200 text-gray-900 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center font-medium"
                    >
                        Giriş Yap
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
