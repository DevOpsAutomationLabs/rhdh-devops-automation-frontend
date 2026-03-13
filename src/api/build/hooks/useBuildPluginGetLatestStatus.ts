import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetLatestStatusRef } from '../types';

export const useBuildPluginGetLatestStatus = (projectId:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [latestStatusList, setLatestStatusList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetLatestStatusApi = useApi(buildPluginGetLatestStatusRef);


	const getLatestStatus = async (projectId: string) => {
	  try {
		//console.log("going to get LatestStatus list of component: ", componentName);
	    const latestStatusList: string[] = await buildGetLatestStatusApi.getLatestStatus(projectId);


		setLatestStatusList(latestStatusList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getLatestStatus(projectId);
    }, [projectId]);
    return {
      error,
      loading,
      latestStatusList

    }
}