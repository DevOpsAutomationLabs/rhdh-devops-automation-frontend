import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { deployPluginGetAppsRef } from '../types';

export const useDeployPluginGetApps = (componentName:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [appsList, setAppsList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(null);
    const deployGetAppsApi = useApi(deployPluginGetAppsRef);


	const getApps = async (componentName:string) => {
	  try {
		//console.log("going to get apps list of component: ", componentName);
	    const appsList: string[] = await deployGetAppsApi.getApps(componentName);


		setAppsList(appsList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getApps(componentName);
    }, []);
    return {
      error,
      loading,
      appsList

    }
}