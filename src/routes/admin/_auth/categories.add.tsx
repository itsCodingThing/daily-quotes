import { createFileRoute } from "@tanstack/react-router";
import { type ComponentProps, useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { createCategory } from "@/server-fns/category";

export const Route = createFileRoute("/admin/_auth/categories/add")({
	component: AddCategoryPage,
});

const inputClasses =
	"w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 outline-none placeholder:text-muted-foreground";

const GRADIENTS = [
	{ name: "Amber", value: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)" },
	{ name: "Coral", value: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
	{
		name: "Sunset",
		value: "linear-gradient(135deg, #ffb88c 0%, #de6262 100%)",
	},
	{ name: "Blush", value: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
	{ name: "Peach", value: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
	{ name: "Berry", value: "linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)" },
	{ name: "Grape", value: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)" },
	{
		name: "Violet",
		value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
	},
	{ name: "Ocean", value: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
	{
		name: "Lagoon",
		value: "linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)",
	},
	{ name: "Mint", value: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" },
	{
		name: "Forest",
		value: "linear-gradient(135deg, #0ba360 0%, #3cba92 100%)",
	},
];

function AddCategoryPage() {
	const navigate = Route.useNavigate();
	const [error, setError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);
	const [gradient, setGradient] = useState(GRADIENTS[0].value);

	const handleSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
		event.preventDefault();
		setError(null);
		setSubmitting(true);

		try {
			await createCategory({ data: new FormData(event.currentTarget) });
			navigate({ to: ".." });
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to create category",
			);
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<Dialog open>
			<DialogContent showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>Create New Category</DialogTitle>
					<DialogDescription>
						Add a new category to organize your quotes
					</DialogDescription>
				</DialogHeader>
				<form className="space-y-6" onSubmit={handleSubmit}>
					<div>
						<label
							htmlFor="name"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Name
						</label>
						<input
							id="name"
							name="name"
							type="text"
							className={inputClasses}
							placeholder="e.g. Motivation"
							required
						/>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div>
							<label
								htmlFor="color"
								className="block text-sm font-medium text-foreground mb-2"
							>
								Color
							</label>
							<input
								id="color"
								name="color"
								type="color"
								className="h-12 w-full rounded-lg border border-input bg-background p-1 transition-colors outline-none"
								defaultValue="#b5643b"
							/>
						</div>
						<div>
							<label
								htmlFor="icon"
								className="block text-sm font-medium text-foreground mb-2"
							>
								Icon
							</label>
							<input
								id="icon"
								name="icon"
								type="text"
								className={inputClasses}
								placeholder="Label or symbol"
							/>
						</div>
					</div>

					<fieldset>
						<legend className="block text-sm font-medium text-foreground mb-2">
							Gradient
						</legend>
						<div className="grid grid-cols-6 gap-2">
							{GRADIENTS.map((preset) => (
								<button
									key={preset.value}
									type="button"
									onClick={() => setGradient(preset.value)}
									aria-label={preset.name}
									title={preset.name}
									className={cn(
										"size-9 rounded-full border transition-transform hover:scale-105",
										gradient === preset.value
											? "border-ring ring-2 ring-ring/50"
											: "border-border",
									)}
									style={{ background: preset.value }}
								/>
							))}
						</div>
						<input type="hidden" name="gradient" value={gradient} />
					</fieldset>

					<div>
						<label
							htmlFor="description"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Description
						</label>
						<textarea
							id="description"
							name="description"
							className={inputClasses}
							rows={2}
							placeholder="Short description of this category (optional)"
						/>
					</div>

					<div>
						<label
							htmlFor="tags"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Tags (comma-separated)
						</label>
						<input
							id="tags"
							name="tags"
							type="text"
							className={inputClasses}
							placeholder="success, discipline, life (optional)"
						/>
					</div>

					{error && (
						<p className="text-sm font-medium text-destructive">{error}</p>
					)}

					<button
						type="submit"
						disabled={submitting}
						className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						Create Category
					</button>
					<button
						type="button"
						className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-3 px-4 rounded-lg transition-colors"
						onClick={() => {
							navigate({ to: "/admin/categories" });
						}}
					>
						Cancel
					</button>
				</form>
			</DialogContent>
		</Dialog>
	);
}
