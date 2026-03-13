import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetBuildReportRef, InterfaceBuildActivityReport } from '../types';

export const useBuildPluginGetBuildReport = (projectId:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [recentBuildList, setRecentBuildList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetBuildReportApi = useApi(buildPluginGetBuildReportRef);


	const getBuildReport = async (projectId: string) => {
	  try {
		//console.log("going to get RecentActivities list of component: ", componentName);
	    const recentBuildList: InterfaceBuildActivityReport[] = await buildGetBuildReportApi.getBuildReport(projectId);


		setRecentBuildList(recentBuildList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getBuildReport(projectId);
    }, [projectId]);
    return {
      error,
      loading,
      recentBuildList

    }
}