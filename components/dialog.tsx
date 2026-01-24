"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { XIcon } from "./icons";

interface DialogProps {
	children: React.ReactNode;
	className?: string;
	size?: "sm" | "md" | "lg" | "xl" | "full";
	isOpen: boolean;
	onClose: () => void;
	showCloseButton?: boolean;
	closeOnOverlayClick?: boolean;
	animated?: boolean;
}

const sizeClasses = {
	sm: "p-4 max-w-sm",
	md: "p-6 md:p-8 max-w-2xl",
	lg: "p-8 md:p-12 max-w-4xl",
	xl: "p-8 md:p-16 max-w-6xl",
	full: "p-8 md:p-16 w-full",
};

export function Dialog({
	children,
	className,
	size = "md",
	isOpen,
	onClose,
	showCloseButton = true,
	closeOnOverlayClick = true,
	animated = true,
}: DialogProps) {
	if (!isOpen) return null;

	const handleOverlayClick = () => {
		if (closeOnOverlayClick) onClose();
	};

	const handleCloseClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		onClose();
	};

	const modalContent = (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
			onClick={handleOverlayClick}
		>
			<div
				className={cn(
					"relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700",
					sizeClasses[size],
					className,
				)}
				onClick={(e) => e.stopPropagation()}
			>
				{showCloseButton && (
					<button
						onClick={handleCloseClick}
						className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
					>
						<XIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
					</button>
				)}
				{children}
			</div>
		</div>
	);

	if (animated) {
		return (
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration: 0.3 }}
			>
				{modalContent}
			</motion.div>
		);
	}

	return modalContent;
}

export default Dialog;
