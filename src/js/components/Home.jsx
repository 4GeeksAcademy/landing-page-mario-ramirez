import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

import { Navbar } from "./Navbar";
import { Welcome } from "./Welcome";
import { Cards } from "./cards";
import { Footer } from "./footer";

//create your first component
const Home = () => {
	return (
		<div className="text-center">
			<div className="d-flex row justify-content-between">
				<Navbar />
			</div>
			<div className="d-flex row justify-content-center">
				<Welcome />
				<div className="d-flex justify-content-center">
					<Cards />
					<Cards />
					<Cards />
					<Cards />
				</div>
			</div>
			<Footer />
		</div>
	);
};

export default Home;