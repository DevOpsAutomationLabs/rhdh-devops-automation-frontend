import React, { useState, useRef } from "react";
import { Tabs, Tab, Box, Modal, Typography, Button } from "@material-ui/core";
import { useEntity } from '@backstage/plugin-catalog-react';
import { Project } from './Project';
import { useBuildPluginGetProjects } from '../../api/build/hooks/useBuildPluginGetProjects';

const ENTITY_DEV_MODE = true;   //set this to false in production. In developement stage, it can be set to true to simulate the entity

export const BuildPage = () => {

	const [tabIndex, setTabIndex] = useState(0);
	const [projectId, setProjectId] = useState(-1);
	let projects;

	const tabsRef = useRef(null);
	let entity;
	let projectIds;

	//for disclaimer
	const [open, setOpen] = useState(false);
	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);

	try {
		entity = useEntity().entity;
		// Extract the annotations from the entity
		const annotations = entity?.metadata?.annotations;
		// Access a specific annotation, e.g., 'example.com/my-annotation'
		projectIds = annotations?.['build.devops-automation/projectIDs'];
		//console.log('read annotations projectID:', projectID_str);

	} catch (err) {
		console.error('Error fetching entity:', err);
		if (ENTITY_DEV_MODE) {
			projectIds = "21,22";  //projects start				
		}
		else {
			return (<div>Error fetching entity </div>);
		}
	}

	console.log("projectIds", projectIds);

	if (projectIds === undefined || projectIds === null) {
		return (
			<>
				No project(s) defined in your Git repository. Please configure in build.devops-automation/projectIDs, like: 21,32,33
			</>
		);
	}
	projectIds = projectIds.trim();
	/*	
		const projectTabs = (projectIds === null) || projectIds.trim() === ""
			? []
			: projectIds.split(';').map(project => ({ name: project.trim() }));
	*/
	const handleChange = (event, newIndex) => {
		setTabIndex(newIndex);
		setProjectId(projects[newIndex].id);
		console.log("selected index is ", newIndex);
		console.log("selected id is ", projects[newIndex].id);
	};
	/*
		const scrollTabs = (direction) => {
			if (tabsRef.current) {
				const scrollAmount = 100;
				tabsRef.current.scrollLeft += direction === "left" ? -scrollAmount : scrollAmount;
			}
		};
	*/

	const { error, loading, projectsList } = useBuildPluginGetProjects(projectIds);
	projects = projectsList;

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		console.log("error", error);
		console.log("error.message", error.message);


		const message = error.indexOf("NetworkError") < 0 ? JSON.parse(error).message : error.toString();
		console.log("message:", message);

		return (
			<>
				<div>Error, failed to fetch the projects using project Ids {projectIds} </div>
				<div></div>
				<div />
				<div>Original Error from Backend: </div><div>{error}</div>
				{message.includes('connect ECONNREFUSED') && (
					<div>
						<div>Suggestion: Is the remote DevOps Build server running or it's blocked by a firewall?</div>
						<div>Suggestion: Is the port of Build server correct? please check BUILD_SERVER_URL in the app config yaml file.</div>
					</div>
				)}
				{message.includes('ETIMEDOUT') && (
					<div>Suggestion: Is the remote DevOps Build server reachable from this server? Also please check BUILD_SERVER_URL in the app config yaml file.</div>
				)}
				{message.includes('NetworkError when attempting to fetch resource') && (
					<div>
						<div>Is the BackStage backend started and port is open?</div>
						<div>Please check the Backend log for any error in the startup</div>
						<div>Have you configured the BUILD_SERVER_URL and BUILD_TOKEN in the app-config?</div>
					</div>
				)}
				{message.includes('Error fetching project') && (
					<div>Is the project ID correct? If the ID is correct, is the access_token correct?</div>
				)}
				{message.includes('EHOSTUNREACH') && (
					<div>Suggestion: Is the IP/Hostname of Build server correct? please check BUILD_SERVER_URL in the app config yaml file.</div>
				)}


			</>
		);
	}

	if (projectId === -1)
		setProjectId(projects[0].id);


	return (
		<Box padding={2} display="flex" flexDirection="column">
			<Box display="flex" alignItems="center">
				<Box overflow="hidden" flexGrow={1}>
					<Tabs ref={tabsRef} value={tabIndex} onChange={handleChange} variant="scrollable" scrollButtons="auto">
						{projectsList.map((tab, i) => (
							<Tab key={i} label={tab.name} />
						))}
					</Tabs>
				</Box>
			</Box>
			<Box marginTop={2}>
				{
					projectsList.length == 0
						? <div>No project(s) defined. Please configure in build.devops-automation/projectList</div>
						: <Project projectId={projectId} />
				}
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
