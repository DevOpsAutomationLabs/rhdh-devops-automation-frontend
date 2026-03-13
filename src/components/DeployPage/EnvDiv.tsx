//import React, { useState, useEffect } from 'react';
import React, { useState } from 'react';
//import './App.css'; // Assuming you have some basic CSS
import requestProcessIcon from '../../assets/deploy/requestProcessIcon.png';
import badInventory from '../../assets/deploy/badInventory.png';
import goodInventory from '../../assets/deploy/goodInventory.png';
import { ComponentInventoryList, ComponentInventory } from './Inventory';

//import {InterfaceAppInfo,AppInfoProps} from './types';


export const EnvironmentDiv = ({ env }) => {
	const [isExpanded, setIsExpanded] = useState(false);
	//const loading = useState<boolean>(false);
	//const envObject = 
	//const error = useState<string | null>(null);
	//const [inventoryList, setInventoryList] = useState<[]>([]);
	const [theEnv, setTheEnv] = useState('');
	const [componentNumber, setComponentNumber] = useState(0);


	if (theEnv !== env) {
		setIsExpanded(false);
		setTheEnv(env);
	}

	//console.log('env is ', env);
	//console.log('env.id is ', env.id);
	//console.log('seq is',env.seq);
	const toggleExpand = () => {
		setIsExpanded(!isExpanded);
	};

	//let calculatedHeight=50 + document.getElementById('envDisplay').clientHeight;

	//const envDisplay = document.getElementById('envDisplay')


	return (
		<div
			style={{
				display: 'flex',
				width: '70vw',
				height: "auto",
				transition: 'all 0.3s ease',
				backgroundColor: 'white',
				position: 'relative',
				padding: '10px',
				border: '1px solid black',
				flexDirection: 'column', // Stack staticDiv and dynamicDiv vertically
			}}
		>
			{/* Top Static Div */}
			<div id="staticDiv" style={{ display: 'flex', width: '100%', height: 'auto' }}>
				{/* Left color bar */}
				<div
					id="colorbarDiv"
					style={{
						width: '5px',               // Keep width consistent
						backgroundColor: env.color,      // Same color for seamless look
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						color: 'white',
						borderRight: 'none',          // Remove border to avoid separation
					}}
				/>

				{/* Right section (envDisplay) */}
				<div
					style={{
						flex: 1,
						paddingLeft: '4px',
						display: 'flex',
						alignItems: 'center',
					}}
				>
					<div
						id="envDisplay"
						style={{
							display: 'flex',
							width: '100%',
							fontSize: '18px',
						}}
					>
						{/* Left 10% width div */}
						<div
							id="toggleDiv"
							style={{
								width: '10%',
								padding: '0px',
								cursor: 'pointer',
							}}
							onClick={toggleExpand}
						>
							{isExpanded ? 'v ' : '> '}
						</div>

						{/* 4 equal-width divs */}
						<div style={{
							width: '40%', textAlign: 'center', padding: '0 4px', fontSize: '18px',
							display: 'flex',
							alignItems: 'center',       // Vertically align items in the center
							justifyContent: 'center',   // Center content horizontally (if needed)
							height: '100%',
						}}>
							{env.name}
						</div>
						<div style={{
							width: '20%', textAlign: 'center', padding: '0 4px', fontSize: '15px',
							display: 'flex',
							alignItems: 'center',       // Vertically align items in the center
							justifyContent: 'center',   // Center content horizontally (if needed)
							height: '100%',
						}}>
							Snapshot: {env.snapshot}
						</div>
						<div style={{
							width: '25%',
							textAlign: 'center',
							padding: '0 4px',
							fontSize: '15px',
							display: 'flex',
							alignItems: 'center',       // Vertically align items in the center
							justifyContent: 'center',   // Center content horizontally (if needed)
							height: '100%',
						}}>
							<img
								src={(env.correctCount === env.desiredCount) ? goodInventory : badInventory}
								style={{
									width: '100%',
									height: 'auto',
									maxWidth: '15px',    // Limit the maximum width
									maxHeight: '15px'
								}} // Adjust styles as needed
							/>
							Inventory: {env.correctCount} / {env.desiredCount}
						</div>
						<div style={{ width: '5%', textAlign: 'center', padding: '0 4px', fontSize: '15px' }}>
							<a href={env.link} target="_blank" rel="noopener noreferrer">
								<img
									src={requestProcessIcon}
									alt="request Process"
									style={{
										width: '100%',
										height: 'auto',
										maxWidth: '20px',    // Limit the maximum width
										maxHeight: '20px'
									}} // Adjust styles as needed
								/>
							</a>
						</div>

					</div>
				</div>
			</div>

			{/* Bottom Dynamic Div */}
			<div id="dynamicDiv" style={{ display: 'flex', width: '100%', height: 'auto', marginTop: '-1px' }}>
				{/* Bottom Left color bar */}
				<div
					id="colorbarDiv"
					style={{
						width: '5px',
						backgroundColor: env.color,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						color: 'white',
					}}
				/>

				{/* Right section (expandDiv) */}
				<div
					style={{
						flex: 1,
						paddingLeft: '4px',
					}}
				>
					<div
						id="expandDiv"
						style={{
							marginTop: '0', // Align with top div
							fontSize: '15px',
							visibility: isExpanded ? 'visible' : 'hidden',
							height: isExpanded ? 'auto' : 0,
						}}
					>
						<ComponentInventoryList env={env} setComponentNumber={setComponentNumber} />
					</div>
				</div>
			</div>
		</div>


	);
};

//{isExpanded ? 'v ' : '> '}

export default EnvironmentDiv;
