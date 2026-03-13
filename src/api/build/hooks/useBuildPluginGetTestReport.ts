import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetTestReportRef, InterfaceTestSuccessRateReport } from '../types';

export const useBuildPluginGetTestReport = (projectId:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [recentTestList, setRecentTestList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetTestReportApi = useApi(buildPluginGetTestReportRef);


	const getTestReport = async (projectId: string) => {
	  try {
		//console.log("going to get RecentActivities list of component: ", componentName);
	    const recentTestList: InterfaceTestSuccessRateReport[] = await buildGetTestReportApi.getTestReport(projectId);


		setRecentTestList(recentTestList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getTestReport(projectId);
    }, [projectId]);
    return {
      error,
      loading,
      recentTestList

    }
}