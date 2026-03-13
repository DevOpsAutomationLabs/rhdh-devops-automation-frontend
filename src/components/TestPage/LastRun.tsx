import React from 'react';
import { Box, Typography} from '@material-ui/core';
import { useTestPluginGetLastRuns } from '../../api/test/hooks/useTestPluginGetLastRuns';
import {InterfaceResultInfo} from '../../api/test/types';
	
const LastRun = ({ space, projectID, branch }) => {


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



	interface LastrunsResponse {
		error: Error | null;
		loading: boolean;
		lastruns: InterfaceResultInfo[];
	}

	const { error, loading, lastruns } = useTestPluginGetLastRuns(space, projectID, branch) as LastrunsResponse;

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		return <div>Error {error}</div>;
	}		
	
	//console.log('lastruns is:',lastruns);
	return (
		<Box
			flex="0 0 50%"
			border={1}
			borderColor="grey.500"
			display="flex"
			flexDirection="column"  // Stack items vertically
			style={{ gap: '20px', padding: '16px' }}
		>
			{/* Header */}
			<Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '16px' }}>
				Last Run
			</Typography>

			{/* Content */}
			<Box display="flex" justifyContent="space-between" style={{ gap: '10px' }}>
			  {lastruns.map((item: InterfaceResultInfo, index) => {
			    const color = item.verdict === 'PASS' ? 'green' : 'red';

			    const formatted = formatTimestamp(item.startDate);
			    
			    return (
			      <Box
			        component="a"
			        href={item.resultLink}
			        target="_blank"
			        key={index}
			        p={2}
			        style={{
			          flex: 1,
			          display: 'flex',
			          flexDirection: 'column',
			          alignItems: 'center',
			          justifyContent: 'center',
			          borderLeft: index !== 0 ? '1px solid #ccc' : 'none', // Add left border to all but the first box
			        }}
			      >
			        {/* First Line */}
			        <Typography variant="body1">{formatted.dateStr}</Typography>

			        {/* Second Line */}
			        <Typography variant="body2" style={{ color: 'gray', marginBottom: '4px' }}>
			          {formatted.timeStr}
			        </Typography>

			        {/* Horizontal Divider */}
			        <Box
			          style={{
			            height: '4px',
			            width: '100%',
			            backgroundColor: color,
			            margin: '4px 0'
			          }}
			        />

			        {/* Last Line */}
			        <Typography variant="body1">{item.name.replace(/\..*$/, '')}</Typography>
			      </Box>
			    );
			  })}
			</Box>

        </Box>
    );
}


export default LastRun;

