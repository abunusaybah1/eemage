import { ButtonProps } from "@/interfaces";
import React from "react";

const Button: React.FC<ButtonProps> = ({ className, action, content }) => {
	return (
		<button
			onClick={action}
			className={`px-4 py-3 bg-blue-600 text-white rounded-lg font-medium 
				hover:bg-blue-700 transition-all ${className}`}>
			{content}
		</button>
	);
};

export default Button;
