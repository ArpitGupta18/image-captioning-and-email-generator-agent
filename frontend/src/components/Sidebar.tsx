import { NavLink } from "react-router-dom";

const Sidebar = () => {
	return (
		<div className="w-64 bg-gray-900 text-white min-h-screen px-4 py-6 space-y-4">
			<h1 className="text-2xl font-bold mb-6">Agent</h1>

			<nav className="flex flex-col space-y-3">
				<NavLink
					to="/image-caption"
					className={({ isActive }) =>
						`p-3 rounded-lg transition ${
							isActive ? "bg-gray-700" : "hover:bg-gray-800"
						}`
					}
				>
					Image Caption
				</NavLink>

				<NavLink
					to="/email-generator"
					className={({ isActive }) =>
						`p-3 rounded-lg transition ${
							isActive ? "bg-gray-700" : "hover:bg-gray-800"
						}`
					}
				>
					Email Generator
				</NavLink>
			</nav>
		</div>
	);
};

export default Sidebar;
