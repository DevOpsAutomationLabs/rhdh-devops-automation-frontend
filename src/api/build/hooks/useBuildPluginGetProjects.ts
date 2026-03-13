import { useEffect, useState } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { buildPluginGetProjectsRef, InterfaceApplicationInfo } from '../types';

export const useBuildPluginGetProjects = (projectIds:string) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [projectsList, setProjectsList] = useState<InterfaceApplicationInfo[]>(null);
    const [error, setError] = useState<boolean>(null);
    const buildGetProjectsApi = useApi(buildPluginGetProjectsRef);


	const getProjects = async (projectIds:string) => {
	  try {
		//console.log("going to get Projects list of component: ", componentName);
	    const projectsList: string[] = await buildGetProjectsApi.getProjects(projectIds);


		setProjectsList(projectsList);
	  } catch (e) {
	    setError(e.message);
		console.error('e.message', e.message);
	    console.error("error info:",e);
	  } finally {
	    setLoading(false);
	  }
	}
    
    useEffect(() => {
      getProjects(projectIds);
    }, []);
    return {
      error,
      loading,
      projectsList

    }
}