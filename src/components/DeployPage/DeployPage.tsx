import React from 'react';
import useAsync from 'react-use/lib/useAsync';
/*
import {
	InfoCard,
	Header,
	Page,
	Content,
	ContentHeader,
	HeaderLabel,
	SupportButton,
} from '@backstage/core-components';
*/
import { configApiRef, useApi } from '@backstage/core-plugin-api';

import { useState, useEffect, useRef } from 'react';

//import {InterfaceApplicationInfo} from './types';
import { useDeployPluginGetApps } from '../../api/deploy/hooks/useDeployPluginGetApps';
import { AppTabs } from './AppTabs';
import { Activities } from './Activities';

import { useEntity } from '@backstage/plugin-catalog-react';
import { Box, Modal, Typography, Button } from "@material-ui/core";

const ENTITY_DEV_MODE = true;   //set this to false in production. In developement stage, it can be set to true to simulate the entity


export const DeployPage = () => {

	const config = useApi(configApiRef);
	const SYS_INFO_BACKEND_URL = 'backend.baseUrl';

	//for disclaimer
	const [open, setOpen] = useState(false);
	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);

	let componentName = null;

	try {
		const entity = useEntity().entity;
		// Extract the annotations from the entity
		const annotations = entity?.metadata?.annotations;
		// Access a specific annotation, e.g., 'example.com/my-annotation'
		componentName = annotations?.['deploy.devops-automation/component_name'];
	} catch (err) {
		console.error('Error fetching entity:', err);

		if (ENTITY_DEV_MODE) {
			componentName = 'dummy2';
		}
		else {
			return (<div>Error fetching entity </div>);
		}
	}

	if (!componentName)
		return <div> componentName was not set. Check your git project to add: deploy.devops-automation/component_name: 'YOUR_COMPONENT_NAME'</div>


	//const appsList=[];

	const { error, loading, appsList } = useDeployPluginGetApps(componentName);

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		const errorJson = JSON.parse(error);

		return (
			<>
				<div>Error, failed to find the applications using component {componentName} </div>
				<div></div>
				<div />
				<div>Original Error from Backend: </div><div>{error}</div>
				{errorJson.message.includes('connect ECONNREFUSED') && (
					<div>Suggestion: Is the remote DevOps Deploy server running or it's blocked by a firewall?</div>
				)}
				{errorJson.message.includes('ETIMEDOUT') && (
					<div>Suggestion: Is the remote DevOps Deploy server reachable from this server? Also please check DEPLOY_SERVER_URL in the app config yaml file.</div>
				)}
				{errorJson.message.includes('No component for') && (
					<div>Suggestion: the component may not existing, please check the component name</div>
				)}
				{errorJson.message.includes('Error 401: Unauthorized') && (
					<div>Suggestion: is the token for DevOps Deploy correct? Please check DEPLOY_TOKEN in the app config yaml file.</div>
				)}
			</>
		);
	}


	//console.log('appsList is: ', appsList);

	return (
		<div style={{ fontFamily: 'Arial, sans-serif', margin: '0', padding: '0', backgroundColor: '#e0f7fa' }}>
			<header style={{ backgroundColor: '#0277bd', color: '#fff', padding: '10px 20px', textAlign: 'center' }}>
				<h1>Deployment Dashboard for component {componentName} v2 </h1>
			</header>

			<main style={{ padding: '20px' }}>

				<section style={{ backgroundColor: '#fff', padding: '20px', marginBottom: '20px', borderRadius: '5px' }}>
					{(appsList.length > 0) && <AppTabs apps={appsList} />}
					{(appsList.length === 0) && <p>There is no applicaiton using component {componentName} </p>}
				</section>

				<section style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '5px' }}>
					<Activities />
				</section>


			</main>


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
		</div>
	);
};


