/*
import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';
*/
import {
	createPlugin,
	createRoutableExtension,
	createApiFactory,
	discoveryApiRef,
	identityApiRef,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

import { testPluginGetProjectRef, testPluginGetExecutablesRef, testPluginGetLastRunsRef, testPluginGetResultStatRef } from './api/test/types';
import { deployPluginGetAppsRef, deployPluginGetActivitiesRef, deployPluginGetEnvsRef, deployPluginGetInventoryRef } from './api/deploy/types';
import { DeployPluginGetAppsClient } from './api/deploy/deployPluginGetAppsClient';
import { DeployPluginGetActivitiesClient } from './api/deploy/deployPluginGetActivitiesClient';
import { DeployPluginGetEnvsClient } from './api/deploy/deployPluginGetEnvsClient';
import { DeployPluginGetInventoryClient } from './api/deploy/deployPluginGetInventoryClient';
import { TestPluginGetProjectClient } from './api/test/testPluginGetProjectClient';
import { TestPluginGetExecutablesClient } from './api/test/testPluginGetExecutablesClient';
import { TestPluginGetLastRunsClient } from './api/test/testPluginGetLastRunsClient';
import { TestPluginGetResultStatClient } from './api/test/testPluginGetResultStatClient';

import { BuildPluginGetProjectsClient } from './api/build/buildPluginGetProjectsClient';
import { buildPluginGetProjectsRef } from './api/build/types';
import { BuildPluginGetLatestStatusClient } from './api/build/buildPluginGetLatestStatusClient';
import { buildPluginGetLatestStatusRef } from './api/build/types';
import { BuildPluginGetLatestBuildsClient } from './api/build/buildPluginGetLatestBuildsClient';
import { buildPluginGetLatestBuildsRef } from './api/build/types';
import { BuildPluginGetRecentActivitiesClient } from './api/build/buildPluginGetRecentActivitiesClient';
import { buildPluginGetRecentActivitiesRef } from './api/build/types';

import { BuildPluginGetSourceReportClient } from './api/build/buildPluginGetSourceReportClient';
import { buildPluginGetSourceReportRef } from './api/build/types';
import { BuildPluginGetBuildReportClient } from './api/build/buildPluginGetBuildReportClient';
import { buildPluginGetBuildReportRef } from './api/build/types';
import { BuildPluginGetTestReportClient } from './api/build/buildPluginGetTestReportClient';
import { buildPluginGetTestReportRef } from './api/build/types';

export const devopsAutomationPlugin = createPlugin({
	id: 'ibm-devops-automation',
	routes: {
		root: rootRouteRef,
	},
	apis: [
		// test
		createApiFactory({
			api: testPluginGetProjectRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new TestPluginGetProjectClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: testPluginGetExecutablesRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new TestPluginGetExecutablesClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: testPluginGetLastRunsRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new TestPluginGetLastRunsClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: testPluginGetResultStatRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new TestPluginGetResultStatClient({ discoveryApi, identityApi }),
		}),
		// deploy
		createApiFactory({
			api: deployPluginGetAppsRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new DeployPluginGetAppsClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: deployPluginGetActivitiesRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new DeployPluginGetActivitiesClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: deployPluginGetEnvsRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new DeployPluginGetEnvsClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: deployPluginGetInventoryRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new DeployPluginGetInventoryClient({ discoveryApi, identityApi }),
		}),

		//build
		createApiFactory({
			api: buildPluginGetProjectsRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetProjectsClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: buildPluginGetLatestStatusRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetLatestStatusClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: buildPluginGetLatestBuildsRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetLatestBuildsClient({ discoveryApi, identityApi }),
		}),
		createApiFactory({
			api: buildPluginGetRecentActivitiesRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetRecentActivitiesClient({ discoveryApi, identityApi }),
		}),

		createApiFactory({
			api: buildPluginGetSourceReportRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetSourceReportClient({ discoveryApi, identityApi }),
		}),

		createApiFactory({
			api: buildPluginGetBuildReportRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetBuildReportClient({ discoveryApi, identityApi }),
		}),

		createApiFactory({
			api: buildPluginGetTestReportRef,
			deps: {
				discoveryApi: discoveryApiRef,
				identityApi: identityApiRef,
			},
			factory: ({ discoveryApi, identityApi }) =>
				new BuildPluginGetTestReportClient({ discoveryApi, identityApi }),
		}),	
	],
	
});

/*
export const devopsAutomationPlugin = createPlugin({
  id: 'ibm-devops-automation',
  routes: {
	root: rootRouteRef,
  },
});
*/
/*

export const DevopsAutomationPage = ibmDevopsAutomationPlugin.provide(
  createRoutableExtension({
	name: 'IbmDevopsAutomationPage',
	component: () =>
	  import('./components/ExampleComponent').then(m => m.ExampleComponent),
	mountPoint: rootRouteRef,
  }),
);

export const DeployPage = ibmDevopsAutomationPlugin.provide(
  createRoutableExtension({
	name: 'DeployPage',
	component: () =>
	  import('./components/DeployComponent').then(m => m.DeployComponent),
	mountPoint: rootRouteRef,
  }),
);
*/

export const DeployPage = devopsAutomationPlugin.provide(
	createRoutableExtension({
		name: 'MyFourthFrontendPage',
		component: () =>
			import('./components/DeployPage/DeployPage').then(m => m.DeployPage),
		mountPoint: rootRouteRef,
	}),
);


export const MyExamplePage = devopsAutomationPlugin.provide(
	createRoutableExtension({
		name: 'MyExamplePage',
		component: () =>
			import('./components/ExampleComponent/ExampleComponent').then(m => m.ExampleComponent),
		mountPoint: rootRouteRef,
	}),
);

export const TestPage = devopsAutomationPlugin.provide(
	createRoutableExtension({
		name: 'TestPage',
		component: () =>
			import('./components/TestPage/TestPage').then(m => m.TestPage),
		mountPoint: rootRouteRef,
	}),
);

export const BuildPage = devopsAutomationPlugin.provide(
	createRoutableExtension({
		name: 'BuildPage',
		component: () =>
			import('./components/BuildPage/BuildPage').then(m => m.BuildPage),
		mountPoint: rootRouteRef,
	}),
);
