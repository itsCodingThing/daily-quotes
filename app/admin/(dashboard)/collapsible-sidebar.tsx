"use client";

import { ReactNode, useState } from "react";
import {
	BarChart3Icon,
	BookOpenIcon,
	LogOutIcon,
	TagIcon,
	MenuIcon,
	XIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";

const links = [
	{
		name: "Dashboard",
		url: "/admin",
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
function Link(props: LinkProps) {
	const { collapsed = false, icon, name, url } = props;

	return (
		<a
			href={url}
			className={cn(
				"flex items-center py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group",
				collapsed ? "justify-center px-2" : "px-4",
			)}
			title={collapsed ? "Dashboard" : ""}
		>
			{icon}
			{!collapsed && <span className="ml-3">{name}</span>}
		</a>
	);
}

export default function CollapsibleSidebar() {
	const [isCollapsed, setIsCollapsed] = useState(false);

	const toggleSidebar = () => {
		setIsCollapsed(!isCollapsed);
	};

	return (
		<nav
			className={cn(
				isCollapsed ? "w-16" : "w-64",
				"bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen transition-all duration-300 ease-in-out relative",
			)}
		>
			<button
				onClick={toggleSidebar}
				className="cursor-pointer absolute -right-3 top-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-1.5 shadow-md hover:shadow-lg transition-shadow z-10"
				aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
			>
				{isCollapsed ? (
					<MenuIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
				) : (
					<XIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
				)}
			</button>

			<div className="p-6">
				<h2
					className={cn(
						isCollapsed ? "text-lg" : "text-xl",
						"font-bold text-gray-900 dark:text-white mb-8 transition-all duration-300 text-center",
					)}
				>
					{isCollapsed ? "A" : "Admin Panel"}
				</h2>

				{/* Navigation Links */}
				<ul className="space-y-2">
					{links.map((link, i) => {
						return (
							<li key={i}>
								<Link
									name={link.name}
									icon={link.icon}
									url={link.url}
									collapsed={isCollapsed}
								/>
							</li>
						);
					})}
				</ul>
			</div>

			<div
				className={`
							absolute bottom-0 
							${isCollapsed ? "w-16" : "w-64"}
							p-6 
							border-t border-gray-200 dark:border-gray-700
							transition-all duration-300
						`}
			>
				<form action="/admin/auth/logout" method="POST">
					<button
						type="submit"
						className={`
									${isCollapsed ? "w-14" : "w-full"}
									bg-red-600 hover:bg-red-700 
									text-white 
									${isCollapsed ? "px-1" : "px-4"}
									py-2 
									rounded-lg 
									transition-colors 
									flex items-center 
									${isCollapsed ? "justify-center" : "justify-center"}
									group
								`}
						title={isCollapsed ? "Logout" : ""}
					>
						<LogOutIcon className="w-4 h-4 flex-shrink-0" />
						{!isCollapsed && <span className="ml-2">Logout</span>}
					</button>
				</form>
			</div>
		</nav>
	);
}
