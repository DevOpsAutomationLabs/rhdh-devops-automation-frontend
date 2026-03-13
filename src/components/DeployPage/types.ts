//import { TableColumn } from '@backstage/core-components';

export interface InterfaceComponentInventory {
	componentName: string;
	versionName: string;
	date: string;
	correctCount: number;
	desiredCount: number;
}

export interface ComponentInventoryProps {
  inv: InterfaceComponentInventory;
}


