import React from 'react';
import { EnvironmentDiv } from './EnvDiv';
import { useDeployPluginGetEnvs } from '../../api/deploy/hooks/useDeployPluginGetEnvs';

export const Environments = ({ app }) => {

	const { error, loading, envList } = useDeployPluginGetEnvs(app);
	if (loading) {
		return <div>Loading</div>;
	}
	if (error) {
		return <div>Error {error}</div>;
	}

	//console.log('envsList is: ', envList);


	return (
		<>
			{envList.length===0 && (
				<div>There is no environment visible to you in this application</div>
			)}
			{envList.length>0 && envList.map((env) => (
				<>
					<EnvironmentDiv env={env} />
				</>
			))}
		</>
	);

};
