import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { deployPluginGetInventoryRef } from '../types';

export const useDeployPluginGetInventory = (envId) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [invList, setInvList] = useState<[]>(null);
    const [error, setError] = useState<boolean>(false);
    const deployGetInventoryApi = useApi(deployPluginGetInventoryRef);


	const getInventory = async (envId: string) => {
	  try {
		//console.log("going to get inventory of env: ", envId);
	    const invList = await deployGetInventoryApi.getInventory(envId);


		setInvList(invList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
		console.error("error info:",e)
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getInventory(envId);
    }, []);
    return {
      error,
      loading,
      invList

    }
}