import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { deployPluginGetEnvsRef } from '../types';

export const useDeployPluginGetEnvs = (app) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [envList, setEnvList] = useState<[]>(null);
    const [error, setError] = useState<boolean>(false);
    const deployGetEnvsApi = useApi(deployPluginGetEnvsRef);


	const getEnvs = async (appId: string) => {
	  try {
		//console.log("going to get environment of app: ", app.id);
	    const envList = await deployGetEnvsApi.getEnvs(app.id);


		setEnvList(envList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
		console.error("error info:",e)
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getEnvs(app.id);
    }, [app]);
    return {
      error,
      loading,
      envList

    }
}