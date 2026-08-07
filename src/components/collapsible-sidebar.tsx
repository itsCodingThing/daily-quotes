import { Link, useNavigate } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import {
	BarChart3Icon,
	BookOpenIcon,
	LogOutIcon,
	MenuIcon,
	TagIcon,
	XIcon,
} from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { logout } from "@/server-fns/auth";

const links = [
	{
		name: "Dashboard",
		url: "/admin/dashboard",
		icon: <BarChart3Icon className="w-4 h-4 shrink-0" />,
	},
	{
		name: "Quotes",
		url: "/admin/quotes",
		icon: <BookOpenIcon className="w-4 h-4 shrink-0" />,
	},
	{
		name: "Categories",
		url: "/admin/categories",
		icon: <TagIcon className="w-4 h-4 shrink-0" />,
	},
];

interface LinkProps {
	name: string;
	url: string;
	icon: ReactNode;
	collapsed: boolean;
}
function NavLink(props: LinkProps) {
	const { collapsed = false, icon, name, url } = props;

	return (
		<Link
			to={url}
			className={cn(
				"mt-2 flex items-center py-2 rounded-lg transition-colors",
				"text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
				collapsed ? "justify-center p-3" : "px-4",
			)}
			activeProps={{
				className: "bg-sidebar-accent text-sidebar-accent-foreground",
			}}
		>
			{icon}
			{!collapsed && <span className="ml-3">{name}</span>}
		</Link>
	);
}

export default function CollapsibleSidebar() {
	const [isCollapsed, setIsCollapsed] = useState(false);
	const navigate = useNavigate();

	const toggleSidebar = () => {
		setIsCollapsed(!isCollapsed);
	};

	return (
		<nav
			className={cn(
				isCollapsed ? "w-16" : "w-64",
				"border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
				"h-dvh max-h-dvh transition-all duration-300 ease-in-out relative",
			)}
		>
			<button
				type="button"
				className="cursor-pointer absolute -right-3 top-6 bg-sidebar-accent text-sidebar-foreground border border-sidebar-border rounded-full p-1.5 shadow-md hover:shadow-lg transition-shadow z-10"
				aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
				onClick={toggleSidebar}
			>
				{isCollapsed ? (
					<MenuIcon className="w-4 h-4" />
				) : (
					<XIcon className="w-4 h-4" />
				)}
			</button>

			<div className="p-6">
				<h2
					className={cn(
						isCollapsed ? "text-lg" : "text-xl",
						"font-bold mb-8 transition-all duration-300 text-center",
					)}
				>
					{isCollapsed ? "A" : "Admin Panel"}
				</h2>

				{/* Navigation Links */}
				{links.map((link) => {
					return (
						<NavLink
							key={link.name}
							name={link.name}
							icon={link.icon}
							url={link.url}
							collapsed={isCollapsed}
						/>
					);
				})}
			</div>

			<div
				className={cn(
					"absolute bottom-0 p-6 border-t border-sidebar-border transition-all duration-300",
					isCollapsed ? "w-16" : "w-64",
				)}
			>
				<ThemeToggle
					className={cn(
						"w-full mb-2 bg-sidebar-accent text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent/70",
						isCollapsed ? "flex justify-center px-3" : "px-4",
					)}
				/>
				<button
					type="submit"
					className={cn(
						"w-full bg-destructive hover:bg-destructive/90 text-white py-2 rounded-lg transition-colors flex items-center justify-center",
						isCollapsed ? "px-3" : "px-4",
					)}
					title={isCollapsed ? "Logout" : ""}
					onClick={async () => {
						await logout();
						navigate({ to: "/admin/login" });
					}}
				>
					<LogOutIcon className="w-4 h-4 shrink-0" />
					{!isCollapsed && <span className="ml-2">Logout</span>}
				</button>
			</div>
		</nav>
	);
}
