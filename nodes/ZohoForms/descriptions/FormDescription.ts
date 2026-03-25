import type { INodeProperties } from 'n8n-workflow';

  export const triggerForm: INodeProperties[] = [
	{ 
		displayName: 'Form Name or ID',
		name: 'formlinkname',
		type: 'options',
		default: '',
		description: 'Choose from the list, or specify an form link name using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		hint: 'Select the form from the list or give form link name',
		typeOptions: {
            loadOptionsMethod: 'getFormList',
        },
		required: true,
	}
];