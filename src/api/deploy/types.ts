import { createApiRef } from '@backstage/core-plugin-api';


export interface DeployPluginGetAppsApi {
  getApps(componentName:string): Promise<{ appsList: string[]; }>;

}

export const deployPluginGetAppsRef = createApiRef<DeployPluginGetAppsApi>({
  id: 'deploy-getapps',
});


export interface DeployPluginGetActivitiesApi {
  getActivities(): Promise<{ accList: InterfaceCurrentActivityInfo[]; }>;

}

export const deployPluginGetActivitiesRef = createApiRef<DeployPluginGetActivitiesApi>({
  id: 'deploy-getactivities',
});


export interface InterfaceCurrentActivityInfo {
	actType: string;
	target: string;
	resourceOrEnvironment: string;
	process: string;
	startedOn: string;
	startedBy: string;
	status: string;
}

export interface DeployPluginGetEnvsApi {
  getEnvs(appId: string): Promise<{ envList: []; }>;

}

export const deployPluginGetEnvsRef = createApiRef<DeployPluginGetActivitiesApi>({
  id: 'deploy-getenvs',
});
/*
export interface InterfaceAppInfo {
	appName: string;
	appId: string;
	appUrl: string;
}


export interface AppInfoProps {
  inv: InterfaceAppInfo;
}
*/


export interface InterfaceApplicationInfo {
	name: string;
	id: string;
}

export interface DeployPluginGetInventoryApi {
  getInventory(): Promise<{ invList: []; }>;

}

export const deployPluginGetInventoryRef = createApiRef<DeployPluginGetInventoryApi>({
  id: 'deploy-getinventory',
});