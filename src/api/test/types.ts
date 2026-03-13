import { createApiRef } from '@backstage/core-plugin-api';

export interface MyPluginApi {
  getHealth(): Promise<{ status: string; }>;
}

export const myPluginApiRef = createApiRef<MyPluginApi>({
  id: 'mylab-backend',
});


export interface TestPluginGetProjectApi {
  getProject(space: string, projectID:number): Promise<{ projectInfo: InterfaceProjectInfo; }>;

}

export const testPluginGetProjectRef = createApiRef<TestPluginGetProjectApi>({
  id: 'test-getproject',
});

export interface InterfaceProjectInfo {
	name: string;
	owner: number;
	branches: string[];
}

export interface InterfaceExecutableInfo {
	name: string;
	assetid: string;
	assetlink: string;
	path: string;
	description: string;
	external_type: string;
	lastresultid: number;
	lastresultLink: string;
	lastresultVerdict: string;
	nextrunid: number; 
	nextrunLink: string; 
	baseUrl: string;
}

export interface TestPluginGetExecutablesApi {
  getExecutables(space: string, projectID:number, branch:string): Promise<{ executables: InterfaceExecutableInfo[]; }>;
}

export const testPluginGetExecutablesRef = createApiRef<TestPluginGetExecutablesApi>({
  id: 'test-getexcutables',
});

export interface TestPluginGetLastRunsApi {
  getLastRuns(space: string, projectID:number, branch:string): Promise<{ executables: InterfaceExecutableInfo[]; }>;
}

export const testPluginGetLastRunsRef = createApiRef<TestPluginGetLastRunsApi>({
  id: 'test-getlastruns',
});

export interface TestPluginGetResultStatApi {
  getResultStat(space: string, projectID:number, branch:string): Promise<{ executables: InterfaceExecutableInfo[]; }>;
}

export const testPluginGetResultStatRef = createApiRef<TestPluginGetResultStatApi>({
  id: 'test-geteresultsstat',
});

export interface InterfaceResultInfo {
	name: string;
	assetid: string;
	assetlink: string;
	path: string;
	description: string;
	external_type: string;
	verdict: string;
	resultid: number;
	resultLink: string;
	startDate: number;
	status: string;
}

export interface InterfaceResultStat {
	status: string;
	num: number;
	link: string;
	color: string;
}

