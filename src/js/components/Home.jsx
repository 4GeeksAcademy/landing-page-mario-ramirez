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
			<div className="row">
				<Welcome />
				<div className="d-flex justify-content-center row">
					<Cards />
					<Cards />
					<Cards />
					<Cards />
				</div>
			</div>
			<div className="d-flex align-items-end">
				<Footer />
			</div>
		</div>
	);
};

export default Home;