import { createFileRoute, Outlet } from "@tanstack/react-router";
import {
	BookOpenIcon,
	LayoutGridIcon,
	PlusIcon,
	TagIcon,
} from "@/components/icons";
import { getAllCategories } from "@/server-fns/category";

export const Route = createFileRoute("/admin/_auth/categories")({
	component: CategoriesPage,
	loader: async () => {
		return {
			categories: await getAllCategories(),
		};
	},
});

function CategoriesPage() {
	const { categories } = Route.useLoaderData();

	const totalQuotes = categories.reduce(
		(sum, category) => sum + category.quoteCount,
		0,
	);
	const totalTags = new Set(
		categories.flatMap((category) => category.tags ?? []),
	).size;

	return (
		<div className="p-8 grid grid-cols-3 gap-3">
			{/* Header */}
			<div className="col-span-3 flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-foreground">
						Categories Management
					</h1>
					<p className="text-muted-foreground mt-1">
						Organize your quotes into categories
					</p>
				</div>

				<a
					href="/admin/categories/add"
					className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
				>
					<PlusIcon className="w-4 h-4 mr-2" />
					Add New Category
				</a>
			</div>

			{/* Statistics */}
			<div className="col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<LayoutGridIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Total Categories
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{categories.length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<BookOpenIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Quotes Across Categories
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{totalQuotes}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Category Tags
							</h3>
							<p className="text-2xl font-bold text-foreground">{totalTags}</p>
						</div>
					</div>
				</div>
			</div>

			{/* Category cards */}
			<div className="col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{categories.map((category) => (
					<div
						key={category._id}
						className="bg-card text-card-foreground rounded-lg border border-border overflow-hidden flex flex-col"
					>
						<div
							className="h-1.5 shrink-0"
							style={{ background: category.gradient || category.color }}
						/>
						<div className="p-6 flex-1">
							<div className="flex items-center gap-3 mb-3">
								<span
									className="flex size-10 items-center justify-center rounded-full text-lg"
									style={{ backgroundColor: category.color }}
								>
									{category.icon || category.name.charAt(0)}
								</span>
								<div>
									<h3 className="font-semibold text-foreground">
										{category.name}
									</h3>
									<p className="text-xs text-muted-foreground">
										{category.quoteCount} quotes
									</p>
								</div>
							</div>

							{category.description && (
								<p className="text-sm text-muted-foreground line-clamp-2">
									{category.description}
								</p>
							)}

							{category.tags && category.tags.length > 0 && (
								<div className="flex flex-wrap gap-1 mt-3">
									{category.tags.map((tag) => (
										<span
											key={tag}
											className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-muted text-muted-foreground"
										>
											{tag}
										</span>
									))}
								</div>
							)}
						</div>
					</div>
				))}
			</div>

			<Outlet />
		</div>
	);
}
