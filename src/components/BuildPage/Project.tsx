import React, { useState, useRef } from "react";
import { Tabs, Tab, Box } from "@material-ui/core";

import { Status } from './Status';
import { Builds } from './Builds';
import { SourceReport } from "./SourceReport";
import { BuildReport } from "./BuildReport";
import { TestReport } from "./TestReport";
import { Activities } from './Activities';

export const Project = ({ projectId }) => {
	console.log("{projectId}", projectId);
	return (
		<Box
			display="flex"
			flexDirection="row"  // Align children side by side
			borderColor="black"
			border={1}
			padding="20px"
		>
			<Box
				flex={1}
				display="flex"
				flexDirection="column"  // Stack items vertically
				justifyContent="space-between"
			>
				<Status projectId={projectId} />
				<Builds projectId={projectId} />
				<Activities projectId={projectId} />
			</Box>
			<Box width="280px"  borderColor="grey.500" padding="10px">
				<SourceReport projectId={projectId} />
				<BuildReport projectId={projectId} />
				<TestReport projectId={projectId} />
				
			</Box>

		</Box>
	);
};
