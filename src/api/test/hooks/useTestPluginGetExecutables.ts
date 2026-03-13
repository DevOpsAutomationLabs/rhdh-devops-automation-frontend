import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { testPluginGetExecutablesRef, InterfaceExecutableInfo } from '../types';


export const useTestPluginGetExecutables = (space: string, projectID: number, branch: string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [executables, setExecutables] = useState<InterfaceExecutableInfo[]>(null);
    const [error, setError] = useState<boolean>(false);
    const testGetExecutableApi = useApi(testPluginGetExecutablesRef);
    
    const getExecutables = async (space: string, projectID: number, branch: string) => {
	  try {
        const executables = await testGetExecutableApi.getExecutables(space,projectID, branch);

        setExecutables(executables);
      } catch (e) {
        setError(e.message);
		console.error('e.message', e.message);
		console.error("error info:",e)
      } finally {
        setLoading(false);
      }
    }
    
    useEffect(() => {
      getExecutables(space, projectID,branch);
    }, [branch]);
    return {
      error,
      loading,
      executables,
    }
}