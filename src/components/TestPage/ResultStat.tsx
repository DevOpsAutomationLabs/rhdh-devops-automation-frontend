import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTestPluginGetResultStat } from '../../api/test/hooks/useTestPluginGetResultStat';
import { InterfaceResultInfo, InterfaceResultStat } from '../../api/test/types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Label, LabelList } from 'recharts';


const ResultStat = ({ space, projectID, branch, executables }) => {

	console.log('exe from resultstat', executables);
	if (executables === null )
		return 'loading';
	
	if (executables.length === 0)
		return 'no asset found';

	const TEST_backendUrl = executables[0].baseUrl;


	function formatTimestamp(timestamp: number): { dateStr: string; timeStr: string } {
		const date = new Date(timestamp);

		// Format for "Sep 11"
		const dateOptions: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
		const dateStr = date.toLocaleDateString('en-US', dateOptions);

		// Format for "2024 - [1:40 PM]"
		const year = date.getFullYear();
		const timeOptions: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: 'numeric', hour12: true };
		const timeStr = `${year} - [${date.toLocaleTimeString('en-US', timeOptions)}]`;

		return { dateStr, timeStr };
	}



	interface ResultStatResponse {
		error: Error | null;
		loading: boolean;
		resultStat: InterfaceResultStat[];
	}


	const colorMap = {
		PASS: 'green',   // Green
		FAIL: '#DC3545',   // Red
		ERROR: '#FFC107',  // Orange
		'Not Run': '#D3D3D3' // Gray for "Not run"
	};
	const standardVerdicts = ['PASS', 'FAIL', 'ERROR'];
	// Helper function to capitalize the first letter
	//const capitalizeFirstLetter = (str) => str.charAt(0).toUpperCase() + str.toLowerCase().slice(1);

	const capitalizeFirstLetterOfEachWord = (str) => {
		return str
			.split(' ') // Split the string by spaces
			.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize each word
			.join(' '); // Join the words back together with spaces
	};

	//const generateStatus = (verdict) => `${verdict.toUpperCase()}`;


	const resultStat: InterfaceResultStat[] = Object.entries(
		executables.reduce((acc, item) => {
			const verdictKey = standardVerdicts.includes(item.lastresultVerdict) ? item.lastresultVerdict : 'Not Run';
			//console.log('item verdict:', item.lastresultVerdict, ' verdictKey:', verdictKey);
			acc[verdictKey] = (acc[verdictKey] || 0) + 1;
			return acc;
		}, {})
	).map(([stat, count]) => ({
		verdict: capitalizeFirstLetterOfEachWord(stat),
		count,
		//status: generateStatus(stat),
		color: colorMap[stat],
		link: stat === 'Not Run' ? `${TEST_backendUrl}/#/${space}/project/${projectID}/execute/execution` : `${TEST_backendUrl}/#/${space}/project/${projectID}/analyze/results?verdict=${stat.toUpperCase()}`// Similar link pattern
	}));

	console.log('resultStat is ', resultStat);

	// Click handler function
	const handleClick = (entry) => {
		window.open(entry.link, '_blank'); // Open the link in a new tab
	};

	const CustomTooltip = ({ active, payload }) => {
		if (active && payload && payload.length) {
			const { verdict, count } = payload[0].payload;
			return (
				<div
					style={{
						color: '#FFFFFF',
						backgroundColor: '#000000',
						padding: '5px 10px',  // Reduced padding for more compact size
						border: '1px solid #FFFFFF',
						borderRadius: '5px',
						textAlign: 'center', // Center the content
					}}
				>
					<p style={{ margin: 0, padding: 0 }}>{verdict}</p>  {/* Remove margin/padding from p tags */}
					<p style={{ margin: 0, padding: 0 }}>Value: {count}</p> {/* Same for second p tag */}
				</div>
			);
		}
		return null;
	};



	return (
		<Box
			flex="0 0 50%"
			border={1}
			borderColor="grey.500"
			display="flex"
			flexDirection="column"
			style={{ gap: '0px', padding: '16px' }}
		>
			<Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '16px' }}>
				Execution results
			</Typography>
			<Box display="flex" position="relative">
				{/* Left Box */}
				<Box flex="1" display="flex" justifyContent="center" alignItems="center">
					<ResponsiveContainer width="100%" height={200}>
						<PieChart>
							<Pie
								data={resultStat}
								dataKey="count"
								outerRadius={100}
								innerRadius={60}
								paddingAngle={1}
								startAngle={-270}
								clockwise={false}
								onClick={(entry) => handleClick(entry)}
							>
								{resultStat.map((entry, index) => (
									<Cell 
									  key={`cell-${index}`} 
									  fill={entry.color} 
									  style={{ cursor: "pointer" }} // Change cursor to hand
									/>
								))}
							</Pie>
							<Tooltip content={<CustomTooltip />} />
							<text
								x="50%"
								y="50%"
								textAnchor="middle"
								dominantBaseline="middle"
								fontSize="20px"
								fill="#000"
								fontWeight="bold"
							>
								{resultStat.some(item => item.verdict === 'Not Run') ? resultStat.length - 1 : resultStat.length} / {executables.length}
							</text>
						</PieChart>
					</ResponsiveContainer>
				</Box>

				{/* Vertical Gray Bar */}
				<Box
					style={{
						width: '1px',
						backgroundColor: '#D3D3D3',
						margin: '0 16px',
					}}
				/>

				{/* Right Box */}
				<Box
					flex="1"
					display="flex"
					flexDirection="column"
					justifyContent="flex-start"
					alignItems="flex-start"
					style={{ padding: '16px' }}
				>
					<Typography variant="subtitle1" style={{ fontWeight: 'bold', marginBottom: '8px', textAlign: 'left' }}>
						Test Execution Status
					</Typography>

					{/* List of items */}
					{[
						...resultStat.filter(item => item.verdict !== 'Not Run'),
						...resultStat.filter(item => item.verdict === 'Not Run'),
					].map((entry, index) => (
						<Box
							key={index}
							display="flex"
							alignItems="center"
							style={{ marginBottom: '8px' }}
						>
							<Box
								style={{
									width: '12px',
									height: '12px',
									backgroundColor: entry.color,
									marginRight: '8px',
								}}
							/>
							{/* Link */}
							     <Typography variant="body2">
							       <a 
							         href={entry.link} 
							         target="_blank" 
							         rel="noopener noreferrer" 
							         style={{ textDecoration: 'none', color: 'inherit' }}
							       >
							         {entry.verdict} ({entry.count})
							       </a>
							     </Typography>
						</Box>
					))}
				</Box>
			</Box>
		</Box>
	);
}


export default ResultStat;

