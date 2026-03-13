import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetSourceReportRef, InterfaceSourceActivityReport } from '../types';

export const useBuildPluginGetSourceReport = (projectId:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [recentSourceList, setRecentSourceList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetSourceReportApi = useApi(buildPluginGetSourceReportRef);


	const getSourceReport = async (projectId: string) => {
	  try {
		//console.log("going to get RecentActivities list of component: ", componentName);
	    const recentSourceList: InterfaceSourceActivityReport[] = await buildGetSourceReportApi.getSourceReport(projectId);


		setRecentSourceList(recentSourceList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getSourceReport(projectId);
    }, [projectId]);
    return {
      error,
      loading,
      recentSourceList

    }
}