import { createApiRef } from '@backstage/core-plugin-api';

export interface BuildPluginGetProjectsApi {
  getProjects(componentName:string): Promise<{ projectsList: InterfaceApplicationInfo[]; }>;

}

export const buildPluginGetProjectsRef = createApiRef<BuildPluginGetProjectsApi>({
  id: 'build-getprojects',
});



export interface BuildPluginGetLatestStatusApi {
  getLatestStatus(projectId: string): Promise<{ latestStatusList: InterfaceBuildStatusInfo[]; }>;

}

export const buildPluginGetLatestStatusRef = createApiRef<BuildPluginGetLatestStatusApi>({
  id: 'build-getlateststatus',
});

export interface BuildPluginGetLatestBuildsApi {
  getLatestBuilds(projectId: string): Promise<{ latestBuildsList: InterfaceBuildBuildInfo[]; }>;

}

export const buildPluginGetLatestBuildsRef = createApiRef<BuildPluginGetLatestBuildsApi>({
  id: 'build-getlatestbuilds',
});


export interface BuildPluginGetRecentActivitiesApi {
  getRecentActivities(projectId: string): Promise<{ recentActivitiesList: InterfaceBuildActivityInfo[]; }>;

}

export const buildPluginGetRecentActivitiesRef = createApiRef<BuildPluginGetRecentActivitiesApi>({
  id: 'build-getrecentactivities',
});


export interface BuildPluginGetSourceReportApi {
  getSourceReport(projectId: string): Promise<{ recentSourceList: InterfaceSourceActivityReport[]; }>;

}

export const buildPluginGetSourceReportRef = createApiRef<BuildPluginGetSourceReportApi>({
  id: 'build-getsourcereport',
});

export interface BuildPluginGetBuildReportApi {
  getBuildReport(projectId: string): Promise<{ recentBuildList: InterfaceBuildActivityReport[]; }>;

}

export const buildPluginGetBuildReportRef = createApiRef<BuildPluginGetBuildReportApi>({
  id: 'build-getbuildreport',
});

export interface BuildPluginGetTestReportApi {
  getTestReport(projectId: string): Promise<{ recentTestList: InterfaceTestSuccessRateReport[]; }>;

}

export const buildPluginGetTestReportRef = createApiRef<BuildPluginGetTestReportApi>({
  id: 'build-gettestreport',
});



export interface InterfaceApplicationInfo {
	name: string;
	id: string;
}

export interface InterfaceBuildStatusInfo {
	status: string;
	statusColor: string;
	processName: string;
	buildId: number;
	stamp: string;
	jobId: number;
	date: string;
	statusLink: string;
	processLink: string;
	jobLink: string;
	buildLink: string;
}

export interface InterfaceBuildBuildInfo {
	processName: string;
	status: string;
	statusColor: string;
	stamp: string;
	date: string;
	duration: string;
	requestSource: string;
	requester: string;
	testsRun: number;
	testsPassed: number;
	issues: number;
	changes: number;
	fileChanges: number;
	processLink: string;
}

export interface InterfaceBuildActivityInfo {
	buildId: number;
	processName: string;
	stamp: string;
	statusName: string;
	statusColor: string;
	date: string;
	duration: string;
	processLink: string;
	buildLink: string;
}

export interface InterfaceSourceActivityReport {
	day: string;
	commit: number;
	change: number;
}


export interface InterfaceBuildActivityReport {
	day: string;
	count: number;
	duration: number;
}

export interface InterfaceTestSuccessRateReport {
	day: string;
	sucessPercent: number;
}


