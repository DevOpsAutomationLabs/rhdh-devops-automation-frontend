import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { testPluginGetLastRunsRef, InterfaceResultInfo } from '../types';


export const useTestPluginGetLastRuns = (space: string, projectID: number, branch: string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [lastruns, setLastruns] = useState<InterfaceResultInfo[]>(null);
    const [error, setError] = useState<boolean>(false);
    const testGetLastRunsApi = useApi(testPluginGetLastRunsRef);
    
    const getLastRuns = async (space: string, projectID: number, branch: string) => {
      try {

        const results = await testGetLastRunsApi.getLastRuns(space, projectID, branch);

        setLastruns(results);
      } catch (e) {
        setError(e.message);
		console.error('e.message', e.message);
		console.error("error info:",e)
      } finally {
        setLoading(false);
      }
    }
    
    useEffect(() => {
      getLastRuns(space, projectID,branch);
    }, [branch]);
    return {
      error,
      loading,
      lastruns,
    }
}