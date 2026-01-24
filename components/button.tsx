import { cn } from "@/lib/utils";
import { forwardRef } from "react";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?:
		| "default"
		| "secondary"
		| "outline"
		| "ghost"
		| "destructive"
		| "icon";
	size?: "sm" | "md" | "lg";
	animated?: boolean;
	icon?: ReactNode;
	iconPosition?: "left" | "right";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant = "default",
			size = "md",
			animated = false,
			icon,
			iconPosition = "left",
			children,
			...props
		},
		ref,
	) => {
		const baseClasses =
			"inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

		const variants = {
			default:
				"bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100",
			secondary:
				"bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700",
			outline:
				"border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700",
			ghost:
				"text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800",
			destructive:
				"bg-red-500 text-white hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700",
			icon: "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800",
		};

		const sizes = {
			sm: variant === "icon" ? "p-1.5" : "px-3 py-1.5 text-sm",
			md: variant === "icon" ? "p-2" : "px-4 py-2 text-sm",
			lg: variant === "icon" ? "p-3" : "px-6 py-3 text-base",
		};

		const animations = animated
			? variant === "icon"
				? "transform transition-all duration-200 hover:scale-110 active:scale-95"
				: "transform transition-all duration-200 hover:scale-105 active:scale-95"
			: "";

		const content = () => {
			if (variant === "icon") return icon;

			if (!icon) return children;

			return iconPosition === "left" ? (
				<>
					<span className="mr-2">{icon}</span>
					{children}
				</>
			) : (
				<>
					{children}
					<span className="ml-2">{icon}</span>
				</>
			);
		};

		return (
			<button
				ref={ref}
				className={cn(
					baseClasses,
					variants[variant],
					sizes[size],
					animations,
					className,
				)}
				{...props}
			>
				{content()}
			</button>
		);
	},
);
Button.displayName = "Button";

export { Button };
