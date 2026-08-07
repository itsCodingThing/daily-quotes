import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/_auth/quotes/add")({
	component: AddQuotePage,
});

const inputClasses =
	"w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 outline-none placeholder:text-muted-foreground";

function AddQuotePage() {
	const navigate = Route.useNavigate();
	const { categories } = getRouteApi("/admin/_auth/quotes").useLoaderData();

	return (
		<Dialog open>
			<DialogContent showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>Create New Quote</DialogTitle>
					<DialogDescription>
						Add a new quote to your collection
					</DialogDescription>
				</DialogHeader>
				<form className="space-y-6">
					<div>
						<label
							htmlFor="content"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Content
						</label>
						<textarea
							id="content"
							name="content"
							className={inputClasses}
							rows={4}
							placeholder="Enter the quote content"
							required
						/>
					</div>

					<div>
						<label
							htmlFor="author"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Author
						</label>
						<input
							id="author"
							name="author"
							type="text"
							className={inputClasses}
							placeholder="Enter the author name"
							required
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
							placeholder="motivational, success, life (optional)"
						/>
					</div>

					<div>
						<label
							htmlFor="category"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Category
						</label>
						<select
							id="category"
							name="category"
							className={inputClasses}
							required
							defaultValue=""
						>
							<option value="" disabled>
								Select a category
							</option>
							{categories.map((category) => (
								<option key={category.name} value={category.name}>
									{category.name}
								</option>
							))}
						</select>
					</div>

					<button
						type="submit"
						className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						Create Quote
					</button>
					<button
						type="submit"
						className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						onClick={() => {
							navigate({ to: ".." });
						}}
					>
						Close
					</button>
				</form>
			</DialogContent>
		</Dialog>
	);
}
