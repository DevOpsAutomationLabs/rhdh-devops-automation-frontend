import React, { useState, useRef } from "react";
import { Tabs, Tab, Box, IconButton } from "@material-ui/core";


import { useBuildPluginGetLatestBuilds } from "../../api/build/hooks/useBuildPluginGetLatestBuilds";
import { InterfaceBuildBuildInfo } from './../../api/build/types';

export const Builds = ({ projectId }) => {

	const { error, loading, latestBuildsList } = useBuildPluginGetLatestBuilds(projectId);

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
	
	console.log("status {projectId}",projectId);
	console.log("latestBuildsList",latestBuildsList);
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
				Latest Builds by Build Process
			</div>

			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr>
						<th style={{ width: '25%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Build Process</th>
						<th style={{ width: '8%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Status</th>
						<th style={{ width: '8%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Stamp</th>
						<th style={{ width: '13%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Date</th>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Duration</th>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Why</th>
						<th style={{ width: '8%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Test</th>
						<th style={{ width: '8%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Issues</th>
						<th style={{ width: '10%', backgroundColor: '#eeeeee', border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Changes</th>
					</tr>
				</thead>
				<tbody>
					{latestBuildsList.map((row: InterfaceBuildBuildInfo, index) => (
						<tr key={index}>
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
							<td
								style={{
									padding: '8px',
									color: 'navy',
									backgroundColor: row.statusColor ,
								}}
							>
								{row.status}
							</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.stamp}</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.date}</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.duration}</td>
							<td
								style={{
									border: '1px solid #ddd',
									padding: '8px',
									color: row.requestSource === 'Manual' ? 'blue' : 'inherit'
								}}
								title={row.requestSource === 'Manual' ? 'Requested by ' + row.requester : ''}
							>
								{row.requestSource}
							</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.testsPassed} / {row.testsRun}</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.issues}</td>
							<td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.changes} / {row.fileChanges}</td>
						</tr>
					))}
				</tbody>
			</table>
		</Box>
	);
};
