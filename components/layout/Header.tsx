import React from "react";
import Link from "next/link";

const Header = () => {
	return (
		<header className="w-full bg-white shadow px-6 py-4 flex items-center justify-between">
			<h2 className="text-2xl font-bold text-blue-600">Eemage</h2>

			<nav className="flex gap-6 text-gray-700">
				<Link href="/" className="hover:text-blue-600">
					Home
				</Link>
				<Link href="/about" className="hover:text-blue-600">
					About
				</Link>
				<Link href="/contact" className="hover:text-blue-600">
					Contact
				</Link>
			</nav>
		</header>
	);
};

export default Header;
