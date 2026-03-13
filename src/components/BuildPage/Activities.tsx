import React, { useState, useRef } from "react";
import { Tabs, Tab, Box, IconButton } from "@material-ui/core";



import { InterfaceBuildActivityInfo } from './../../api/build/types';
import { useBuildPluginGetRecentActivities } from "../../api/build/hooks/useBuildPluginGetRecentActivities";

export const Activities = ({ projectId }) => {

	const { error, loading, recentActivitiesList } = useBuildPluginGetRecentActivities(projectId);

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		const errorJson = JSON.parse(error);

		return (
			<>
				<div>Error, failed to find the latest jobs of  project Id {projectId} </div>
				<div></div>
				<div />
				<div>Original Error from Backend: </div><div>{errorJson}</div>
			</>
		);
	}

	console.log("status {projectId}", projectId);
	console.log("recentActivitiesList", recentActivitiesList);
	/*
	const data = [
	  { status: 'Success', process: 'In Progress', build: '1.0', stamp: 'Stamped', job: 'Engineer', date: '2025-02-14' },
	  { status: 'Failure', process: 'Not Started', build: '1.1', stamp: 'Not Stamped', job: 'Designer', date: '2025-02-12' },
	  { status: 'Pending', process: 'Not Started', build: '1.1', stamp: 'Not Stamped', job: 'Designer', date: '2025-02-12' },
	  // Add more rows as needed
	];
	*/
	//const data = JSON.parse(latestStatusList);
	return (
		<Box border={1} borderColor="grey.500">
			<div style={{
				padding: '10px',
				display: 'inline-block',
				fontSize: '16px',
				fontWeight: 'bold',
			}}>
				Recent Process Activity
			</div>

			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Build</th>
						<th style={{ width: '30%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Process</th>
						<th style={{ width: '20%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Latest Stamp</th>
						<th style={{ width: '15%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Status</th>
						<th style={{ width: '20%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Date</th>
						<th style={{ width: '15%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Duration</th>
					</tr>
				</thead>
				<tbody>
					{recentActivitiesList.map((row: InterfaceBuildActivityInfo, index) => (
						<tr key={index}>
							<td style={{ padding: '8px' }}>
								<a
									href={row.buildLink} // Using the link from row.buildLink
									target="_blank" // Opens the link in a new tab
									rel="noopener noreferrer" // For security reasons
									style={{ color: '#007bff', textDecoration: 'none' }} // Styling the link
								>
									{row.buildId}
								</a>
							</td>
							<td style={{ padding: '8px' }}>
								<a
									href={row.processLink} // Using the link from row.processLink
									target="_blank" // Opens the link in a new tab
									rel="noopener noreferrer" // For security reasons
									style={{ color: '#007bff', textDecoration: 'none' }} // Styling the link
								>
									{row.processName}
								</a>
							</td>
							<td style={{ padding: '8px' }}>{row.stamp}</td>
							<td
								style={{
									padding: '8px',
									color: 'navy',
									backgroundColor:  row.statusColor ,
								}}
							>
								{row.statusName}
							</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.date}</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.duration}</td>

						</tr>
					))}
				</tbody>
			</table>
		</Box>
	);
};
