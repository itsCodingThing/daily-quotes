"use client";

import { motion } from "motion/react";
import { Quote } from "@/types/quote";

interface QuoteCardProps {
	quote: Quote;
}

export default function QuoteCard({ quote }: QuoteCardProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
			className={"max-w-3xl mx-auto"}
		>
			<div className="relative group">
				<div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-gray-100 dark:from-slate-900 dark:to-gray-900 rounded-2xl transform translate-y-2 group-hover:translate-y-3 transition-transform duration-300" />
				<div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
					<div className={`bg-gradient-to-r p-6 relative overflow-hidden`}>
						<div className="absolute inset-0 opacity-10">
							<div
								className="absolute inset-0"
								style={{
									backgroundImage: `radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 50%, white 0%, transparent 50%)`,
								}}
							/>
						</div>

						<div className="relative flex items-center justify-between">
							<button className="flex items-center gap-3 text-white hover:bg-white/10 px-4 py-2 rounded-full transition-colors duration-200">
								<span className="text-2xl"></span>
								<div className="text-left">
									<div className="text-sm font-medium"></div>
									<div className="text-xs opacity-80">Click to explore</div>
								</div>
							</button>

							<div className="flex items-center gap-2">
								{/* <CopyButton quote={quote} /> */}
								{/* <ShareButton quote={quote} /> */}
							</div>
						</div>
					</div>

					<div className="p-8 md:p-12">
						<blockquote className="space-y-8">
							<div className="relative">
								<div className="absolute -top-4 -left-4 text-6xl font-serif text-gray-200 dark:text-gray-700 leading-none opacity-50">
									&quot;
								</div>

								<p className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white leading-relaxed tracking-tight relative z-10 pl-8">
									{quote.content}
								</p>

								<div className="absolute -bottom-4 -right-4 text-6xl font-serif text-gray-200 dark:text-gray-700 leading-none opacity-50 rotate-180">
									&quot;
								</div>
							</div>

							<div className="flex items-center justify-between pt-8 border-t border-gray-100 dark:border-gray-700">
								<cite className="text-lg font-medium text-gray-600 dark:text-gray-300 not-italic">
									{quote.author}
								</cite>

								{/* {onNewQuote && ( */}
								{/* 	<motion.button */}
								{/* 		whileHover={{ scale: 1.02 }} */}
								{/* 		whileTap={{ scale: 0.98 }} */}
								{/* 		onClick={onNewQuote} */}
								{/* 		className="px-6 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-300 flex items-center gap-2" */}
								{/* 	> */}
								{/* 		<span>Next quote</span> */}
								{/* 		<svg */}
								{/* 			className="w-4 h-4" */}
								{/* 			fill="none" */}
								{/* 			stroke="currentColor" */}
								{/* 			viewBox="0 0 24 24" */}
								{/* 		> */}
								{/* 			<path */}
								{/* 				strokeLinecap="round" */}
								{/* 				strokeLinejoin="round" */}
								{/* 				strokeWidth={1.5} */}
								{/* 				d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" */}
								{/* 			/> */}
								{/* 		</svg> */}
								{/* 	</motion.button> */}
								{/* )} */}
							</div>
						</blockquote>
					</div>
				</div>
			</div>
		</motion.div>
	);
}
