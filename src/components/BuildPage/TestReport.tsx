import React, { useState, useRef } from "react";
import { Tabs, Tab, Box, Typography } from "@material-ui/core";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";


import { useBuildPluginGetTestReport } from "../../api/build/hooks/useBuildPluginGetTestReport";

export const TestReport = ({ projectId }) => {

	const { error, loading, recentTestList } = useBuildPluginGetTestReport(projectId);

	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		const errorJson = JSON.parse(error);

		return (
			<>
				<div>Error, failed to find the test report of project Id {projectId} </div>
				<div></div>
				<div />
				<div>Original Error from Backend: </div><div>{errorJson}</div>
			</>
		);
	}	
	

	return (
		<Box width="280px" border={1} borderColor="grey.500" padding="10px">
			<div style={{ textAlign: "center", fontWeight: "bold", marginBottom: "5px" }}>Daily Test Successful Rate</div>
			<ResponsiveContainer width="100%" height={200}>
				<LineChart data={recentTestList} margin={{ top: 10, right: 5, left: 5, bottom: 10 }}>
					<CartesianGrid strokeDasharray="3 3" />

					{/* Left Y-Axis (# Commits) */}
					<YAxis
						yAxisId="left"
						orientation="left"
						width={30}
						domain={[0, 100]} // Ensures the Y-axis always appears
						label={{
							value: "# Test Pass Rate (%)",
							angle: -90,
							position: "insideLeft",
							offset: 0, 
							style: { textAnchor: "middle", fill: "#4682B4", fontWeight: "bold", fontSize: 12 },
						}}
					/>


					<XAxis dataKey="day" tick={{ fontSize: 12 }} />
					<Tooltip />

					{/* Line for Commits */}
					<Line yAxisId="left" type="monotone" dataKey="sucessPercent" stroke="#4682B4" dot={{ r: 3 }} />

				</LineChart>
			</ResponsiveContainer>
		</Box>
	);
};
