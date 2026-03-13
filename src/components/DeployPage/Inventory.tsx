import React, { useState, useEffect } from 'react';
import { configApiRef, useApi } from '@backstage/core-plugin-api';
import { InterfaceComponentInventory, ComponentInventoryProps } from './types';
import badInventory from '../../assets/deploy/badInventory.png';
import goodInventory from '../../assets/deploy/goodInventory.png';
import { useDeployPluginGetInventory } from '../../api/deploy/hooks/useDeployPluginGetInventory';

const ComponentInventoryList = ({ env, setComponentNumber }) => {

	const config = useApi(configApiRef);
	const SYS_INFO_BACKEND_URL = 'backend.baseUrl';
	//const [theEnv, setTheEnv] = useState('');
	//const [filterValue, setFilterValue] = useState('');
	const [filteredInvList, setFilteredInvList] = useState(null);
	const [inventoryList, setInventoryList] = useState(null);

	
	const { error, loading, invList } = useDeployPluginGetInventory(env.id);
	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		return <div>Error {error}</div>;
	}
	
	
	
	//console.log('invList is', invList);

	if (inventoryList === null) {
		setInventoryList(invList);
		setFilteredInvList(invList);
	}
	

	if (filteredInvList===null)
		return;

	const onFilterNameSet = (filterValue) => {
		// Function body
		setFilteredInvList(
			inventoryList.filter((item) =>
				item.componentName.toLowerCase().includes(filterValue.toLowerCase())
			)
		);
		setComponentNumber(filteredInvList.length);
		console.log("filter name is set");

	};
	
	const onFilterVersionSet = (filterValue) => {
		// Function body
		setFilteredInvList(
			inventoryList.filter((item) =>
				item.versionName.toLowerCase().includes(filterValue.toLowerCase())
			)
		);
		setComponentNumber(filteredInvList.length);
		//console.log("filter version is set");

	};

	setComponentNumber(invList.length);

	
	// Render the fetched data
	return (
		<>
			{/* Table with two header rows and three data rows */}
			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				{/* Table Header */}
				<thead>
					<tr id='tableHead' style={{ backgroundColor: 'lightblue' }}>
						<th style={{ width: '50%', border: '1px solid #ddd', padding: '8px' }}>Component</th>
						<th style={{ width: '10%', border: '1px solid #ddd', padding: '8px' }}>Version</th>
						<th style={{ width: '20%', border: '1px solid #ddd', padding: '8px' }}>Date Deployed</th>
						<th style={{ width: '10%', border: '1px solid #ddd', padding: '8px' }}>Inventory</th>
					</tr>
					<tr id='filterRow' style={{ backgroundColor: 'lightblue' }}>
						<th style={{ border: '1px solid #ddd', padding: '8px' }}>
							<input
								type="text"
								name="component"
								placeholder="Filter"
								style={{ width: '100%' }}
								onChange={(e) => onFilterNameSet(e.target.value)} 
							/>
						</th>
						<th style={{ border: '1px solid #ddd', padding: '8px' }}>
							<input
								type="text"
								name="version"
								placeholder="Filter"
								style={{ width: '100%' }}
								onChange={(e) => onFilterVersionSet(e.target.value)} 
							/>
						</th>
						<th style={{ border: '1px solid #ddd', padding: '8px' }}> </th>
						<th style={{ border: '1px solid #ddd', padding: '8px' }}> </th>
					</tr>
				</thead>
				{/* Table Body */}
				<tbody>
					{filteredInvList.map((inv, index) => (
						<ComponentInventory inv={inv} />
					))}
				</tbody>
			</table>
		</>
	);

};

const ComponentInventory = ({ inv }: ComponentInventoryProps) => {

	return (
		<>
			<tr>
				<td style={{ border: '1px solid #ddd', padding: '8px' }}>{inv.componentName}</td>
				<td style={{ border: '1px solid #ddd', padding: '8px' }}>{inv.versionName}</td>
				<td style={{ border: '1px solid #ddd', padding: '8px' }}>{inv.date}</td>
				<td style={{ border: '1px solid #ddd', padding: '8px' }}>
					<img
						src={(inv.correctCount === inv.desiredCount) ? goodInventory : badInventory}
						style={{
							width: '100%',
							height: 'auto',
							maxWidth: '15px',    // Limit the maximum width
							maxHeight: '15px'
						}} // Adjust styles as needed
					/>
					{inv.correctCount} / {inv.desiredCount}
				</td>
			</tr>

		</>
	);
};

export { ComponentInventoryList, ComponentInventory };



