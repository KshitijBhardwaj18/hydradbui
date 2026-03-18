'use client';

import type { DeploymentFormData } from '../types';

interface Props {
  data: DeploymentFormData;
}

export function StepReview({ data }: Props) {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Review & Deploy
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Review your deployment configuration before launching
        </p>
      </div>

      <div className='flex flex-col gap-3'>
        <ReviewSection title='Basic Information'>
          <ReviewRow label='Customer ID' value={data.customerId} />
          <ReviewRow label='Environment' value={data.environment} />
          <ReviewRow label='Domain' value={data.domainName} />
        </ReviewSection>

        <ReviewSection title='Cloud Setup'>
          <ReviewRow label='AWS Region' value={data.awsRegion} />
          <ReviewRow label='Availability Zones' value={data.availabilityZones.join(', ')} />
          <ReviewRow label='Role ARN' value={data.roleArn || '—'} />
          <ReviewRow label='External ID' value={data.externalId || '—'} />
        </ReviewSection>

        <ReviewSection title='Network'>
          <ReviewRow label='VPC CIDR' value={data.vpcCidr} />
          <ReviewRow label='Public Subnets' value={data.publicSubnets.join(', ')} />
          <ReviewRow label='Private Subnets' value={data.privateSubnets.join(', ')} />
          {data.vpcEndpoints.length > 0 && <ReviewRow label='VPC Endpoints' value={data.vpcEndpoints.join(', ')} />}
        </ReviewSection>

        <ReviewSection title='Cluster'>
          <ReviewRow label='Kubernetes Version' value={data.kubernetesVersion} />
          <ReviewRow label='Instance Type' value={data.nodeInstanceType} />
          <ReviewRow
            label='Nodes'
            value={`${data.minNodes} min / ${data.desiredNodes} desired / ${data.maxNodes} max`}
          />
        </ReviewSection>

        <ReviewSection title='Add-ons'>
          <ReviewRow label='VPC CNI' value={data.enableVpcCni ? 'Enabled' : 'Disabled'} />
          <ReviewRow label='Kafka' value={data.enableKafka ? 'Enabled' : 'Disabled'} />
        </ReviewSection>

        <ReviewSection title='Database'>
          <ReviewRow label='Type' value={data.databaseType} />
          <ReviewRow label='Name' value={data.databaseName || '—'} />
          <ReviewRow label='Deployment Mode' value={data.databaseDeploymentMode} />
        </ReviewSection>
      </div>
    </div>
  );
}

function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className='rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
      style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
    >
      <h3 className='mb-3 text-sm font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
        {title}
      </h3>
      <div className='flex flex-col gap-2'>{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className='flex items-center justify-between py-1'>
      <span className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
        {label}
      </span>
      <span className='text-sm font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
        {value}
      </span>
    </div>
  );
}
