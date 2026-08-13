import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { updateQuote } from "@/server-fns/quote";

const validateQuotePayload = z.object({
	quote: z.object({
		id: z.string(),
		title: z.string(),
		content: z.string(),
		createdAt: z.string(),
	}),
});

export const Route = createFileRoute("/admin/_auth/quotes/$quoteId/edit")({
	validateSearch: validateQuotePayload,
	component: EditQuotePage,
});

const inputClasses =
	"w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 outline-none placeholder:text-muted-foreground";

function EditQuotePage() {
	const { quote } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [content, setContent] = useState(quote?.content ?? "");
	const [author, setAuthor] = useState(quote?.title ?? "");
	const [tags, setTags] = useState("");

	const mutation = useMutation({
		mutationFn: () =>
			updateQuote({ data: { id: quote.id, content, title: author, tags } }),
		onSuccess: () => {
			toast("updated quote successfully");
			navigate({ to: "/admin/quotes" });
		},
	});

	if (!quote) {
		return null;
	}

	return (
		<Dialog
			open
			onOpenChange={(open) => {
				if (!open) {
					navigate({ to: "/admin/quotes" });
				}
			}}
		>
			<DialogContent showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>Edit Quote</DialogTitle>
					<DialogDescription>Update the quote details</DialogDescription>
				</DialogHeader>
				<form
					className="space-y-6"
					onSubmit={(e) => {
						e.preventDefault();
						mutation.mutate();
					}}
				>
					<div>
						<label
							htmlFor="content"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Content
						</label>
						<textarea
							id="content"
							className={inputClasses}
							rows={4}
							value={content}
							onChange={(e) => {
								setContent(e.target.value);
							}}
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
							type="text"
							className={inputClasses}
							value={author}
							onChange={(e) => {
								setAuthor(e.target.value);
							}}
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
							type="text"
							className={inputClasses}
							value={tags}
							onChange={(e) => {
								setTags(e.target.value);
							}}
							placeholder="motivational, success, life (optional)"
						/>
					</div>

					<button
						type="submit"
						disabled={mutation.isPending}
						className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						{mutation.isPending ? "Saving..." : "Save Changes"}
					</button>
					<button
						type="button"
						className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						onClick={() => {
							navigate({ to: "/admin/quotes" });
						}}
					>
						Cancel
					</button>
				</form>
			</DialogContent>
		</Dialog>
	);
}
