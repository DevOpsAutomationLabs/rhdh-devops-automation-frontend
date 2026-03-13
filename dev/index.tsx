import React from 'react';
import { createDevApp } from '@backstage/dev-utils';
import { devopsAutomationPlugin, DeployPage, TestPage, MyExamplePage, BuildPage } from '../src/plugin';
/*
createDevApp()
  .registerPlugin(ibmDevopsAutomationPlugin)
  .addPage({
    element: <IbmDevopsAutomationPage />,
    title: 'Root Page',
    path: '/ibm-devops-automation',
  })
  .addPage({
    element: <DeployPage />,
    title: 'Deploy Page',
    path: '/ibm-devops-automation/deploy',
  })
  .render();
*/

createDevApp()
  .registerPlugin(devopsAutomationPlugin)
  .addPage({
    element: <MyExamplePage />,
    title: 'Welcome Page',
    path: '/devops-automation',
  })
  .addPage({
    element: <DeployPage />,
    title: 'Deploy Page',
    path: '/devops-automation/deploy',
  })
  .addPage({
    element: <TestPage />,
    title: 'Test Page',
    path: '/devops-automation/test',
  })
  .render();