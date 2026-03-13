import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetRecentActivitiesRef } from '../types';

export const useBuildPluginGetRecentActivities = (projectId:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [recentActivitiesList, setRecentActivitiesList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetRecentActivitiesApi = useApi(buildPluginGetRecentActivitiesRef);


	const getRecentActivities = async (projectId: string) => {
	  try {
		//console.log("going to get RecentActivities list of component: ", componentName);
	    const recentActivitiesList: string[] = await buildGetRecentActivitiesApi.getRecentActivities(projectId);


		setRecentActivitiesList(recentActivitiesList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getRecentActivities(projectId);
    }, [projectId]);
    return {
      error,
      loading,
      recentActivitiesList

    }
}