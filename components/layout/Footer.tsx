import React from "react";

const Footer = () => {
	return (
		<footer className="w-full text-center py-6 bg-gray-200 mt-10 text-gray-700">
			© {new Date().getFullYear()} Eemage. All rights reserved.
		</footer>
	);
};

export default Footer;
