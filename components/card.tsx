import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = forwardRef<HTMLDivElement, CardProps>(
	({ className, children, ...props }, ref) => (
		<div
			ref={ref}
			className={cn(
				"rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm",
				className,
			)}
			{...props}
		>
			{children}
		</div>
	),
);
Card.displayName = "Card";

const CardHeader = forwardRef<HTMLDivElement, CardProps>(
	({ className, children, ...props }, ref) => (
		<div ref={ref} className={cn("p-6 pb-4", className)} {...props}>
			{children}
		</div>
	),
);
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<
	HTMLHeadingElement,
	React.HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => (
	<h3
		ref={ref}
		className={cn(
			"text-lg font-semibold text-gray-900 dark:text-white",
			className,
		)}
		{...props}
	>
		{children}
	</h3>
));
CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => (
	<p
		ref={ref}
		className={cn("text-sm text-gray-600 dark:text-gray-300 mt-1", className)}
		{...props}
	>
		{children}
	</p>
));
CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<HTMLDivElement, CardProps>(
	({ className, children, ...props }, ref) => (
		<div ref={ref} className={cn("p-6 pt-0", className)} {...props}>
			{children}
		</div>
	),
);
CardContent.displayName = "CardContent";

const CardFooter = forwardRef<HTMLDivElement, CardProps>(
	({ className, children, ...props }, ref) => (
		<div
			ref={ref}
			className={cn("p-6 pt-0 flex items-center", className)}
			{...props}
		>
			{children}
		</div>
	),
);
CardFooter.displayName = "CardFooter";

export {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
};
