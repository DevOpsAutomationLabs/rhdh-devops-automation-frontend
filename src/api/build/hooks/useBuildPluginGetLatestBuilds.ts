import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetLatestBuildsRef } from '../types';

export const useBuildPluginGetLatestBuilds = (projectId:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [latestBuildsList, setLatestBuildsList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetLatestBuildsApi = useApi(buildPluginGetLatestBuildsRef);


	const getLatestBuilds = async (projectId: string) => {
	  try {
		//console.log("going to get LatestBuilds list of component: ", componentName);
	    const latestBuildsList: string[] = await buildGetLatestBuildsApi.getLatestBuilds(projectId);


		setLatestBuildsList(latestBuildsList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getLatestBuilds(projectId);
    }, [projectId]);
    return {
      error,
      loading,
      latestBuildsList

    }
}