export interface DeploymentFormData {
  customerId: string;
  environment: string;
  domainName: string;

  awsRegion: string;
  availabilityZones: string[];
  roleArn: string;
  externalId: string;

  vpcCidr: string;
  publicSubnets: string[];
  privateSubnets: string[];
  vpcEndpoints: string[];

  kubernetesVersion: string;
  nodeInstanceType: string;
  minNodes: number;
  maxNodes: number;
  desiredNodes: number;

  enableVpcCni: boolean;
  enableKafka: boolean;

  databaseType: string;
  databaseName: string;
  databaseDeploymentMode: string;
}

export const DEFAULT_FORM_DATA: DeploymentFormData = {
  customerId: '',
  environment: 'production',
  domainName: '',

  awsRegion: 'us-east-1',
  availabilityZones: ['us-east-1a', 'us-east-1b'],
  roleArn: '',
  externalId: '',

  vpcCidr: '10.0.0.0/16',
  publicSubnets: ['10.0.1.0/24', '10.0.2.0/24'],
  privateSubnets: ['10.0.10.0/24', '10.0.11.0/24'],
  vpcEndpoints: [],

  kubernetesVersion: '1.29',
  nodeInstanceType: 't3.medium',
  minNodes: 2,
  maxNodes: 5,
  desiredNodes: 3,

  enableVpcCni: true,
  enableKafka: false,

  databaseType: 'postgresql',
  databaseName: '',
  databaseDeploymentMode: 'in-cluster',
};

export const WIZARD_STEPS = [
  { id: 'basic', label: 'Basic Info', number: 1 },
  { id: 'cloud', label: 'Cloud Setup', number: 2 },
  { id: 'network', label: 'Network', number: 3 },
  { id: 'cluster', label: 'Cluster', number: 4 },
  { id: 'addons', label: 'Add-ons', number: 5 },
  { id: 'database', label: 'Database', number: 6 },
  { id: 'review', label: 'Review & Deploy', number: 7 },
] as const;
