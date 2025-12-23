import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ImageCaption from "./pages/ImageCaption";
import EmailGenerator from "./pages/EmailGenerator";

const App: React.FC = () => {
	return (
		<Router>
			<div className="flex">
				<Sidebar />

				<div className="flex-1 p-10 bg-gray-950 min-h-screen text-white">
					<Routes>
						<Route
							path="/image-caption"
							element={<ImageCaption />}
						/>
						<Route
							path="/email-generator"
							element={<EmailGenerator />}
						/>
					</Routes>
				</div>
			</div>
		</Router>
	);
};

export default App;
