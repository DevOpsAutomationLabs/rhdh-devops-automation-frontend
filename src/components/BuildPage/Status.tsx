import React, { useState, useRef } from "react";
import { Tabs, Tab, Box, IconButton } from "@material-ui/core";

import { useBuildPluginGetLatestStatus } from "../../api/build/hooks/useBuildPluginGetLatestStatus";

export const Status = ({ projectId }) => {

	const { error, loading, latestStatusList } = useBuildPluginGetLatestStatus(projectId);

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		const errorJson = JSON.parse(error);

		return (
			<>
				<div>Error, failed to find the latest status of  project Id {projectId} </div>
				<div></div>
				<div />
				<div>Original Error from Backend: </div><div>{errorJson}</div>
			</>
		);
	}	
	
	console.log("status {projectId}",projectId);
	console.log("latestStatusList",latestStatusList);

	//const data = JSON.parse(latestStatusList);
	return (
		<Box border={1} borderColor="grey.500">
			<div style={{
				padding: '10px',
				display: 'inline-block',
				fontSize: '16px',
				fontWeight: 'bold',
			}}>
				Latest Status Assignments
			</div>
			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr>
						<th style={{ width: '15%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Status</th>
						<th style={{ width: '30%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Process</th>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Build</th>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Stamp</th>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Job</th>
						<th style={{ width: '25%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Date</th>
					</tr>
				</thead>
				<tbody>
					{latestStatusList.map((row, index) => (
						<tr key={index}>
							<td
								style={{
									padding: '8px',
									color: 'navy',
									backgroundColor: row.status === 'Success' ? '#d4edda' : row.status === 'Failure' ? '#f8d7da' : '#FFEB3B', // light green for success, light red for failed, yellow for others
								}}
							>
								{row.status}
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
							<td style={{ 
								padding: '8px',
								backgroundColor: row.statusColor,
								}}
							>
								<a
									href={row.buildLink} // Using the link from row.buildLink
									target="_blank" // Opens the link in a new tab
									rel="noopener noreferrer" // For security reasons
									style={{ color: '#007bff', textDecoration: 'none' }} // Styling the link
								>
									{row.buildId}
								</a>
							</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.stamp}</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>
								<a
									href={row.jobLink} // Using the link from row.jobLink
									target="_blank" // Opens the link in a new tab
									rel="noopener noreferrer" // For security reasons
									style={{ color: '#007bff', textDecoration: 'none' }} // Styling the link
								>
									{row.jobId}
								</a>
							</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.date}</td>
						</tr>
					))}
				</tbody>
			</table>
		</Box>
	);
};
