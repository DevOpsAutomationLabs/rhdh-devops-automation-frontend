import React from 'react';
import { Box, Tabs, Tab, Select, MenuItem } from '@material-ui/core';
import { useState, useEffect, useRef } from 'react';
import { useTestPluginGetExecutables } from '../../api/test/hooks/useTestPluginGetExecutables';
import {InterfaceExecutableInfo} from '../../api/test/types';
import runimage from '../../assets/test/run.png';


const Executables = ({ space, projectID, branch, setExecutables }) => {

	const [tabIndex, setTabIndex] = useState(2);

	// Handler for tab change
	/*
	const handleTabChange = (event: React.ChangeEvent<{}>, newValue: number) => {
		//setTabIndex(newValue);
	};
	*/

	const handleTabChange = (event, newValue) => {
		setTabIndex(newValue);
	};


	interface ExecutablesResponse {
		error: Error | null;
		loading: boolean;
		executables: InterfaceExecutableInfo[];
	}


	const { error, loading, executables } = useTestPluginGetExecutables(space, projectID, branch) as ExecutablesResponse;

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		return <div>Error {error}</div>;
	}
	
	setExecutables(executables);

	return (
		<>
			<Tabs value= {tabIndex} onChange={handleTabChange} aria-label="test-tabs"     indicatorColor="primary"   textColor="primary" >
				<Tab label="Suite" />
				<Tab label="Tests" />
				<Tab label="Advanced" />
			</Tabs>

			<Box mt={2}>
				{/* Table displaying test data based on the selected tab */}
				<Box>
					<h3>Suite Tests</h3>
					{/* Render suite tests table */}
					<table style={{ borderCollapse: 'collapse', width: '100%' }}>
						<thead>
							<tr>
								<th style={{ border: '1px solid lightgray', padding: '10px' }}>Type</th>
								<th style={{ border: '1px solid lightgray', padding: '10px' }}>Test Asset Name</th>
								<th style={{ border: '1px solid lightgray', padding: '10px' }}>Components</th>
								<th style={{ border: '1px solid lightgray', padding: '10px' }}>Last Result</th>
								<th style={{ border: '1px solid lightgray', padding: '10px' }}>Next Run</th>
								<th style={{ border: '1px solid lightgray', padding: '10px' }}>Actions</th>
							</tr>
						</thead>
						<tbody>
							{executables.map((exec, index) => {
								let visible = false;
								switch (tabIndex) {
									case 0:
										if (['VUSCHEDULE','APISUITE','COMPOUND'].includes(exec.external_type))
											visible = true;
										break;
									case 1:
										if (!['VUSCHEDULE','APISUITE','COMPOUND'].includes(exec.external_type))
											visible = true;
										break;
									case 2:
										visible = true;
										break;
									default:
										break;
								}


								return (
									visible && (
										<tr key={index}>
											<td style={{ border: '1px solid lightgray', padding: '10px' }}>{exec.external_type}</td>
											<td style={{ border: '1px solid lightgray', padding: '10px' }}>
												<a href={`${exec.baseUrl}/${exec.assetlink}`} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
													{exec.name}
												</a>
											</td>

											<td style={{ border: '1px solid lightgray', padding: '10px' }}></td>
											<td style={{ border: '1px solid lightgray', padding: '10px' }}>
												{exec.lastresultLink !== null ? (
													<a href={exec.baseUrl+'/'+exec.lastresultLink} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
														{(() => {
															switch (exec.lastresultVerdict) {
																case 'PASS':
																	return '✅ Pass';
																case 'FAIL':
																	return '❌ Fail';
																case 'ERROR':
																	return '❌ Error';
																default:
																	return exec.lastresultVerdict; // fallback to the original value if no match
															}
														})()}
													</a>
												) : (
													''
												)}
											</td>
											<td style={{ border: '1px solid lightgray', padding: '10px' }}>
												{exec.nextrunLink !== null ? (
													<a href={exec.nextrunLink} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
														Scheduled
													</a>
												) : (
													''
												)}
											</td>
											<td style={{ border: '1px solid lightgray', padding: '10px' }}>
												<a href={`${exec.baseUrl}/${exec.assetlink}`} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>
													<img src={runimage} alt="Run" style={{ width: '20px', height: '20px' }} />
												</a>
											</td>
										</tr>
									)
								);
							})}
						</tbody>
					</table>
				</Box>
			</Box>
		</>

	);
};



export default Executables;
