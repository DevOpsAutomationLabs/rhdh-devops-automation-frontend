import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { deployPluginGetActivitiesRef } from '../types';

export const useDeployPluginGetActivities = () => {
    const [loading, setLoading] = useState<boolean>(true);
    const [accList, setAccList] = useState<string[]>(null);
    const [error, setError] = useState<boolean>(false);
    const deployGetActivitesApi = useApi(deployPluginGetActivitiesRef);


	const getActivities = async () => {
	  try {
		//console.log("going to get current activities: ");
	    const accList = await deployGetActivitesApi.getActivities();


		setAccList(accList);
	  } catch (e) {
		setError(e.message);
		console.error('e.message', e.message);
		console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getActivities();
    }, []);
    return {
      error,
      loading,
      accList

    }
}