import React from 'react';
import useAsync from 'react-use/lib/useAsync';
import { configApiRef, useApi } from '@backstage/core-plugin-api';
import { useState, useEffect, useRef } from 'react';
import EnvironmentDiv from './Environment';
import { InterfaceApplicationInfo } from './types';
import { useEntity } from '@backstage/plugin-catalog-react';
import { Box, Tabs, Tab, Select, MenuItem, Typography, Modal, Button } from '@material-ui/core';




import { useTestPluginGetProject } from '../../api/test/hooks/useTestPluginGetProject';
import ResultStat from './ResultStat';
import Executables from './Executables';
import LastRun from './LastRun';
import ExecutionResult from './ExecutionStat_old';
import { useTestPluginGetExecutables } from '../../api/test/hooks/useTestPluginGetExecutables';
import { InterfaceExecutableInfo } from '../../api/test/types';

const ENTITY_DEV_MODE = true;   //set this to false in production. In developement stage, it can be set to true to simulate the entity

export const TestPage = () => {
	// States for handling the dropdown and tab changes
	const [branch, setBranch] = useState(null);
	const [executables, setExecutables] = useState([]);

	// Handler for branch dropdown
	const handleBranchChange = (event) => {
		setBranch(event.target.value);
	};

	//for disclaimer
	const [open, setOpen] = useState(false);
	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);

	let entity;
	let projectID = 0;
	let space = null;
	let com = '';
	try {
		entity = useEntity().entity;
		// Extract the annotations from the entity
		const annotations = entity?.metadata?.annotations;
		// Access a specific annotation, e.g., 'example.com/my-annotation'
		const projectID_str = annotations?.['test.devops-automation/projectID'];
		console.log('read annotations projectID:', projectID_str);
		projectID = Number(projectID_str);
		space = annotations?.['test.devops-automation/space'];
	} catch (err) {
		console.error('Error fetching entity:', err);
		if (ENTITY_DEV_MODE) {
			projectID = 1150;
			space = 'testhub';
		}
		else {
			return (<div>Error fetching entity </div>);
		}

	}

	if (projectID === 0)
		return <div> projectId was not set. Check your git project to add: test.devops-automation/projectID: 'YOUR_PROJECT_ID'</div>

	if (!space)
		return <div> Space was not set. Check your git project to add: test.devops-automation/space: 'YOUR_SPACE</div>

	const { error, loading, branches, projectOwner, projectName } = useTestPluginGetProject(space, projectID);

	if (loading) {
		return <div>Loading</div>;
	}

	interface ExecutablesResponse {
		errorEx: Error | null;
		loadingEx: boolean;
		executables: InterfaceExecutableInfo[];
	}
	/*
	const executables2=[];
	const { errorEx, loadingEx, executables } = useTestPluginGetExecutables(projectID, branch) as ExecutablesResponse;
	*/
	if (error) {
		const errorJson = JSON.parse(error);

		return (
			<>
				<div>Error, failed to find the testing project using space {space} and projectId {projectID} </div>
				<div></div>
				<div />
				<div>Original Error from Backend: </div><div>{error}</div>
				{errorJson.message.includes('connect ECONNREFUSED') && (
					<div>Suggestion: Is the remote DevOps Deploy server running or it's blocked by a firewall?</div>
				)}
				{errorJson.message.includes('ETIMEDOUT') && (
					<div>Suggestion: Is the remote DevOps Deploy server reachable from this server? Also please check TEST_SERVER_URL in the app config yaml file.</div>
				)}
				{errorJson.message.includes('403') && (
					<div>Suggestion: check the project name and space name, make sure they are correct.</div>
				)}
				{errorJson.message.includes('token') && (
					<div>
						<div>Suggestion: is the token for DevOps Test correct? Please check TEST_TOKEN in the app config yaml file.</div>
						<div>Suggestion: is the URL correct? Please check TEST_SERVER_URL in the app config yaml file.</div>
					</div>
				)}
				{errorJson.message.includes('fetch failed') && (
					<div>Suggestion: is the hostname or port correct? Please check TEST_SERVER_URL in the app config yaml file.</div>
				)}

			</>
		);
	}

	if (branches.length === 0) {
		return (<p>Empty Project</p>);
	}

	if (branch === null) {
		setBranch(branches[0]);
	}

	//console.log('space is ',space);
	return (
		<Box style={{ padding: '20px', backgroundColor: 'white' }}>
			{/* First Row: Project name and Branch selection */}
			<Box display="flex" justifyContent="space-between" mb={2}>
				<Box>
					<Typography component="span" fontWeight="bold">Project Name:</Typography> {projectName}

				</Box>
				<Box>
					<Select value={branch} onChange={handleBranchChange}>

						{branches.map((br) => (
							<MenuItem value={br}>{br}</MenuItem>
						))}
					</Select>
				</Box>
			</Box>
			{/* Second Row: Execution result and Last run */}
			<Box display="flex" justifyContent="space-between" mb={2} style={{ gap: '20px' }}>
				< ResultStat space={space} projectID={projectID} branch={branch} executables={executables} />
				< LastRun space={space} projectID={projectID} branch={branch} />
			</Box>
			<Box border={1} borderColor="grey.500" p={2} mt={2}>
				<Executables space={space} projectID={projectID} branch={branch} setExecutables={setExecutables} />
			</Box>
			<div style={{ textAlign: 'center', marginTop: '50px' }}>

				<Modal open={open} onClose={handleClose}>
					<Box
						style={{
							position: 'absolute',
							top: '50%',
							left: '50%',
							transform: 'translate(-50%, -50%)',
							width: 900,
							backgroundColor: 'white',
							border: '2px solid #000',
							boxShadow: 24,
							padding: 30,
							borderRadius: 8,
						}}
					>
						<Typography variant="h5" gutterBottom align="center">
							IBM Legal Disclaimer
						</Typography>

						<Typography variant="body1" paragraph>
							<p>This content was provided for informational purposes only. The opinions and insights discussed are those of the presenter and guests and do not necessarily represent those of the IBM Corporation.</p>

							<p>Nothing contained in these materials or the products discussed is intended to, nor shall have the effect of, creating any warranties or representations from IBM or its suppliers, or altering the terms and conditions of any agreement you have with IBM.</p>
							<p>The information presented is not intended to imply that any actions taken by you will result in any specific result or benefit and should not be relied on in making a purchasing decision. IBM does not warrant that any systems, products or services are immune from, or will make your enterprise immune from, the malicious or illegal contact of any party.</p>
							<p>All product plans, directions and intent are subject to change or withdrawal without notice. References to IBM products, programs or services do not imply that they will be available in all countries in which IBM operates. IBM, the IBM logo, and other IBM products and services are trademarks of the International Business Machines Corporation, in the United States, other countries or both. Other company, product, or services names may be trademarks or services marks of others.</p>
							<p>For copyright and trademark information go to:</p>
							<p/>
							<a href="http://www.ibm.com/legal/us/en/copytrade.shtml">http://www.ibm.com/legal/us/en/copytrade.shtml</a>
						</Typography>
						<Typography variant="body1" paragraph>
							Version: 0.1.22<br />
							© 2025 All Rights Reserved.
						</Typography>

						<Button onClick={handleClose} color="primary" variant="contained" style={{ marginTop: 20, width: '100%' }}>
							Close
						</Button>
					</Box>
				</Modal>
			</div>
			<footer style={{ backgroundColor: '#0277bd', color: '#fff', padding: '10px 20px', textAlign: 'center' }}>
				<div>
					<p>&copy; 2025 IBM. All rights reserved.</p>
				</div>
				<div>
					<a href="#" onClick={(e) => { e.preventDefault(); handleOpen(); }} style={{ fontSize: '18px', textDecoration: 'underline' }}>
						IBM Legal Disclaimer
					</a>
				</div>
			</footer>
		</Box>
	);
};