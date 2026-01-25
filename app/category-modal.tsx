"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDownIcon, CircleXIcon } from "@/components/icons";
import { useState } from "react";
import { useQuery } from "convex/react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/convex/_generated/api";

export default function CategoryModal() {
	const searchParams = useSearchParams();
	const router = useRouter();
	const [isOpen, setIsOpen] = useState(false);
	const categories = useQuery(api.categories.getAllCategories);

	if (!categories) {
		return null;
	}

	const categoryName = searchParams.get("category") ?? "";
	const selectedCategory = categories.find((c) => c.name === categoryName);

	return (
		<header className="text-center space-y-6">
			<h1 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white tracking-tight">
				Quotes
			</h1>

			<p className="text-lg text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
				Daily inspiration and wisdom from great minds. Discover quotes that
				resonate with your journey.
			</p>

			{selectedCategory ? (
				<div className="flex justify-center">
					<button
						className="cursor-pointer flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-400 transition-all duration-300 group"
						onClick={() => {
							setIsOpen(!isOpen);
						}}
					>
						<span className="text-2xl">{selectedCategory.icon}</span>
						<div className="text-left">
							<div className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
								{selectedCategory.name}
							</div>
							<div className="text-xs text-gray-500 dark:text-gray-400">
								Click to change
							</div>
						</div>
						<ChevronDownIcon className="w-4 h-4 text-gray-400 ml-auto" />
					</button>
					<AnimatePresence>
						{isOpen && (
							<>
								{/* Backdrop */}
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.2 }}
									className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
								/>

								{/* Modal */}
								<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
									<motion.div
										initial={{ opacity: 0, scale: 0.9, y: 20 }}
										animate={{ opacity: 1, scale: 1, y: 0 }}
										exit={{ opacity: 0, scale: 0.9, y: 20 }}
										transition={{
											type: "spring",
											bounce: 0.3,
											duration: 0.6,
										}}
										className="w-full max-w-4xl max-h-[90vh] overflow-hidden bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700"
									>
										{/* Modal Header */}
										<div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900 dark:to-slate-900 p-6 border-b border-gray-200 dark:border-gray-700">
											<div className="flex items-center justify-between">
												<div>
													<h2 className="text-2xl font-light text-gray-900 dark:text-white">
														Choose Your Vibe
													</h2>
													<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
														Select a category to discover quotes that speak to
														you
													</p>
												</div>
												<button
													onClick={() => {
														setIsOpen(!isOpen);
													}}
													className="cursor-pointer p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
												>
													<CircleXIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
												</button>
											</div>
										</div>

										<div className="p-6 max-h-[60vh] overflow-y-auto">
											<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
												{Object.entries(categories).map(
													([key, category], i) => (
														<motion.button
															key={i}
															whileHover={{ scale: 1.02, y: -2 }}
															whileTap={{ scale: 0.98 }}
															onClick={() => {
																const params = new URLSearchParams({
																	category: key,
																});

																router.replace("?" + params.toString());
																setIsOpen(!isOpen);
															}}
															className={`cursor-pointer relative group overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
																selectedCategory.name === category.name
																	? "border-transparent text-white"
																	: "border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
															}`}
														>
															{selectedCategory.name === category.name && (
																<motion.div
																	layoutId="activeCategory"
																	className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-2xl`}
																	transition={{
																		type: "spring",
																		bounce: 0.2,
																		duration: 0.6,
																	}}
																/>
															)}

															<div className="relative z-10 p-6 text-center space-y-3">
																<div className="text-3xl mb-2">
																	{category.icon}
																</div>
																<div className="text-sm font-medium">
																	{category.name}
																</div>
																<div className="text-xs opacity-80">
																	{selectedCategory.name === category.name
																		? "Selected"
																		: "Explore"}
																</div>
															</div>
														</motion.button>
													),
												)}
											</div>
										</div>
									</motion.div>
								</div>
							</>
						)}
					</AnimatePresence>
				</div>
			) : null}
		</header>
	);
}
