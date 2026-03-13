import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { testPluginGetResultStatRef, InterfaceResultStat } from '../types';


export const useTestPluginGetResultStat = (space: string, projectID: number, branch: string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [resultStat, setResultStat] = useState<InterfaceExecutableInfo[]>(null);
    const [error, setError] = useState<boolean>(false);
    const testGetResultStateApi = useApi(testPluginGetResultStatRef);
    
    const getResultStat = async (space: string, projectID: number, branch: string) => {
      try {

        const executables = await testGetResultStateApi.getResultStat(space, projectID, branch);

        setResultStat(executables);
      } catch (e) {
        setError(e.message);
		console.error('e.message', e.message);
		console.error("error info:",e)
      } finally {
        setLoading(false);
      }
    }
    
    useEffect(() => {
      getResultStat(space, projectID,branch);
    }, [branch]);
    return {
      error,
      loading,
      resultStat,
    }
}