import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { testPluginGetProjectRef,InterfaceProjectInfo } from '../types';

export const useTestPluginGetProject = (space: string, projectID: number) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [branches, setBranches] = useState<number>(0);
	const [projectName, setProjectName] = useState(null);
	const [projectOwner, setProjecOwner] = useState(null);
    const [error, setError] = useState<boolean>(false);
    const testGetProjectApi = useApi(testPluginGetProjectRef);

	const getProject = async (space: string, projectID: number) => {
		try {

			const projectInfo: InterfaceProjectInfo = await testGetProjectApi.getProject(space, projectID);

			setBranches(projectInfo.branches);
			setProjecOwner(projectInfo.owner);
			setProjectName(projectInfo.name);
		} catch (e) {
			setError(e.message);
			console.error('e.message', e.message);
			console.error("error info:", e);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		getProject(space, projectID);
	}, []);
	return {
		error,
		loading,
		branches,
		projectOwner,
		projectName
	}
}