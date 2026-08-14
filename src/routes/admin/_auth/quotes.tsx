import { useMutation } from "@tanstack/react-query";
import {
	createFileRoute,
	Link,
	Outlet,
	useRouter,
} from "@tanstack/react-router";
import { useDeferredValue, useState } from "react";
import {
	BookOpenIcon,
	EditIcon,
	PlusIcon,
	SearchIcon,
	Trash2Icon,
} from "@/components/icons";
import { Input } from "@/components/ui/input";
import { deleteQuote, getAllQuotes } from "@/server-fns/quote";

export const Route = createFileRoute("/admin/_auth/quotes")({
	component: QuotesPage,
	loader: async () => {
		return {
			quotes: await getAllQuotes(),
		};
	},
});

function QuotesPage() {
	const { quotes } = Route.useLoaderData();
	const [search, setSearch] = useState("");
	const defferedSearch = useDeferredValue(search);

	return (
		<div className="p-8 grid grid-cols-3 gap-3">
			{/* Header */}
			<div className="col-span-3 flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-foreground">
						Quotes Management
					</h1>
					<p className="text-muted-foreground mt-1">
						Manage all quotes in your database
					</p>
				</div>

				<a
					href="/admin/quotes/add"
					className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
				>
					<PlusIcon className="w-4 h-4 mr-2" />
					Add New Quote
				</a>
			</div>

			{/* Statistics */}
			<div className="col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<BookOpenIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Total Quotes
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{quotes.length}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Quotes Table */}
			<div className="col-span-3 p-1 bg-card text-card-foreground border border-border rounded-lg">
				<div className="flex items-center justify-between p-4 pb-2">
					<h2 className="text-lg font-semibold">All Quotes</h2>
					<div className="relative w-full max-w-xs">
						<SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
						<Input
							type="search"
							placeholder="Search by author or quote..."
							value={search}
							onChange={(e) => {
								setSearch(e.target.value.toLowerCase().trim());
							}}
							className="pl-9"
						/>
					</div>
				</div>
				<div className="h-125 min-h-125 overflow-y-scroll">
					<table className="w-full">
						<thead className="bg-muted border-b border-border">
							<tr>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Content
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Author
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Created
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Actions
								</th>
							</tr>
						</thead>
						<tbody>
							<FilteredResults search={defferedSearch} quotes={quotes} />
						</tbody>
					</table>
				</div>
			</div>

			<Outlet />
		</div>
	);
}

interface FilteredResultsProps {
	search: string;
	quotes: Awaited<ReturnType<typeof getAllQuotes>>;
}

function FilteredResults(props: FilteredResultsProps) {
	const router = useRouter();
	const deleteMutation = useMutation({
		mutationFn: (id: string) => deleteQuote({ data: id }),
		onSuccess: () => {
			router.invalidate();
		},
	});

	const filteredQuotes = props.search
		? props.quotes.filter((quote) => {
				return (
					quote.title.toLowerCase().includes(props.search) ||
					quote.content.toLowerCase().includes(props.search)
				);
			})
		: props.quotes;

	if (!filteredQuotes.length) {
		<tr>
			<td colSpan={4} className="p-8 text-center text-sm text-muted-foreground">
				No quotes match your search.
			</td>
		</tr>;
	}

	return filteredQuotes.map((quote) => (
		<tr key={quote.id} className="border-b border-border hover:bg-muted/50">
			<td className="p-4">
				<div className="max-w-xs">
					<p className="text-sm text-foreground truncate">{quote.content}</p>
				</div>
			</td>
			<td className="p-4">
				<p className="text-sm text-foreground">{quote.title}</p>
			</td>
			<td className="p-4">
				<p className="text-sm text-muted-foreground">
					{formatDate(quote.createdAt)}
				</p>
			</td>
			<td className="p-4">
				<div className="flex items-center gap-2">
					<Link
						to="/admin/quotes/$quoteId/edit"
						params={{ quoteId: quote.id }}
						search={{ quote: quote }}
						aria-label="Edit quote"
						className="p-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
					>
						<EditIcon className="w-4 h-4" />
					</Link>
					<button
						type="button"
						aria-label="Delete quote"
						disabled={deleteMutation.isPending}
						className="p-2 rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors disabled:opacity-50"
						onClick={() => {
							if (
								window.confirm("Are you sure you want to delete this quote?")
							) {
								deleteMutation.mutate(quote.id);
							}
						}}
					>
						<Trash2Icon className="w-4 h-4" />
					</button>
				</div>
			</td>
		</tr>
	));
}

function formatDate(date: string) {
	return new Date(`${date.replace(" ", "T")}Z`).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}
