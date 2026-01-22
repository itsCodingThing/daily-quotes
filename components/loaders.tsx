"use client";

import { motion } from "motion/react";
import { LoaderCircleIcon } from "./icons";

type LoadingSpinnerProps = {
	size?: "sm" | "md" | "lg";
	className?: string;
};

export function LoadingSpinner({
	size = "md",
	className = "",
}: LoadingSpinnerProps) {
	const sizeClasses = {
		sm: "w-4 h-4",
		md: "w-6 h-6",
		lg: "w-8 h-8",
	};

	return (
		<div className={`flex items-center justify-center ${className}`}>
			<motion.div
				className={`${sizeClasses[size]} border-2 border-gray-200 dark:border-gray-700 border-t-gray-900 dark:border-white rounded-full`}
				animate={{ rotate: 360 }}
				transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
			/>
		</div>
	);
}

type LoadingCardProps = {
	className?: string;
};

export function LoadingCard({ className = "" }: LoadingCardProps) {
	return (
		<div className={`max-w-3xl mx-auto ${className}`}>
			<div className="relative group">
				{/* Subtle background accent */}
				<div className="absolute inset-0 bg-gradient-to-br from-slate-100 dark:from-slate-900 to-gray-100 dark:to-gray-900 rounded-2xl transform translate-y-2" />

				{/* Main card */}
				<div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg border border-gray-100 dark:border-gray-700 p-12 md:p-16">
					{/* Category indicator skeleton */}
					<div className="flex items-center justify-between mb-12">
						<div className="flex items-center gap-3">
							<div className="w-1 h-8 bg-gray-200 dark:bg-gray-700 rounded-full" />
							<div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
						</div>
						<div className="flex items-center gap-1">
							<div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full" />
							<div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full" />
						</div>
					</div>

					{/* Quote content skeleton */}
					<div className="space-y-8">
						<div className="space-y-3">
							<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
							<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-11/12" />
							<div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-10/12" />
						</div>

						<div className="flex items-center justify-between pt-8 border-t border-gray-100 dark:border-gray-700">
							<div className="w-32 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
							<div className="w-24 h-10 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

type PageLoaderProps = {
	message?: string;
};

export function PageLoader(props: PageLoaderProps) {
	const { message = "Loading inspiration..." } = props;

	return (
		<div className="min-h-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
			<div className="text-center">
				<LoaderCircleIcon className="w-16 h-16 animate-spin text-gray-900 dark:text-white mx-auto mb-4" />
				<p className="text-gray-600 dark:text-gray-400 text-lg">{message}</p>
			</div>
		</div>
	);
}

type AnimatedBackgroundProps = {
	children: React.ReactNode;
	className?: string;
};

export function AnimatedBackground({
	children,
	className = "",
}: AnimatedBackgroundProps) {
	return (
		<div
			className={`min-h-screen bg-gradient-to-br from-white via-gray-50 dark:from-gray-900 dark:via-gray-800 to-slate-50 dark:to-slate-900 ${className}`}
		>
			{children}
		</div>
	);
}
