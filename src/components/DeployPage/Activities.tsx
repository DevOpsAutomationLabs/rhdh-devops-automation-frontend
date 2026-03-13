import React from 'react';
import { configApiRef, useApi } from '@backstage/core-plugin-api';

import { useState, useEffect, useRef } from 'react';

import { useDeployPluginGetActivities } from '../../api/deploy/hooks/useDeployPluginGetActivities';




export const Activities = () => {
	
	const [filteredActivitiesList, setFilteredActivitiesList] = useState(null);
	//const [accList, setAccList] = useState(null);
	//const activitiesArray=[];
	
	
	const { error, loading, accList } = useDeployPluginGetActivities();

	const activitiesArray=accList;

	//console.log('acc get begin');
	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		return <div>Error {error}</div>;
	}		
	//console.log('acc get end');
	
	if (accList  && accList.length>0 && filteredActivitiesList===null)
		setFilteredActivitiesList(accList);
	
	const onFilterAppSet = (filterValue) => {
		// Function body
		setFilteredActivitiesList(
			activitiesArray.filter((item) =>
				item.target.toLowerCase().includes(filterValue.toLowerCase())
			)
		);

		console.log("filter is set on target");

	};

	const onFilterEnvSet = (filterValue) => {
		// Function body
		setFilteredActivitiesList(
			activitiesArray.filter((item) =>
				item.resourceOrEnvironment.toLowerCase().includes(filterValue.toLowerCase())
			)
		);

		console.log("filter is set on resourceOrEnvironment");

	};

	const onFilterProcessSet = (filterValue) => {
		// Function body
		setFilteredActivitiesList(
			activitiesArray.filter((item) =>
				item.process.toLowerCase().includes(filterValue.toLowerCase())
			)
		);

		console.log("filter is set on process");

	};


	return (
		<>
			<h2>Current Activities</h2>

			<table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', border: '1px solid #ddd' }}>
				<thead style={{ backgroundColor: '#e6f7ff' }}>
					<tr>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Type</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Component, Application, or Generic</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Resource or Environment</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Process</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Started On</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>By</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Status</th>
					</tr>
					<tr>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}></th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
							<input type="text"
								placeholder="Filter"
								style={{ width: '100%' }}
								onChange={(e) => onFilterAppSet(e.target.value)}
							/>
						</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
							<input
								type="text"
								placeholder="Filter"
								style={{ width: '100%' }}
								onChange={(e) => onFilterEnvSet(e.target.value)}
							/>
						</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
							<input
								type="text"
								placeholder="Filter"
								style={{ width: '100%' }}
								onChange={(e) => onFilterProcessSet(e.target.value)}
							/>
						</th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}></th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}></th>
						<th style={{ padding: '8px', borderBottom: '1px solid #ddd' }}></th>
					</tr>
				</thead>
				<tbody style={{ border: '1px solid #ddd' }}>
					{Array.isArray(filteredActivitiesList) && filteredActivitiesList.length > 0 ? (
						filteredActivitiesList.map((activity) => (
							<tr key={activity.id}>
								<td style={{ padding: '8px' }}>
									<a
										href={activity.link}
										target="_blank"
										rel="noopener noreferrer"
										style={{ color: '#007bff', textDecoration: 'underline', cursor: 'pointer' }} // Style the link
									>
										{activity.actType}
									</a>
								</td>
								<td style={{ padding: '8px' }}>{activity.target}</td>
								<td style={{ padding: '8px' }}>{activity.resourceOrEnvironment}</td>
								<td style={{ padding: '8px' }}>{activity.process}</td>
								<td style={{ padding: '8px' }}>{activity.startedOn}</td>
								<td style={{ padding: '8px' }}>{activity.startedBy}</td>
								<td style={{ padding: '8px' }}>{activity.status}</td>
							</tr>
						))
					) : (
						<tr>
							<td colSpan={7} style={{ padding: '8px', textAlign: 'center' }}>
								No activities available.
							</td>
						</tr>
					)}
				</tbody>
			</table>

		</>
	);
}